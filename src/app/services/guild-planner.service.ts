import { Injectable, computed, signal } from '@angular/core';
import {
  ClimateZone,
  EcoFunction,
  GUILD_SPECIES,
  PRESET_LAYOUTS,
  PlacedPlant,
  SPECIES_BY_ID,
  SpatialLink,
} from '../data/guild-species';

const STORAGE_KEY = 'guildcraft_layout_v1';

@Injectable({ providedIn: 'root' })
export class GuildPlannerService {
  readonly yardWidth = 10; // meters
  readonly yardHeight = 8; // meters (North=0, South=8)

  readonly climate = signal<ClimateZone>('central-eu');
  readonly activeBrushSpeciesId = signal<string | null>(null);
  readonly selectedPlantUid = signal<string | null>(null);
  readonly showSynergies = signal<boolean>(true);
  readonly showShade = signal<boolean>(true);

  readonly plants = signal<PlacedPlant[]>(this.loadInitialPlants());
  private uidCounter = 100;

  readonly availableSpecies = computed(() => {
    const z = this.climate();
    return GUILD_SPECIES.filter((s) => s.climates.includes(z));
  });

  readonly selectedPlant = computed(() => {
    const uid = this.selectedPlantUid();
    return this.plants().find((p) => p.uid === uid) ?? null;
  });

