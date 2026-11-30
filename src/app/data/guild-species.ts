export type ClimateZone = 'central-eu' | 'maritime' | 'mediterranean';

export type EcoFunction =
  | 'canopy'
  | 'nitrogen-fixer'
  | 'accumulator'
  | 'pollinator'
  | 'mulch'
  | 'pest-confuser';

export interface GuildSpecies {
  id: string;
  name: string;
  scientificName: string;
  layer: number; // 1..7
  layerLabel: string;
  radiusMeters: number; // Mature canopy/spread radius in meters
  castsShade: boolean;
  sunNeed: 'full' | 'partial' | 'shade';
  functions: EcoFunction[];
  climates: ClimateZone[];
  harvestMonths: number[]; // 1..12
  color: string;
  shortNote: string;
}

export interface PlacedPlant {
  uid: string;
  speciesId: string;
  x: number; // 0..10 meters
  y: number; // 0..8 meters (North = 0, South = 8)
}

export interface SpatialLink {
  fromUid: string;
  toUid: string;
  kind: 'synergy' | 'warning';
  label: string;
}

export const CLIMATE_META: Record<ClimateZone, { label: string; zone: string }> = {
  'central-eu': { label: 'Central Europe / Austria', zone: 'USDA 6b–7a' },
  maritime: { label: 'Temperate Maritime / PNW', zone: 'USDA 8a–8b' },
  mediterranean: { label: 'Mediterranean / Warm Dry', zone: 'USDA 9b–10a' },
};

export const FUNCTION_META: Record<EcoFunction, { label: string; color: string }> = {
  canopy: { label: 'Canopy Anchor', color: '#2b6e44' },
  'nitrogen-fixer': { label: 'Nitrogen Fixer', color: '#1fa35b' },
  accumulator: { label: 'Dynamic Accumulator', color: '#7c52b8' },
  pollinator: { label: 'Pollinator Magnet', color: '#d4941e' },
  mulch: { label: 'Living Mulch', color: '#4c9450' },
  'pest-confuser': { label: 'Pest Confuser', color: '#c44d63' },
};

export interface LayerMeta {
  layer: number;
  label: string;
  height: string;
  role: string;
  color: string;
}

export const LAYER_META: LayerMeta[] = [
  { layer: 1, label: 'Canopy', height: '3.5m+', role: 'Tall focal fruit/nut trees casting dappled shade', color: '#1f6a40' },
  { layer: 2, label: 'Sub-Canopy', height: '~2.5m', role: 'Smaller trees & woody nitrogen-fixers', color: '#3b804e' },
  { layer: 3, label: 'Shrub', height: '~1.8m', role: 'Berry bushes placed around the sunny drip line', color: '#5b8a42' },
  { layer: 4, label: 'Herbaceous', height: '~1.0m', role: 'Mineral-mining, aromatic & pollinator herbs', color: '#7c52b8' },
  { layer: 5, label: 'Groundcover', height: '<0.4m', role: 'Spreading living mulch that holds soil moisture', color: '#4c9450' },
  { layer: 6, label: 'Root / Bulb', height: 'Underground', role: 'Shade-tolerant bulbs & edible roots below trees', color: '#a06938' },
  { layer: 7, label: 'Vine / Climber', height: 'Vertical', role: 'Climbs poles or tree edges for vertical harvest', color: '#c85a32' },
];

