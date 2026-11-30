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
  readonly activeBrushSpeciesId = signal<string | null>('comfrey');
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

  placePlant(speciesId: string, x: number, y: number): void {
    const clampedX = Math.max(0.5, Math.min(this.yardWidth - 0.5, Number(x.toFixed(2))));
    const clampedY = Math.max(0.5, Math.min(this.yardHeight - 0.5, Number(y.toFixed(2))));
    const uid = `g_${this.uidCounter++}`;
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
        uid: `g_${this.uidCounter++}`,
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
        if (Array.isArray(parsed)) return parsed;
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
