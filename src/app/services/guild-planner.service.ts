import { Injectable, computed, effect, signal } from '@angular/core';
import {
  ClimateZone,
  EcoFunction,
  GUILD_PRESETS,
  GUILD_SPECIES,
  GroundStyle,
  GuildSpecies,
  PLOT_SHAPE_META,
  PRESET_LAYOUTS,
  PlacedPlant,
  PlotShape,
  SPECIES_BY_ID,
  SoilType,
  SpatialLink,
  UnitSystem,
} from '../data/guild-species';

const STORAGE_KEY = 'guildcraft_layout_v1';
const STATE_STORAGE_KEY = 'guildcraft_state_v1';
const SAVED_GUILDS_KEY = 'guildcraft_saved_guilds_v1';

interface PersistedState {
  activePresetId: string | null;
  climate: ClimateZone;
  soilType: SoilType;
  plotShape: PlotShape;
  customWidth: number | null;
  customHeight: number | null;
  groundStyle: GroundStyle;
  unit: UnitSystem;
  showPath: boolean;
  showNorthWall: boolean;
  showShade: boolean;
  showSynergies: boolean;
  showLabels: boolean;
}

export interface SavedGuild {
  id: string;
  name: string;
  climate: ClimateZone;
  soilType?: SoilType;
  groundStyle?: GroundStyle;
  plotShape?: PlotShape;
  createdAt: number;
  plants: Array<{ speciesId: string; x: number; y: number }>;
}

export interface NurseryListItem {
  spec: GuildSpecies;
  count: number;
  plantingTip: string;
}

@Injectable({ providedIn: 'root' })
export class GuildPlannerService {
  readonly plotShape = signal<PlotShape>('circle');
  readonly customWidth = signal<number | null>(null);
  readonly customHeight = signal<number | null>(null);

  get yardWidth(): number {
    return this.customWidth() ?? PLOT_SHAPE_META[this.plotShape()].width;
  }

  get yardHeight(): number {
    return this.customHeight() ?? PLOT_SHAPE_META[this.plotShape()].height;
  }

  readonly unit = signal<UnitSystem>('m');
  readonly soilType = signal<SoilType>('loam');
  readonly maturityYear = signal<number>(8); // 1, 3, 5, 8 (mature)
  readonly showPath = signal<boolean>(false);
  readonly showNorthWall = signal<boolean>(false);

  readonly climate = signal<ClimateZone>('central-eu');
  readonly groundStyle = signal<GroundStyle>('woodchips');
  readonly activeBrushSpeciesId = signal<string | null>(null);
  readonly selectedPlantUid = signal<string | null>(null);
  readonly showSynergies = signal<boolean>(true);
  readonly showShade = signal<boolean>(true);
  readonly showLabels = signal<boolean>(true);
  readonly activePresetId = signal<string | null>('apple_guild');
  readonly activeMonth = signal<number | null>(null); // null = All Year, 1..12 = month

  readonly plants = signal<PlacedPlant[]>(this.loadInitialPlants());
  readonly savedGuilds = signal<SavedGuild[]>(this.loadSavedGuilds());
  private uidCounter = 100;

  // Undo / Redo history stacks
  private readonly undoStack = signal<PlacedPlant[][]>([]);
  private readonly redoStack = signal<PlacedPlant[][]>([]);
  readonly canUndo = computed(() => this.undoStack().length > 0);
  readonly canRedo = computed(() => this.redoStack().length > 0);