export const MONTH_LABELS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export const GUILD_SPECIES: GuildSpecies[] = [
  {
    id: 'apple',
    name: 'Heritage Apple',
    scientificName: 'Malus domestica',
    layer: 1,
    layerLabel: 'Canopy',
    radiusMeters: 1.8,
    castsShade: true,
    sunNeed: 'full',
    functions: ['canopy'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [8, 9, 10],
    color: '#c94545',
    shortNote: 'Classic temperate guild anchor; casts dappled shade northward.',
  },
  {
    id: 'fig',
    name: 'Hardy Fig',
    scientificName: 'Ficus carica',
    layer: 1,
    layerLabel: 'Canopy',
    radiusMeters: 1.7,
    castsShade: true,
    sunNeed: 'full',
    functions: ['canopy'],
    climates: ['maritime', 'mediterranean', 'central-eu'],
    harvestMonths: [7, 8, 9],
    color: '#7f4c7a',
    shortNote: 'Loves warm sunny spots; generous late-summer fruit.',
  },
  {
    id: 'hazelnut',
    name: 'Hazelnut',
    scientificName: 'Corylus avellana',
    layer: 2,
    layerLabel: 'Sub-Canopy',
    radiusMeters: 1.35,
    castsShade: true,
    sunNeed: 'partial',
    functions: ['canopy'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [8, 9, 10],
    color: '#9c6b39',
    shortNote: 'Protein-rich autumn nuts; thrives on sunny or partly shaded edges.',
  },
  {
    id: 'autumn_olive',
    name: 'Sea Buckthorn / Goumi',
    scientificName: 'Elaeagnus multiflora',
    layer: 3,
    layerLabel: 'Shrub',
    radiusMeters: 1.05,
    castsShade: false,
    sunNeed: 'full',
    functions: ['nitrogen-fixer', 'pollinator'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [6, 7, 8],
    color: '#d97a2b',
    shortNote: 'Woody nitrogen-fixing berry shrub that supercharges neighboring fruit trees.',
  },
  {
    id: 'elderberry',
    name: 'Elderberry',
    scientificName: 'Sambucus nigra',
    layer: 3,
    layerLabel: 'Shrub',
    radiusMeters: 1.1,
    castsShade: false,
    sunNeed: 'partial',
    functions: ['pollinator'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [5, 6, 8, 9],
    color: '#5c2d73',
    shortNote: 'Spring blossoms and late-summer berries; wildlife magnet.',
  },
  {
    id: 'comfrey',
    name: 'Bocking 14 Comfrey',
    scientificName: 'Symphytum × uplandicum',
    layer: 4,
    layerLabel: 'Herbaceous',
    radiusMeters: 0.65,
    castsShade: false,
    sunNeed: 'partial',
    functions: ['accumulator', 'mulch', 'pollinator'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [4, 5, 6, 7, 8, 9],
    color: '#7d5eb8',
    shortNote: 'Deep taproot mines potassium & minerals; chop-and-drop mulch powerhouse.',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    scientificName: 'Lavandula angustifolia',
    layer: 4,
    layerLabel: 'Herbaceous',
    radiusMeters: 0.55,
    castsShade: false,
    sunNeed: 'full',
    functions: ['pollinator', 'pest-confuser'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [6, 7, 8],
    color: '#8e6ce0',
    shortNote: 'Aromatic bee magnet that confuses orchard pests on sunny southern edges.',
  },
  {
    id: 'chives',
    name: 'Chives & Alliums',
    scientificName: 'Allium schoenoprasum',
    layer: 4,
    layerLabel: 'Herbaceous',
    radiusMeters: 0.45,
    castsShade: false,
    sunNeed: 'full',
    functions: ['pest-confuser', 'pollinator'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [4, 5, 6, 7, 8, 9],
    color: '#c75b82',
    shortNote: 'Classic apple-tree companion that deters aphids and apple scab.',
  },
  {
    id: 'clover',
    name: 'White Clover',
    scientificName: 'Trifolium repens',
    layer: 5,
    layerLabel: 'Groundcover',
    radiusMeters: 0.8,
    castsShade: false,
    sunNeed: 'full',
    functions: ['nitrogen-fixer', 'mulch', 'pollinator'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [5, 6, 7, 8],
    color: '#4ea352',
    shortNote: 'Living carpet that fixes atmospheric nitrogen and holds soil moisture.',
  },
  {
    id: 'strawberry',
    name: 'Alpine Strawberry',
    scientificName: 'Fragaria vesca',
    layer: 5,
    layerLabel: 'Groundcover',
    radiusMeters: 0.55,
    castsShade: false,
    sunNeed: 'partial',
    functions: ['mulch'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [5, 6, 7, 8, 9],
    color: '#cf3c4e',
    shortNote: 'Edible groundcover that fruits happily in dappled orchard light.',
  },
  {
    id: 'wild_garlic',
    name: 'Wild Garlic (Bärlauch)',
    scientificName: 'Allium ursinum',
    layer: 6,
    layerLabel: 'Root / Shade',
    radiusMeters: 0.6,
    castsShade: false,
    sunNeed: 'shade',
    functions: ['pest-confuser', 'mulch'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [3, 4, 5],
    color: '#2e8247',
    shortNote: 'Thrives on the cool northern shade side of canopy trees in early spring.',
  },
  {
    id: 'runner_bean',
    name: 'Scarlet Runner Bean',
    scientificName: 'Phaseolus coccineus',
    layer: 7,
    layerLabel: 'Vine',
    radiusMeters: 0.5,
    castsShade: false,
    sunNeed: 'full',
    functions: ['nitrogen-fixer', 'pollinator'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [7, 8, 9, 10],
    color: '#d94848',
    shortNote: 'Climbs upward for light while fixing nitrogen and feeding hummingbirds/bees.',
  },
];

export const SPECIES_BY_ID: Record<string, GuildSpecies> = Object.fromEntries(
  GUILD_SPECIES.map((s) => [s.id, s])
);

export const PRESET_LAYOUTS: Record<string, Array<{ speciesId: string; x: number; y: number }>> = {
  apple_guild: [
    { speciesId: 'apple', x: 5.0, y: 4.0 },
    { speciesId: 'comfrey', x: 3.4, y: 4.8 },
    { speciesId: 'clover', x: 5.4, y: 5.7 },
    { speciesId: 'lavender', x: 6.7, y: 5.2 },
    { speciesId: 'chives', x: 4.2, y: 5.6 },
    { speciesId: 'wild_garlic', x: 4.8, y: 2.1 },
    { speciesId: 'strawberry', x: 6.4, y: 3.4 },
    { speciesId: 'autumn_olive', x: 2.0, y: 3.4 },
  ],
  woodland_edge: [
    { speciesId: 'hazelnut', x: 3.4, y: 3.2 },
    { speciesId: 'elderberry', x: 6.8, y: 3.4 },
    { speciesId: 'wild_garlic', x: 3.4, y: 1.7 },
    { speciesId: 'comfrey', x: 5.1, y: 4.2 },
    { speciesId: 'strawberry', x: 6.4, y: 5.1 },
    { speciesId: 'clover', x: 4.6, y: 5.6 },
  ],
};