  // Compute live spatial synergies and shade-conflict warnings
  readonly spatialLinks = computed<SpatialLink[]>(() => {
    const list = this.plants();
    const links: SpatialLink[] = [];

    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      const specA = SPECIES_BY_ID[a.speciesId];
      if (!specA) continue;

      for (let j = i + 1; j < list.length; j++) {
        const b = list[j];
        const specB = SPECIES_BY_ID[b.speciesId];
        if (!specB) continue;

        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const reach = specA.radiusMeters + specB.radiusMeters + 1.25;

        if (dist <= reach) {
          // Canopy + helper synergies
          const aIsTree = specA.layer <= 3;
          const bIsTree = specB.layer <= 3;

          if (aIsTree && specB.functions.includes('nitrogen-fixer')) {
            links.push({
              fromUid: b.uid,
              toUid: a.uid,
              kind: 'synergy',
              label: `${specB.name} feeds nitrogen to ${specA.name}`,
            });
          } else if (bIsTree && specA.functions.includes('nitrogen-fixer')) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'synergy',
              label: `${specA.name} feeds nitrogen to ${specB.name}`,
            });
          }

          if (aIsTree && specB.functions.includes('accumulator')) {
            links.push({
              fromUid: b.uid,
              toUid: a.uid,
              kind: 'synergy',
              label: `${specB.name} mines minerals for ${specA.name}`,
            });
          } else if (bIsTree && specA.functions.includes('accumulator')) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'synergy',
              label: `${specA.name} mines minerals for ${specB.name}`,
            });
          }

          if (aIsTree && specB.functions.includes('pest-confuser')) {
            links.push({
              fromUid: b.uid,
              toUid: a.uid,
              kind: 'synergy',
              label: `${specB.name} protects ${specA.name} from pests`,
            });
          } else if (bIsTree && specA.functions.includes('pest-confuser')) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'synergy',
              label: `${specA.name} protects ${specB.name} from pests`,
            });
          }
        }

        // Check northward shade zone cast by canopy trees (sun is to the South, y=8 -> shade falls to smaller y)
        const checkShade = (tree: PlacedPlant, treeSpec: typeof specA, other: PlacedPlant, otherSpec: typeof specB) => {
          if (!treeSpec.castsShade || otherSpec.castsShade) return;
          const inShadeX = Math.abs(other.x - tree.x) < treeSpec.radiusMeters * 0.95;
          const inShadeY = other.y < tree.y && other.y > tree.y - treeSpec.radiusMeters * 1.45;
          if (inShadeX && inShadeY) {
            if (otherSpec.sunNeed === 'shade') {
              links.push({
                fromUid: tree.uid,
                toUid: other.uid,
                kind: 'synergy',
                label: `${treeSpec.name} gives cool northern shade to ${otherSpec.name}`,
              });
            } else if (otherSpec.sunNeed === 'full') {
              links.push({
                fromUid: tree.uid,
                toUid: other.uid,
                kind: 'warning',
                label: `${otherSpec.name} needs full sun—move it to the sunny South side!`,
              });
            }
          }
        };

        checkShade(a, specA, b, specB);
        checkShade(b, specB, a, specA);
      }
    }

    return links;
  });

  readonly coveredFunctions = computed<Set<EcoFunction>>(() => {
    const set = new Set<EcoFunction>();
    for (const p of this.plants()) {
      const spec = SPECIES_BY_ID[p.speciesId];
      spec?.functions.forEach((f) => set.add(f));
    }
    return set;
  });

  readonly guildScore = computed(() => {
    const fnScore = (this.coveredFunctions().size / 6) * 55;
    const synergyCount = this.spatialLinks().filter((l) => l.kind === 'synergy').length;
    const warningCount = this.spatialLinks().filter((l) => l.kind === 'warning').length;
    const raw = fnScore + Math.min(45, synergyCount * 7) - warningCount * 10;
    return Math.max(0, Math.min(100, Math.round(raw)));
  });

  // Count of harvestable plants per month (index 0..11)
  readonly monthlyHarvest = computed<number[]>(() => {
    const counts = new Array<number>(12).fill(0);
    for (const p of this.plants()) {
      const spec = SPECIES_BY_ID[p.speciesId];
      if (!spec) continue;
      for (const m of spec.harvestMonths) {
        counts[m - 1] += 1;
      }
    }
    return counts;
  });

  // Live placement suitability evaluator used for hover ghost preview & drag feedback
  evaluatePlacement(
    speciesId: string,
    x: number,
    y: number,
    excludeUid?: string
  ): {
    status: 'great' | 'ok' | 'warning';
    headline: string;
    reasons: string[];
    previewLinks: Array<{ x: number; y: number; kind: 'synergy' | 'warning' }>;
  } {
    const spec = SPECIES_BY_ID[speciesId];
    if (!spec) {
      return { status: 'ok', headline: 'Click to place', reasons: [], previewLinks: [] };
    }

    const reasons: string[] = [];
    const warnings: string[] = [];
    const previewLinks: Array<{ x: number; y: number; kind: 'synergy' | 'warning' }> = [];

    for (const other of this.plants()) {
      if (excludeUid && other.uid === excludeUid) continue;
      const otherSpec = SPECIES_BY_ID[other.speciesId];
      if (!otherSpec) continue;

      const dist = Math.hypot(x - other.x, y - other.y);

      // Check crowding between same-layer tall trees/shrubs
      if (spec.layer <= 3 && otherSpec.layer === spec.layer) {
        const minSpacing = (spec.radiusMeters + otherSpec.radiusMeters) * 0.65;
        if (dist < minSpacing) {
          warnings.push(`Too close to ${otherSpec.name} (canopies crowd each other)`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'warning' });
        }
      }

      // Check northward shade cast by existing canopy trees onto this candidate
      if (otherSpec.castsShade && !spec.castsShade) {
        const inShadeX = Math.abs(x - other.x) < otherSpec.radiusMeters * 0.95;
        const inShadeY = y < other.y && y > other.y - otherSpec.radiusMeters * 1.45;
        if (inShadeX && inShadeY) {
          if (spec.sunNeed === 'shade') {
            reasons.push(`Loves cool northern shade from ${otherSpec.name}`);
            previewLinks.push({ x: other.x, y: other.y, kind: 'synergy' });
          } else if (spec.sunNeed === 'full') {
            warnings.push(`Too shady under ${otherSpec.name} — try the sunny South side`);
            previewLinks.push({ x: other.x, y: other.y, kind: 'warning' });
          }
        }
      }

      // Check northward shade cast by this candidate tree onto existing full-sun plants
      if (spec.castsShade && !otherSpec.castsShade) {
        const inShadeX = Math.abs(other.x - x) < spec.radiusMeters * 0.95;
        const inShadeY = other.y < y && other.y > y - spec.radiusMeters * 1.45;
        if (inShadeX && inShadeY && otherSpec.sunNeed === 'full') {
          warnings.push(`Will shade sun-loving ${otherSpec.name} to its North`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'warning' });
        }
      }

      // Check guild helper synergies
      const reach = spec.radiusMeters + otherSpec.radiusMeters + 1.25;
      if (dist <= reach) {
        if (otherSpec.layer <= 3 && spec.functions.includes('nitrogen-fixer')) {
          reasons.push(`Feeds nitrogen to ${otherSpec.name}`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy' });
        } else if (spec.layer <= 3 && otherSpec.functions.includes('nitrogen-fixer')) {
          reasons.push(`Gets nitrogen from ${otherSpec.name}`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy' });
        }
        if (otherSpec.layer <= 3 && spec.functions.includes('accumulator')) {
          reasons.push(`Mines deep minerals for ${otherSpec.name}`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy' });
        }
        if (otherSpec.layer <= 3 && spec.functions.includes('pest-confuser')) {
          reasons.push(`Protects ${otherSpec.name} from pests`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy' });
        }
      }
    }

    if (warnings.length > 0) {
      return {
        status: 'warning',
        headline: `⚠ ${warnings[0]}`,
        reasons: [...warnings, ...reasons],
        previewLinks,
      };
    }

    if (reasons.length > 0) {
      return {
        status: 'great',
        headline: `✓ Great spot: ${reasons[0]}`,
        reasons,
        previewLinks,
      };
    }

    if (spec.sunNeed === 'shade') {
      return {
        status: 'ok',
        headline: 'Tip: tuck on the cool North side of a tree',
        reasons: ['Prefers dappled shade under a canopy tree.'],
        previewLinks,
      };
    }

    return {
      status: 'ok',
      headline:
        spec.layer <= 2
          ? 'Good open sun for a canopy anchor'
          : 'Open sun — place near a tree to form a guild',
      reasons: [],
      previewLinks,
    };
  }

  private nextUid(): string {
    return `g_${Date.now()}_${this.uidCounter++}`;
  }

  placePlant(speciesId: string, x: number, y: number): void {
    const clampedX = Math.max(0.5, Math.min(this.yardWidth - 0.5, Number(x.toFixed(2))));
    const clampedY = Math.max(0.5, Math.min(this.yardHeight - 0.5, Number(y.toFixed(2))));
    const uid = this.nextUid();
    this.plants.update((list) => [...list, { uid, speciesId, x: clampedX, y: clampedY }]);
    this.selectedPlantUid.set(uid);
    this.persist();
  }

  movePlant(uid: string, x: number, y: number): void {
    const clampedX = Math.max(0.4, Math.min(this.yardWidth - 0.4, Number(x.toFixed(2))));
    const clampedY = Math.max(0.4, Math.min(this.yardHeight - 0.4, Number(y.toFixed(2))));
    this.plants.update((list) =>
      list.map((p) => (p.uid === uid ? { ...p, x: clampedX, y: clampedY } : p))
    );
    this.persist();
  }

  removePlant(uid: string): void {
    this.plants.update((list) => list.filter((p) => p.uid !== uid));
    if (this.selectedPlantUid() === uid) {
      this.selectedPlantUid.set(null);
    }
    this.persist();
  }

  loadPreset(key: 'apple_guild' | 'woodland_edge' | 'blank'): void {
    if (key === 'blank') {
      this.plants.set([]);
      this.selectedPlantUid.set(null);
      this.persist();
      return;
    }
    const items = PRESET_LAYOUTS[key] ?? [];
    this.plants.set(
      items.map((item) => ({
        uid: this.nextUid(),
        speciesId: item.speciesId,
        x: item.x,
        y: item.y,
      }))
    );
    this.selectedPlantUid.set(null);
    this.persist();
  }

  exportPlanJson(): string {
    return JSON.stringify(
      {
        climate: this.climate(),
        yardMeters: { width: this.yardWidth, height: this.yardHeight },
        guildScore: this.guildScore(),
        plants: this.plants().map((p) => ({
          species: SPECIES_BY_ID[p.speciesId]?.name ?? p.speciesId,
          scientificName: SPECIES_BY_ID[p.speciesId]?.scientificName,
          xMeters: p.x,
          yMeters: p.y,
        })),
      },
      null,
      2
    );
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.plants()));
    } catch {
      // ignore
    }
  }

  private loadInitialPlants(): PlacedPlant[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PlacedPlant[];
        if (Array.isArray(parsed)) {
          const seen = new Set<string>();
          return parsed.map((p) => {
            if (!p.uid || seen.has(p.uid)) {
              const fresh = this.nextUid();
              seen.add(fresh);
              return { ...p, uid: fresh };
            }
            seen.add(p.uid);
            return p;
          });
        }
      }
    } catch {
      // ignore
    }
    return PRESET_LAYOUTS['apple_guild'].map((item, idx) => ({
      uid: `g_init_${idx}`,
      speciesId: item.speciesId,
      x: item.x,
      y: item.y,
    }));
  }
}