  constructor() {
    effect(() => {
      const state: PersistedState = {
        activePresetId: this.activePresetId(),
        climate: this.climate(),
        soilType: this.soilType(),
        plotShape: this.plotShape(),
        customWidth: this.customWidth(),
        customHeight: this.customHeight(),
        groundStyle: this.groundStyle(),
        unit: this.unit(),
        showPath: this.showPath(),
        showNorthWall: this.showNorthWall(),
        showShade: this.showShade(),
        showSynergies: this.showSynergies(),
        showLabels: this.showLabels(),
      };
      try {
        localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(state));
      } catch {
        // ignore
      }
    });
  }

  formatLength(meters: number): string {
    if (this.unit() === 'ft') {
      return `${(meters * 3.28084).toFixed(1)} ft`;
    }
    return `${meters.toFixed(1)} m`;
  }

  formatBedDimensions(): string {
    if (this.unit() === 'ft') {
      const w = Math.round(this.yardWidth * 3.28084);
      const h = Math.round(this.yardHeight * 3.28084);
      return `${w}ft × ${h}ft`;
    }
    return `${this.yardWidth}m × ${this.yardHeight}m`;
  }

  getMaturityScale(layer: number): number {
    const yr = this.maturityYear();
    if (yr >= 8) return 1.0;
    if (layer <= 2) {
      return yr === 1 ? 0.42 : yr === 3 ? 0.68 : 0.86;
    }
    if (layer === 3 || layer === 7) {
      return yr === 1 ? 0.56 : yr === 3 ? 0.8 : 0.94;
    }
    return yr === 1 ? 0.78 : yr === 3 ? 0.94 : 1.0;
  }

  readonly nurseryList = computed<NurseryListItem[]>(() => {
    const counts = new Map<string, number>();
    for (const p of this.plants()) {
      counts.set(p.speciesId, (counts.get(p.speciesId) ?? 0) + 1);
    }
    const items: NurseryListItem[] = [];
    for (const [id, count] of counts.entries()) {
      const spec = SPECIES_BY_ID[id];
      if (!spec) continue;
      let plantingTip = `Space ~${this.formatLength(spec.radiusMeters * 2)} wide · ${spec.sunNeed} sun.`;
      if (spec.id === 'comfrey') {
        plantingTip = 'Ask for sterile Bocking 14 root cuttings so it will not self-seed invasively.';
      } else if (spec.layer <= 2) {
        plantingTip = `Bare-root dormant planting (late autumn or early spring). Keep ${this.formatLength(0.6)} clear around trunk.`;
      } else if (spec.sunNeed === 'shade') {
        plantingTip = 'Plant on the cool North side of trees under dappled leaf mulch.';
      } else if (spec.id === 'lavender' || spec.id === 'rosemary') {
        plantingTip = 'Plant on sunny southern edge; add coarse grit if planting in clay soil.';
      }
      items.push({ spec, count, plantingTip });
    }
    return items.sort((a, b) => a.spec.layer - b.spec.layer || a.spec.name.localeCompare(b.spec.name));
  });

  readonly activePreset = computed(() => {
    const id = this.activePresetId();
    return id ? GUILD_PRESETS.find((p) => p.id === id) ?? null : null;
  });

  readonly availableSpecies = computed(() => {
    const z = this.climate();
    return GUILD_SPECIES.filter((s) => s.climates.includes(z));
  });

  readonly selectedPlant = computed(() => {
    const uid = this.selectedPlantUid();
    return this.plants().find((p) => p.uid === uid) ?? null;
  });

  // Compute live spatial synergies and placement warnings (shade, sun, trunk clearance, crowding)
  readonly spatialLinks = computed<SpatialLink[]>(() => {
    const list = this.plants();
    const links: SpatialLink[] = [];

    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      const specA = SPECIES_BY_ID[a.speciesId];
      if (!specA) continue;

      let aInShade = false;

      for (let j = i + 1; j < list.length; j++) {
        const b = list[j];
        const specB = SPECIES_BY_ID[b.speciesId];
        if (!specB) continue;

        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const distStr = this.formatLength(dist);

        // 0. Root-crop digging warning (carrots/potatoes under tree feeder roots)
        const isDigCrop = (id: string) => id === 'carrot' || id === 'potato';
        if (specA.layer <= 2 && isDigCrop(specB.id) && dist < specA.radiusMeters * 0.95) {
          links.push({
            fromUid: a.uid,
            toUid: b.uid,
            kind: 'warning',
            label: `${specB.name} requires digging — plant outside ${specA.name} drip line to protect tree roots`,
          });
        } else if (specB.layer <= 2 && isDigCrop(specA.id) && dist < specB.radiusMeters * 0.95) {
          links.push({
            fromUid: b.uid,
            toUid: a.uid,
            kind: 'warning',
            label: `${specA.name} requires digging — plant outside ${specB.name} drip line to protect tree roots`,
          });
        }

        // 1. Trunk clearance warning (< 0.6m from a canopy/sub-canopy trunk, except vines)
        if (specA.layer <= 2 && specB.layer !== 7 && dist < 0.6) {
          links.push({
            fromUid: a.uid,
            toUid: b.uid,
            kind: 'warning',
            label: `${specB.name} is too close to ${specA.name} trunk (${distStr}) — leave 0.6 m clear`,
          });
        } else if (specB.layer <= 2 && specA.layer !== 7 && dist < 0.6) {
          links.push({
            fromUid: b.uid,
            toUid: a.uid,
            kind: 'warning',
            label: `${specA.name} is too close to ${specB.name} trunk (${distStr}) — leave 0.6 m clear`,
          });
        }

        // 2. Same-layer canopy/shrub crowding
        if (specA.layer <= 3 && specB.layer === specA.layer) {
          const idealSpacing = (specA.radiusMeters + specB.radiusMeters) * 0.82;
          if (dist < idealSpacing) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'warning',
              label: `${specA.name} & ${specB.name} are crowded (${distStr}) — aim for ~${(specA.radiusMeters + specB.radiusMeters).toFixed(1)} m`,
            });
          }
        }

        // 3. Shrub tucked too deep inside canopy tree
        if (specA.layer <= 2 && specB.layer === 3 && dist < specA.radiusMeters * 0.9) {
          links.push({
            fromUid: a.uid,
            toUid: b.uid,
            kind: 'warning',
            label: `${specB.name} is under ${specA.name} canopy — move shrub outside drip line`,
          });
        } else if (specB.layer <= 2 && specA.layer === 3 && dist < specB.radiusMeters * 0.9) {
          links.push({
            fromUid: b.uid,
            toUid: a.uid,
            kind: 'warning',
            label: `${specA.name} is under ${specB.name} canopy — move shrub outside drip line`,
          });
        }

        // 4. Guild helper synergies (trees, shrubs, AND everyday kitchen crops!)
        const isCropHost = (s: GuildSpecies) =>
          s.layer <= 3 ||
          s.id === 'tomato' ||
          s.id === 'pumpkin' ||
          s.id === 'carrot' ||
          s.id === 'potato' ||
          s.id === 'grape';

        const reach = specA.radiusMeters + specB.radiusMeters + 1.35;

        // 4a. Classic Three Sisters climbing synergy (Runner Bean + Sweet Corn, even very close)
        if (
          dist <= 1.4 &&
          ((specA.id === 'sweet_corn' && specB.id === 'runner_bean') ||
            (specB.id === 'sweet_corn' && specA.id === 'runner_bean'))
        ) {
          links.push({
            fromUid: specA.id === 'runner_bean' ? a.uid : b.uid,
            toUid: specA.id === 'sweet_corn' ? a.uid : b.uid,
            kind: 'synergy',
            label: `Scarlet Runner Bean climbs Sweet Corn & fixes nitrogen (${distStr})`,
          });
        }

        if (dist <= reach && dist >= 0.45) {
          const aIsHost = isCropHost(specA);
          const bIsHost = isCropHost(specB);

          if (aIsHost && specB.functions.includes('nitrogen-fixer') && specA.id !== specB.id) {
            links.push({
              fromUid: b.uid,
              toUid: a.uid,
              kind: 'synergy',
              label: `${specB.name} feeds nitrogen to ${specA.name} (${distStr})`,
            });
          } else if (bIsHost && specA.functions.includes('nitrogen-fixer') && specA.id !== specB.id) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'synergy',
              label: `${specA.name} feeds nitrogen to ${specB.name} (${distStr})`,
            });
          }

          if (aIsHost && specB.functions.includes('accumulator') && specA.id !== specB.id) {
            links.push({
              fromUid: b.uid,
              toUid: a.uid,
              kind: 'synergy',
              label: `${specB.name} mines minerals for ${specA.name} (${distStr})`,
            });
          } else if (bIsHost && specA.functions.includes('accumulator') && specA.id !== specB.id) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'synergy',
              label: `${specA.name} mines minerals for ${specB.name} (${distStr})`,
            });
          }

          if (aIsHost && specB.functions.includes('pest-confuser') && specA.id !== specB.id) {
            links.push({
              fromUid: b.uid,
              toUid: a.uid,
              kind: 'synergy',
              label: `${specB.name} protects ${specA.name} from pests (${distStr})`,
            });
          } else if (bIsHost && specA.functions.includes('pest-confuser') && specA.id !== specB.id) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'synergy',
              label: `${specA.name} protects ${specB.name} from pests (${distStr})`,
            });
          }

          // 4b. Living mulch groundcover synergy (Pumpkin, Strawberry, Clover shading taller crops/shrubs)
          const aIsTaller = specA.layer <= 3 || specA.id === 'tomato';
          const bIsTaller = specB.layer <= 3 || specB.id === 'tomato';
          if (aIsTaller && specB.layer === 5 && specB.functions.includes('mulch')) {
            links.push({
              fromUid: b.uid,
              toUid: a.uid,
              kind: 'synergy',
              label: `${specB.name} acts as living mulch for ${specA.name} (${distStr})`,
            });
          } else if (bIsTaller && specA.layer === 5 && specA.functions.includes('mulch')) {
            links.push({
              fromUid: a.uid,
              toUid: b.uid,
              kind: 'synergy',
              label: `${specA.name} acts as living mulch for ${specB.name} (${distStr})`,
            });
          }
        }

        // 5. Northward shade zone checks
        const checkShade = (
          tree: PlacedPlant,
          treeSpec: typeof specA,
          other: PlacedPlant,
          otherSpec: typeof specB
        ) => {
          if (!treeSpec.castsShade || otherSpec.castsShade) return false;
          const inShadeX = Math.abs(other.x - tree.x) < treeSpec.radiusMeters * 0.95;
          const inShadeY = other.y < tree.y && other.y > tree.y - treeSpec.radiusMeters * 1.45;
          if (inShadeX && inShadeY) {
            if (otherSpec.sunNeed === 'shade') {
              links.push({
                fromUid: tree.uid,
                toUid: other.uid,
                kind: 'synergy',
                label: `${treeSpec.name} shelters ${otherSpec.name} in cool northern shade`,
              });
            } else if (otherSpec.sunNeed === 'full') {
              links.push({
                fromUid: tree.uid,
                toUid: other.uid,
                kind: 'warning',
                label: `${otherSpec.name} gets too much shade under ${treeSpec.name} — move South`,
              });
            }
            return true;
          }
          return false;
        };

        checkShade(a, specA, b, specB);
        if (checkShade(b, specB, a, specA)) aInShade = true;
      }

      // 6. Too-much-sun warning for shade-loving plants left in open sun
      if (specA.sunNeed === 'shade') {
        const shelteredByAny =
          aInShade ||
          list.some((other) => {
            if (other.uid === a.uid) return false;
            const os = SPECIES_BY_ID[other.speciesId];
            if (!os?.castsShade) return false;
            return (
              Math.abs(a.x - other.x) < os.radiusMeters * 0.95 &&
              a.y < other.y &&
              a.y > other.y - os.radiusMeters * 1.45
            );
          });
        if (!shelteredByAny) {
          links.push({
            fromUid: a.uid,
            toUid: a.uid,
            kind: 'warning',
            label: `${specA.name} gets too much direct sun — move to the cool North side of a tree`,
          });
        }
      }

      // 7. Site Soil Compatibility checks
      const soil = this.soilType();
      if (soil === 'clay' && (specA.id === 'lavender' || specA.id === 'rosemary')) {
        links.push({
          fromUid: a.uid,
          toUid: a.uid,
          kind: 'warning',
          label: `${specA.name} dislikes wet clay — plant on a raised mound with coarse gravel`,
        });
      } else if (
        soil === 'sandy' &&
        (specA.id === 'wild_garlic' || specA.id === 'rhubarb' || specA.id === 'black_currant')
      ) {
        links.push({
          fromUid: a.uid,
          toUid: a.uid,
          kind: 'warning',
          label: `${specA.name} dries out in sandy soil — add thick woodchip mulch & compost`,
        });
      } else if (soil === 'acidic' && specA.id === 'lavender') {
        links.push({
          fromUid: a.uid,
          toUid: a.uid,
          kind: 'warning',
          label: `${specA.name} prefers neutral-to-alkaline soil — lime lightly around its roots`,
        });
      } else if (soil !== 'acidic' && specA.id === 'blueberry') {
        links.push({
          fromUid: a.uid,
          toUid: a.uid,
          kind: 'warning',
          label: `${specA.name} needs acidic soil (pH 4.5–5.5) — mulch with pine needles or switch soil to Acidic Forest`,
        });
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
    previewLinks: Array<{ x: number; y: number; kind: 'synergy' | 'warning'; distanceMeters: number }>;
  } {
    const spec = SPECIES_BY_ID[speciesId];
    if (!spec) {
      return { status: 'ok', headline: 'Click to place', reasons: [], previewLinks: [] };
    }

    const reasons: string[] = [];
    const warnings: string[] = [];
    const previewLinks: Array<{
      x: number;
      y: number;
      kind: 'synergy' | 'warning';
      distanceMeters: number;
    }> = [];

    let inTreeShade = false;

    for (const other of this.plants()) {
      if (excludeUid && other.uid === excludeUid) continue;
      const otherSpec = SPECIES_BY_ID[other.speciesId];
      if (!otherSpec) continue;

      const dist = Math.hypot(x - other.x, y - other.y);
      const distStr = this.formatLength(dist);

      // 0. Digging root crops (carrots/potatoes) under tree feeder roots
      if (
        (spec.id === 'carrot' || spec.id === 'potato') &&
        otherSpec.layer <= 2 &&
        dist < otherSpec.radiusMeters * 0.95
      ) {
        warnings.push(`Needs digging — plant outside ${otherSpec.name} drip line to protect tree roots`);
        previewLinks.push({ x: other.x, y: other.y, kind: 'warning', distanceMeters: dist });
      }

      // 1. Keep trunk clear (< 0.6m from canopy/sub-canopy trunk)
      if (otherSpec.layer <= 2 && spec.layer !== 7 && dist < 0.6) {
        warnings.push(`Too close to ${otherSpec.name} trunk (${distStr}) — leave 0.6 m clear`);
        previewLinks.push({ x: other.x, y: other.y, kind: 'warning', distanceMeters: dist });
      } else if (spec.layer <= 2 && otherSpec.layer !== 7 && dist < 0.6) {
        warnings.push(`Trunk too close to ${otherSpec.name} (${distStr}) — leave 0.6 m clear`);
        previewLinks.push({ x: other.x, y: other.y, kind: 'warning', distanceMeters: dist });
      }

      // 2. Same-layer canopy/shrub crowding
      if (spec.layer <= 3 && otherSpec.layer === spec.layer) {
        const minSpacing = (spec.radiusMeters + otherSpec.radiusMeters) * 0.82;
        if (dist < minSpacing) {
          const ideal = (spec.radiusMeters + otherSpec.radiusMeters).toFixed(1);
          warnings.push(`Too close to ${otherSpec.name} (${distStr}) — aim for ~${ideal} m apart`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'warning', distanceMeters: dist });
        }
      }

      // 3. Shrub tucked under canopy tree
      if (spec.layer === 3 && otherSpec.layer <= 2 && dist < otherSpec.radiusMeters * 0.9) {
        warnings.push(`Too deep under ${otherSpec.name} (${distStr}) — place shrub outside drip line`);
        previewLinks.push({ x: other.x, y: other.y, kind: 'warning', distanceMeters: dist });
      }

      // 4. Northward shade cast by existing canopy trees onto candidate
      if (otherSpec.castsShade && !spec.castsShade) {
        const inShadeX = Math.abs(x - other.x) < otherSpec.radiusMeters * 0.95;
        const inShadeY = y < other.y && y > other.y - otherSpec.radiusMeters * 1.45;
        if (inShadeX && inShadeY) {
          inTreeShade = true;
          if (spec.sunNeed === 'shade') {
            reasons.push(`Loves cool northern shade from ${otherSpec.name} (${distStr})`);
            previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
          } else if (spec.sunNeed === 'full') {
            warnings.push(`Too much shade under ${otherSpec.name} — move to sunny South side`);
            previewLinks.push({ x: other.x, y: other.y, kind: 'warning', distanceMeters: dist });
          }
        }
      }

      // 5. Northward shade cast by candidate tree onto existing full-sun plants
      if (spec.castsShade && !otherSpec.castsShade) {
        const inShadeX = Math.abs(other.x - x) < spec.radiusMeters * 0.95;
        const inShadeY = other.y < y && other.y > y - spec.radiusMeters * 1.45;
        if (inShadeX && inShadeY && otherSpec.sunNeed === 'full') {
          warnings.push(`Will cast too much shade on sun-loving ${otherSpec.name}`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'warning', distanceMeters: dist });
        }
      }

      // 6. Drip-line, kitchen-crop, Three Sisters & living-mulch synergies
      const isCropHost = (s: GuildSpecies) =>
        s.layer <= 3 ||
        s.id === 'tomato' ||
        s.id === 'pumpkin' ||
        s.id === 'carrot' ||
        s.id === 'potato' ||
        s.id === 'grape';

      if (
        dist <= 1.4 &&
        ((spec.id === 'sweet_corn' && otherSpec.id === 'runner_bean') ||
          (spec.id === 'runner_bean' && otherSpec.id === 'sweet_corn'))
      ) {
        reasons.push(`Three Sisters pair: Bean climbs Sweet Corn & fixes nitrogen (${distStr})`);
        previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
      }

      const reach = spec.radiusMeters + otherSpec.radiusMeters + 1.35;
      if (dist <= reach && dist >= 0.45 && spec.id !== otherSpec.id) {
        const onDripLine =
          otherSpec.layer <= 2 &&
          dist >= otherSpec.radiusMeters * 0.65 &&
          dist <= otherSpec.radiusMeters * 1.35;
        const dripNote = onDripLine ? `ideal drip line, ${distStr}` : distStr;

        if (isCropHost(otherSpec) && spec.functions.includes('nitrogen-fixer')) {
          reasons.push(`Feeds nitrogen to ${otherSpec.name} (${dripNote})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        } else if (isCropHost(spec) && otherSpec.functions.includes('nitrogen-fixer')) {
          reasons.push(`Gets nitrogen from ${otherSpec.name} (${distStr})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        } else if (isCropHost(otherSpec) && spec.functions.includes('accumulator')) {
          reasons.push(`Mines deep minerals for ${otherSpec.name} (${dripNote})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        } else if (isCropHost(spec) && otherSpec.functions.includes('accumulator')) {
          reasons.push(`Gets minerals from ${otherSpec.name} (${distStr})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        } else if (isCropHost(otherSpec) && spec.functions.includes('pest-confuser')) {
          reasons.push(`Protects ${otherSpec.name} from pests (${dripNote})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        } else if (isCropHost(spec) && otherSpec.functions.includes('pest-confuser')) {
          reasons.push(`Protected from pests by ${otherSpec.name} (${distStr})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        } else if (
          (otherSpec.layer <= 3 || otherSpec.id === 'tomato') &&
          spec.layer === 5 &&
          spec.functions.includes('mulch')
        ) {
          reasons.push(`Acts as living mulch for ${otherSpec.name} (${distStr})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        } else if (
          (spec.layer <= 3 || spec.id === 'tomato') &&
          otherSpec.layer === 5 &&
          otherSpec.functions.includes('mulch')
        ) {
          reasons.push(`Soil shaded by ${otherSpec.name} living mulch (${distStr})`);
          previewLinks.push({ x: other.x, y: other.y, kind: 'synergy', distanceMeters: dist });
        }
      }
    }

    // 7. Too much direct sun for shade-loving species
    if (spec.sunNeed === 'shade' && !inTreeShade) {
      warnings.push('Too much direct sun — tuck on the cool North side of a canopy tree');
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

    return {
      status: 'ok',
      headline:
        spec.layer <= 2
          ? 'Good open sun for a canopy anchor (~3.5–4m from other trees)'
          : 'Open sun — move near a tree drip line (green ring) to form a guild',
      reasons: [],
      previewLinks,
    };
  }

  private nextUid(): string {
    return `g_${Date.now()}_${this.uidCounter++}`;
  }

  recordSnapshot(): void {
    const snap = this.plants().map((p) => ({ ...p }));
    this.undoStack.update((s) => [...s.slice(-29), snap]);
    this.redoStack.set([]);
  }

  undo(): void {
    const stack = this.undoStack();
    if (stack.length === 0) return;
    const prev = stack[stack.length - 1];
    const curr = this.plants().map((p) => ({ ...p }));
    this.undoStack.set(stack.slice(0, -1));
    this.redoStack.update((r) => [...r.slice(-29), curr]);
    this.plants.set(prev);
    this.selectedPlantUid.set(null);
    this.persist();
  }

  redo(): void {
    const stack = this.redoStack();
    if (stack.length === 0) return;
    const next = stack[stack.length - 1];
    const curr = this.plants().map((p) => ({ ...p }));
    this.redoStack.set(stack.slice(0, -1));
    this.undoStack.update((u) => [...u.slice(-29), curr]);
    this.plants.set(next);
    this.selectedPlantUid.set(null);
    this.persist();
  }

  placePlant(speciesId: string, x: number, y: number, keepBrush = false): void {
    this.recordSnapshot();
    const clampedX = Math.max(0.5, Math.min(this.yardWidth - 0.5, Number(x.toFixed(2))));
    const clampedY = Math.max(0.5, Math.min(this.yardHeight - 0.5, Number(y.toFixed(2))));
    const uid = this.nextUid();
    this.plants.update((list) => [...list, { uid, speciesId, x: clampedX, y: clampedY }]);
    this.selectedPlantUid.set(uid);
    if (!keepBrush) {
      this.activeBrushSpeciesId.set(null);
    }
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
    this.recordSnapshot();
    this.plants.update((list) => list.filter((p) => p.uid !== uid));
    if (this.selectedPlantUid() === uid) {
      this.selectedPlantUid.set(null);
    }
    this.persist();
  }

  setPlotShape(shape: PlotShape): void {
    this.recordSnapshot();
    const oldW = this.yardWidth;
    const oldH = this.yardHeight;
    this.customWidth.set(null);
    this.customHeight.set(null);
    this.plotShape.set(shape);
    const newW = this.yardWidth;
    const newH = this.yardHeight;

    const dx = (newW - oldW) * 0.5;
    const dy = (newH - oldH) * 0.5;
    this.plants.update((list) =>
      list.map((p) => ({
        ...p,
        x: Number(Math.max(0.6, Math.min(newW - 0.6, p.x + dx)).toFixed(2)),
        y: Number(Math.max(0.6, Math.min(newH - 0.6, p.y + dy)).toFixed(2)),
      }))
    );
    this.persist();
  }

  setCustomDimensions(widthMeters: number, heightMeters: number): void {
    const w = Math.max(5, Math.min(20, Math.round(widthMeters)));
    const h = Math.max(4, Math.min(14, Math.round(heightMeters)));
    const oldW = this.yardWidth;
    const oldH = this.yardHeight;
    if (this.plotShape() === 'circle') {
      this.plotShape.set('multi');
    }
    this.customWidth.set(w);
    this.customHeight.set(h);
    const dx = (w - oldW) * 0.5;
    const dy = (h - oldH) * 0.5;
    this.plants.update((list) =>
      list.map((p) => ({
        ...p,
        x: Number(Math.max(0.6, Math.min(w - 0.6, p.x + dx)).toFixed(2)),
        y: Number(Math.max(0.6, Math.min(h - 0.6, p.y + dy)).toFixed(2)),
      }))
    );
    this.persist();
  }

  loadPreset(key: string): void {
    this.recordSnapshot();
    this.customWidth.set(null);
    this.customHeight.set(null);
    if (key === 'blank') {
      this.plants.set([]);
      this.selectedPlantUid.set(null);
      this.activePresetId.set(null);
      this.persist();
      return;
    }
    const preset = GUILD_PRESETS.find((p) => p.id === key);
    const items = preset?.plants ?? PRESET_LAYOUTS[key] ?? [];
    if (preset) {
      this.climate.set(preset.climate);
      this.plotShape.set(preset.plotShape ?? 'circle');
      this.activePresetId.set(preset.id);
      if (preset.id === 'backyard_berry_patch') {
        this.soilType.set('acidic');
      } else if (this.soilType() === 'acidic') {
        this.soilType.set('loam');
      }
      if (preset.climate === 'mediterranean') {
        this.groundStyle.set('gravel');
      } else if (preset.category === 'Shade & Edge') {
        this.groundStyle.set('humus');
      } else if (preset.id === 'pollinator_haven' || preset.id === 'berry_pollinator_border') {
        this.groundStyle.set('meadow');
      } else {
        this.groundStyle.set('woodchips');
      }
    } else {
      this.activePresetId.set(null);
    }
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

  saveCurrentGuild(name: string): void {
    const clean = name.trim();
    if (!clean) return;
    const entry: SavedGuild = {
      id: `sg_${Date.now()}`,
      name: clean,
      climate: this.climate(),
      soilType: this.soilType(),
      groundStyle: this.groundStyle(),
      plotShape: this.plotShape(),
      createdAt: Date.now(),
      plants: this.plants().map((p) => ({ speciesId: p.speciesId, x: p.x, y: p.y })),
    };
    this.savedGuilds.update((list) => [entry, ...list].slice(0, 20));
    try {
      localStorage.setItem(SAVED_GUILDS_KEY, JSON.stringify(this.savedGuilds()));
    } catch {
      // ignore
    }
  }

  loadSavedGuild(id: string): void {
    const found = this.savedGuilds().find((g) => g.id === id);
    if (!found) return;
    this.climate.set(found.climate);
    if (found.soilType) this.soilType.set(found.soilType);
    if (found.groundStyle) this.groundStyle.set(found.groundStyle);
    this.plotShape.set(found.plotShape ?? 'circle');
    this.activePresetId.set(null);
    this.plants.set(
      found.plants.map((item) => ({
        uid: this.nextUid(),
        speciesId: item.speciesId,
        x: item.x,
        y: item.y,
      }))
    );
    this.selectedPlantUid.set(null);
    this.persist();
  }

  deleteSavedGuild(id: string): void {
    this.savedGuilds.update((list) => list.filter((g) => g.id !== id));
    try {
      localStorage.setItem(SAVED_GUILDS_KEY, JSON.stringify(this.savedGuilds()));
    } catch {
      // ignore
    }
  }

  getShareUrl(): string {
    const payload = {
      c: this.climate(),
      st: this.soilType(),
      g: this.groundStyle(),
      s: this.plotShape(),
      p: this.plants().map((pl) => [pl.speciesId, pl.x, pl.y]),
    };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    const base = window.location.href.split('#')[0];
    return `${base}#guild=${encoded}`;
  }

  exportPlanJson(): string {
    return JSON.stringify(
      {
        climate: this.climate(),
        soilType: this.soilType(),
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

  private restorePersistedState(): void {
    try {
      const raw = localStorage.getItem(STATE_STORAGE_KEY);
      if (!raw) return;
      const st = JSON.parse(raw) as Partial<PersistedState>;
      if (st.activePresetId !== undefined) this.activePresetId.set(st.activePresetId);
      if (st.climate) this.climate.set(st.climate);
      if (st.soilType) this.soilType.set(st.soilType);
      if (st.plotShape) this.plotShape.set(st.plotShape);
      if (st.customWidth !== undefined) this.customWidth.set(st.customWidth);
      if (st.customHeight !== undefined) this.customHeight.set(st.customHeight);
      if (st.groundStyle) this.groundStyle.set(st.groundStyle);
      if (st.unit) this.unit.set(st.unit);
      if (typeof st.showPath === 'boolean') this.showPath.set(st.showPath);
      if (typeof st.showNorthWall === 'boolean') this.showNorthWall.set(st.showNorthWall);
      if (typeof st.showShade === 'boolean') this.showShade.set(st.showShade);
      if (typeof st.showSynergies === 'boolean') this.showSynergies.set(st.showSynergies);
      if (typeof st.showLabels === 'boolean') this.showLabels.set(st.showLabels);
    } catch {
      // ignore
    }
  }

  private loadSavedGuilds(): SavedGuild[] {
    try {
      const raw = localStorage.getItem(SAVED_GUILDS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedGuild[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  }

  private loadInitialPlants(): PlacedPlant[] {
    // 1. Check for shareable URL hash (#guild=...)
    try {
      const hash = window.location.hash;
      if (hash.startsWith('#guild=')) {
        const encoded = hash.slice('#guild='.length);
        const json = decodeURIComponent(escape(atob(encoded)));
        const parsed = JSON.parse(json) as {
          c?: ClimateZone;
          st?: SoilType;
          g?: GroundStyle;
          s?: PlotShape;
          p?: Array<[string, number, number]>;
        };
        if (parsed.c) this.climate.set(parsed.c);
        if (parsed.st) this.soilType.set(parsed.st);
        if (parsed.g) this.groundStyle.set(parsed.g);
        if (parsed.s) this.plotShape.set(parsed.s);
        if (Array.isArray(parsed.p) && parsed.p.length > 0) {
          this.activePresetId.set(null);
          return parsed.p
            .filter((item) => SPECIES_BY_ID[item[0]])
            .map((item, idx) => ({
              uid: `g_share_${idx}`,
              speciesId: item[0],
              x: Number(item[1]),
              y: Number(item[2]),
            }));
        }
      }
    } catch {
      // ignore malformed share hash
    }

    // 2. Fallback to localStorage (restore full site/preset settings + plants)
    this.restorePersistedState();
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

    // 3. Default Heritage Apple Guild
    return PRESET_LAYOUTS['apple_guild'].map((item, idx) => ({
      uid: `g_init_${idx}`,
      speciesId: item.speciesId,
      x: item.x,
      y: item.y,
    }));
  }
}
