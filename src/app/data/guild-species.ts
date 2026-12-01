export type ClimateZone = 'central-eu' | 'maritime' | 'mediterranean';

export type UnitSystem = 'm' | 'ft';

export type SoilType = 'loam' | 'clay' | 'sandy' | 'acidic';

export const SOIL_META: Record<SoilType, { label: string; note: string }> = {
  loam: { label: 'Balanced Loam', note: 'Rich, well-draining garden soil (pH 6.2–7.0)' },
  clay: { label: 'Heavy Clay', note: 'Holds water; Mediterranean herbs need raised mounds/grit' },
  sandy: { label: 'Dry Sandy', note: 'Fast-draining; moisture-lovers need extra woodchip mulch' },
  acidic: { label: 'Acidic Forest', note: 'pH 4.8–5.8; ideal for woodland berries & pine-needle mulch' },
};

export type PlotShape = 'circle' | 'row' | 'multi';

export const PLOT_SHAPE_META: Record<
  PlotShape,
  { label: string; width: number; height: number; note: string }
> = {
  circle: {
    label: 'Circle',
    width: 10,
    height: 8,
    note: 'Classic single-guild circular turntable (10m × 8m)',
  },
  row: {
    label: 'Long Row',
    width: 14,
    height: 5,
    note: 'Fence-line hedgerow or alley-cropping strip (14m × 5m)',
  },
  multi: {
    label: 'Multi-Guild',
    width: 14,
    height: 8,
    note: 'Wide plot for 2–3 overlapping guilds & shared bridges (14m × 8m)',
  },
};

export type GroundStyle = 'woodchips' | 'meadow' | 'humus' | 'gravel';

export const GROUND_META: Record<
  GroundStyle,
  { label: string; note: string; bgHex: string; dotHex: string }
> = {
  woodchips: {
    label: 'Woodchips',
    note: 'Fungal-rich arborist mulch that locks in moisture & suppresses weeds',
    bgHex: '#dfd3be',
    dotHex: '#a98960',
  },
  meadow: {
    label: 'Meadow',
    note: 'Soft orchard grass & wildflowers for pollinator alleys',
    bgHex: '#d7e5c6',
    dotHex: '#7fa364',
  },
  humus: {
    label: 'Leaf Mold',
    note: 'Dark woodland humus & compost for shade-loving roots',
    bgHex: '#cfc7b8',
    dotHex: '#6b5542',
  },
  gravel: {
    label: 'Warm Gravel',
    note: 'Free-draining limestone gravel for dry Mediterranean sun-traps',
    bgHex: '#e8e0cf',
    dotHex: '#b8a88a',
  },
};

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
  {
    id: 'black_currant',
    name: 'Black Currant',
    scientificName: 'Ribes nigrum',
    layer: 3,
    layerLabel: 'Shrub',
    radiusMeters: 0.95,
    castsShade: false,
    sunNeed: 'partial',
    functions: ['pollinator'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [6, 7],
    color: '#432954',
    shortNote: 'Shade-tolerant vitamin-C berry shrub that fruits happily along northern tree edges.',
  },
  {
    id: 'rhubarb',
    name: 'Garden Rhubarb',
    scientificName: 'Rheum rhabarbarum',
    layer: 4,
    layerLabel: 'Herbaceous',
    radiusMeters: 0.75,
    castsShade: false,
    sunNeed: 'partial',
    functions: ['mulch', 'accumulator'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [4, 5, 6],
    color: '#b8374a',
    shortNote: 'Giant umbrella leaves smother weeds naturally while yielding tart ruby spring stalks.',
  },
  {
    id: 'borage',
    name: 'Starflower Borage',
    scientificName: 'Borago officinalis',
    layer: 4,
    layerLabel: 'Herbaceous',
    radiusMeters: 0.55,
    castsShade: false,
    sunNeed: 'full',
    functions: ['pollinator', 'accumulator'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [5, 6, 7, 8, 9],
    color: '#2e64c4',
    shortNote: 'Refills nectar every 2 minutes for bees; deep taproot mines potassium and calcium.',
  },
  {
    id: 'pear',
    name: 'European Pear',
    scientificName: 'Pyrus communis',
    layer: 1,
    layerLabel: 'Canopy',
    radiusMeters: 1.75,
    castsShade: true,
    sunNeed: 'full',
    functions: ['canopy'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [8, 9, 10],
    color: '#9e9c34',
    shortNote: 'Graceful upright orchard tree with lighter, narrower shade than heritage apple.',
  },
  {
    id: 'gooseberry',
    name: 'European Gooseberry',
    scientificName: 'Ribes uva-crispa',
    layer: 3,
    layerLabel: 'Shrub',
    radiusMeters: 0.85,
    castsShade: false,
    sunNeed: 'partial',
    functions: ['pollinator'],
    climates: ['central-eu', 'maritime'],
    harvestMonths: [6, 7],
    color: '#889941',
    shortNote: 'Classic cool-climate understory berry that fruits reliably in dappled tree shade.',
  },
  {
    id: 'rosemary',
    name: 'Woody Rosemary',
    scientificName: 'Salvia rosmarinus',
    layer: 4,
    layerLabel: 'Herbaceous',
    radiusMeters: 0.65,
    castsShade: false,
    sunNeed: 'full',
    functions: ['pollinator', 'pest-confuser'],
    climates: ['mediterranean', 'maritime', 'central-eu'],
    harvestMonths: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    color: '#3f6e5c',
    shortNote: 'Evergreen aromatic shrub-herb that deters orchard moths and feeds early bees.',
  },
  {
    id: 'yarrow',
    name: 'Common Yarrow',
    scientificName: 'Achillea millefolium',
    layer: 4,
    layerLabel: 'Herbaceous',
    radiusMeters: 0.55,
    castsShade: false,
    sunNeed: 'full',
    functions: ['accumulator', 'pollinator', 'pest-confuser'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [6, 7, 8, 9],
    color: '#c9a64b',
    shortNote: 'Dynamic accumulator whose flat flower heads summon ladybugs and hoverflies.',
  },
  {
    id: 'grape',
    name: 'Hardy Grapevine',
    scientificName: 'Vitis vinifera',
    layer: 7,
    layerLabel: 'Vine',
    radiusMeters: 0.85,
    castsShade: false,
    sunNeed: 'full',
    functions: ['pollinator'],
    climates: ['central-eu', 'maritime', 'mediterranean'],
    harvestMonths: [8, 9, 10],
    color: '#5f377a',
    shortNote: 'Vertical climbing vine that turns sunlit trellises and warm edges into heavy autumn yield.',
  },
];

export const SPECIES_BY_ID: Record<string, GuildSpecies> = Object.fromEntries(
  GUILD_SPECIES.map((s) => [s.id, s])
);

export type PresetCategory = 'Orchard' | 'Small Space' | 'Shade & Edge' | 'Soil & Wildlife';

export interface GuildPreset {
  id: string;
  name: string;
  category: PresetCategory;
  climate: ClimateZone;
  plotShape?: PlotShape;
  site: string;
  story: string;
  plants: Array<{ speciesId: string; x: number; y: number }>;
}

export const GUILD_PRESETS: GuildPreset[] = [
  {
    id: 'apple_guild',
    name: 'Heritage Apple Guild',
    category: 'Orchard',
    climate: 'central-eu',
    site: 'Full Sun · Classic Tree Guild',
    story: 'Text-book temperate fruit tree guild: comfrey mines minerals, clover & autumn olive fix nitrogen, chives confuse aphids, and wild garlic tucks into the cool northern shade.',
    plants: [
      { speciesId: 'apple', x: 5.0, y: 4.0 },
      { speciesId: 'comfrey', x: 3.4, y: 4.8 },
      { speciesId: 'clover', x: 5.4, y: 5.7 },
      { speciesId: 'lavender', x: 6.7, y: 5.2 },
      { speciesId: 'chives', x: 4.2, y: 5.6 },
      { speciesId: 'wild_garlic', x: 4.8, y: 2.1 },
      { speciesId: 'strawberry', x: 6.4, y: 3.4 },
      { speciesId: 'autumn_olive', x: 2.0, y: 3.4 },
    ],
  },
  {
    id: 'fig_sun_trap',
    name: 'Mediterranean Fig Sun-Trap',
    category: 'Orchard',
    climate: 'mediterranean',
    site: 'Warm South-Facing · Drought-Tolerant',
    story: 'Built for hot, dry yards: Hardy Fig anchors the center while drought-loving Lavender, Borage, and Chives draw pollinators and White Clover shades the soil from baking sun.',
    plants: [
      { speciesId: 'fig', x: 5.0, y: 3.6 },
      { speciesId: 'lavender', x: 3.6, y: 5.2 },
      { speciesId: 'lavender', x: 6.4, y: 5.2 },
      { speciesId: 'borage', x: 5.0, y: 5.6 },
      { speciesId: 'clover', x: 4.2, y: 4.8 },
      { speciesId: 'chives', x: 6.2, y: 4.4 },
      { speciesId: 'strawberry', x: 3.6, y: 3.8 },
      { speciesId: 'runner_bean', x: 7.0, y: 3.6 },
    ],
  },
  {
    id: 'hazelnut_coppice',
    name: 'Hazelnut & Currant Coppice',
    category: 'Orchard',
    climate: 'central-eu',
    site: 'Sun to Part-Shade · Nut & Berry',
    story: 'A productive mid-height nut guild that fits medium yards: Hazelnut pairs with shade-tolerant Black Currant, Rhubarb living mulch, and nitrogen-fixing Autumn Olive.',
    plants: [
      { speciesId: 'hazelnut', x: 4.8, y: 3.8 },
      { speciesId: 'autumn_olive', x: 2.3, y: 4.3 },
      { speciesId: 'black_currant', x: 7.0, y: 3.2 },
      { speciesId: 'rhubarb', x: 3.5, y: 5.1 },
      { speciesId: 'comfrey', x: 6.0, y: 4.9 },
      { speciesId: 'wild_garlic', x: 4.8, y: 2.3 },
      { speciesId: 'clover', x: 4.8, y: 5.4 },
    ],
  },
  {
    id: 'berry_pollinator_border',
    name: 'Sunny Berry & Pollinator Border',
    category: 'Small Space',
    climate: 'central-eu',
    site: 'No Tall Tree · Courtyard / Small Yard',
    story: 'Proof you do not need a canopy tree! Elderberry and Black Currant anchor a compact berry border ringed with Borage, Lavender, Alpine Strawberries, and Chives.',
    plants: [
      { speciesId: 'elderberry', x: 3.8, y: 3.4 },
      { speciesId: 'black_currant', x: 6.5, y: 3.6 },
      { speciesId: 'borage', x: 5.1, y: 4.8 },
      { speciesId: 'lavender', x: 3.3, y: 5.1 },
      { speciesId: 'strawberry', x: 6.4, y: 5.2 },
      { speciesId: 'chives', x: 4.4, y: 5.7 },
      { speciesId: 'clover', x: 5.6, y: 5.8 },
    ],
  },
  {
    id: 'kitchen_herb_patch',
    name: 'Kitchen Pantry & Bean Trellis',
    category: 'Small Space',
    climate: 'maritime',
    site: 'Compact Full Sun · Daily Cooking Yield',
    story: 'High-yield edible border with zero tall trees: vertical Scarlet Runner Beans climb behind Rhubarb, Chives, Lavender, Borage, and ever-bearing Alpine Strawberries.',
    plants: [
      { speciesId: 'runner_bean', x: 4.1, y: 2.8 },
      { speciesId: 'runner_bean', x: 5.9, y: 2.8 },
      { speciesId: 'rhubarb', x: 3.4, y: 4.4 },
      { speciesId: 'borage', x: 5.0, y: 4.3 },
      { speciesId: 'lavender', x: 6.6, y: 4.4 },
      { speciesId: 'chives', x: 4.3, y: 5.5 },
      { speciesId: 'strawberry', x: 5.7, y: 5.5 },
      { speciesId: 'clover', x: 5.0, y: 6.1 },
    ],
  },
  {
    id: 'woodland_edge',
    name: 'Shady Woodland Edge Glade',
    category: 'Shade & Edge',
    climate: 'central-eu',
    site: 'Dappled / Partial Shade · Cool North Side',
    story: 'Designed for cooler or north-facing slopes: Wild Garlic carpets the northern tree shadow while Black Currant, Rhubarb, Comfrey, and Alpine Strawberry thrive in dappled light.',
    plants: [
      { speciesId: 'hazelnut', x: 3.6, y: 3.4 },
      { speciesId: 'elderberry', x: 6.9, y: 3.5 },
      { speciesId: 'wild_garlic', x: 3.6, y: 1.9 },
      { speciesId: 'black_currant', x: 5.4, y: 2.8 },
      { speciesId: 'rhubarb', x: 4.6, y: 4.6 },
      { speciesId: 'comfrey', x: 6.2, y: 4.7 },
      { speciesId: 'strawberry', x: 5.2, y: 5.6 },
    ],
  },
  {
    id: 'soil_pioneer',
    name: 'Soil-Repair Pioneer Guild',
    category: 'Soil & Wildlife',
    climate: 'central-eu',
    site: 'Compacted Clay / Tired Lawn Restoration',
    story: 'Supercharges dead soil in 2–3 seasons: Autumn Olive, White Clover, and Runner Beans pump in nitrogen while deep Comfrey and Borage taproots break clay and cycle minerals.',
    plants: [
      { speciesId: 'autumn_olive', x: 5.0, y: 3.8 },
      { speciesId: 'comfrey', x: 3.5, y: 4.4 },
      { speciesId: 'comfrey', x: 6.5, y: 4.4 },
      { speciesId: 'borage', x: 4.3, y: 5.4 },
      { speciesId: 'borage', x: 5.7, y: 5.4 },
      { speciesId: 'clover', x: 5.0, y: 5.0 },
      { speciesId: 'rhubarb', x: 3.9, y: 2.6 },
      { speciesId: 'runner_bean', x: 6.3, y: 2.8 },
    ],
  },
  {
    id: 'all_season_pantry',
    name: 'All-Season Harvest Pantry',
    category: 'Orchard',
    climate: 'central-eu',
    site: 'Full Sun · Continuous Mar–Oct Harvest',
    story: 'Tuned for the 12-month calendar: Wild Garlic & Rhubarb open spring, Black Currant & Strawberries carry summer, and Heritage Apple, Runner Beans & Autumn Olive close autumn.',
    plants: [
      { speciesId: 'apple', x: 5.0, y: 4.0 },
      { speciesId: 'wild_garlic', x: 5.0, y: 2.1 },
      { speciesId: 'rhubarb', x: 3.3, y: 4.5 },
      { speciesId: 'black_currant', x: 7.4, y: 3.4 },
      { speciesId: 'strawberry', x: 6.3, y: 5.2 },
      { speciesId: 'chives', x: 4.4, y: 5.6 },
      { speciesId: 'runner_bean', x: 5.8, y: 5.8 },
      { speciesId: 'autumn_olive', x: 2.1, y: 3.3 },
      { speciesId: 'borage', x: 3.8, y: 5.5 },
    ],
  },
  {
    id: 'pollinator_haven',
    name: 'Starflower & Lavender Pollinator Haven',
    category: 'Soil & Wildlife',
    climate: 'maritime',
    site: 'Sunny Meadow · Bees, Hoverflies & Birds',
    story: 'Non-stop nectar from April to October: Elderberry and Borage anchor a bee sanctuary ringed with fragrant Lavender, Chives, White Clover, and Scarlet Runner Beans.',
    plants: [
      { speciesId: 'elderberry', x: 5.0, y: 3.5 },
      { speciesId: 'borage', x: 3.6, y: 4.6 },
      { speciesId: 'borage', x: 6.4, y: 4.6 },
      { speciesId: 'lavender', x: 4.2, y: 5.6 },
      { speciesId: 'lavender', x: 5.8, y: 5.6 },
      { speciesId: 'chives', x: 5.0, y: 5.2 },
      { speciesId: 'clover', x: 3.2, y: 3.6 },
      { speciesId: 'runner_bean', x: 6.9, y: 3.4 },
    ],
  },
  {
    id: 'edible_hedgerow',
    name: 'Three-Tier Edible Privacy Hedge',
    category: 'Shade & Edge',
    climate: 'central-eu',
    plotShape: 'row',
    site: 'Long Row (14m × 5m) · Living Windbreak',
    story: 'A 14-meter layered fence-line hedgerow: Hazelnut, Autumn Olive, and Elderberry step down from the North back edge to Black Currant, Comfrey, Lavender, and Strawberries along the sunny South front.',
    plants: [
      { speciesId: 'hazelnut', x: 2.4, y: 1.6 },
      { speciesId: 'autumn_olive', x: 6.4, y: 1.5 },
      { speciesId: 'elderberry', x: 10.6, y: 1.6 },
      { speciesId: 'black_currant', x: 4.4, y: 2.9 },
      { speciesId: 'gooseberry', x: 8.5, y: 2.9 },
      { speciesId: 'comfrey', x: 12.2, y: 2.7 },
      { speciesId: 'strawberry', x: 2.8, y: 3.8 },
      { speciesId: 'clover', x: 6.5, y: 3.9 },
      { speciesId: 'lavender', x: 10.5, y: 3.9 },
    ],
  },
  {
    id: 'pear_yarrow_guild',
    name: 'European Pear & Yarrow Guild',
    category: 'Orchard',
    climate: 'central-eu',
    site: 'Full Sun · Classic Pear Understory',
    story: 'Graceful European Pear anchors the center while Yarrow summons beneficial hoverflies, Gooseberry fruits along the dappled edge, Comfrey mines minerals, and Wild Garlic fills the cool North shade.',
    plants: [
      { speciesId: 'pear', x: 5.0, y: 4.0 },
      { speciesId: 'yarrow', x: 3.6, y: 5.1 },
      { speciesId: 'yarrow', x: 6.3, y: 5.2 },
      { speciesId: 'gooseberry', x: 7.3, y: 3.7 },
      { speciesId: 'comfrey', x: 3.3, y: 4.1 },
      { speciesId: 'clover', x: 5.0, y: 5.7 },
      { speciesId: 'wild_garlic', x: 5.0, y: 2.1 },
      { speciesId: 'autumn_olive', x: 2.0, y: 3.2 },
    ],
  },
  {
    id: 'mediterranean_vineyard',
    name: 'Rosemary & Grape Sun Pergola',
    category: 'Orchard',
    climate: 'mediterranean',
    site: 'Hot & Dry · Mediterranean Patio',
    story: 'A sun-drenched Mediterranean oasis: Hardy Fig pairs with climbing Hardy Grapevines on the sunny flank, underscored by drought-hardy Rosemary, Lavender, Yarrow, Borage, and White Clover.',
    plants: [
      { speciesId: 'fig', x: 4.5, y: 3.6 },
      { speciesId: 'grape', x: 7.0, y: 3.6 },
      { speciesId: 'grape', x: 7.4, y: 5.0 },
      { speciesId: 'rosemary', x: 3.1, y: 4.9 },
      { speciesId: 'lavender', x: 5.8, y: 5.3 },
      { speciesId: 'yarrow', x: 4.4, y: 5.6 },
      { speciesId: 'borage', x: 5.9, y: 4.3 },
      { speciesId: 'clover', x: 3.9, y: 4.7 },
    ],
  },
  {
    id: 'apothecary_tea_garden',
    name: 'Culinary Tea & Apothecary Border',
    category: 'Small Space',
    climate: 'maritime',
    site: 'No Tall Tree · Aromatic Herb Sanctuary',
    story: 'Zero tall trees needed—an intensely fragrant culinary & tea border layering evergreen Rosemary, Lavender, Yarrow, Starflower Borage, Chives, Alpine Strawberry, and White Clover.',
    plants: [
      { speciesId: 'rosemary', x: 3.7, y: 3.4 },
      { speciesId: 'rosemary', x: 6.3, y: 3.4 },
      { speciesId: 'yarrow', x: 5.0, y: 3.1 },
      { speciesId: 'lavender', x: 3.3, y: 4.9 },
      { speciesId: 'borage', x: 5.0, y: 4.6 },
      { speciesId: 'lavender', x: 6.7, y: 4.9 },
      { speciesId: 'chives', x: 4.2, y: 5.6 },
      { speciesId: 'strawberry', x: 5.8, y: 5.6 },
      { speciesId: 'clover', x: 5.0, y: 6.2 },
    ],
  },
  {
    id: 'gooseberry_shade_understory',
    name: 'Gooseberry & Currant Shade Glade',
    category: 'Shade & Edge',
    climate: 'central-eu',
    site: 'Dappled Shade · Cool Orchard Understory',
    story: 'Built for cooler sites and dappled light: European Pear and Hazelnut cast light shade over Gooseberry, Black Currant, Rhubarb, Wild Garlic, and Alpine Strawberries.',
    plants: [
      { speciesId: 'pear', x: 3.6, y: 3.6 },
      { speciesId: 'hazelnut', x: 6.8, y: 3.5 },
      { speciesId: 'gooseberry', x: 5.4, y: 4.9 },
      { speciesId: 'black_currant', x: 2.6, y: 5.2 },
      { speciesId: 'wild_garlic', x: 3.6, y: 1.9 },
      { speciesId: 'rhubarb', x: 6.6, y: 5.1 },
      { speciesId: 'strawberry', x: 4.2, y: 5.5 },
      { speciesId: 'yarrow', x: 5.1, y: 6.0 },
    ],
  },
  {
    id: 'dual_orchard_bridge',
    name: 'Twin Apple & Pear Bridge Guild',
    category: 'Orchard',
    climate: 'central-eu',
    plotShape: 'multi',
    site: 'Multi-Guild Plot (14m × 8m) · Shared Support Bridge',
    story: 'Shows how neighboring guilds connect: Heritage Apple and European Pear sit side-by-side while a shared Autumn Olive, Comfrey, and Yarrow pollinator corridor bridges nitrogen and beneficial insects to both trees.',
    plants: [
      { speciesId: 'apple', x: 3.8, y: 4.0 },
      { speciesId: 'pear', x: 10.2, y: 4.0 },
      { speciesId: 'autumn_olive', x: 7.0, y: 3.7 },
      { speciesId: 'comfrey', x: 5.6, y: 5.0 },
      { speciesId: 'comfrey', x: 8.4, y: 5.0 },
      { speciesId: 'yarrow', x: 7.0, y: 5.5 },
      { speciesId: 'clover', x: 3.9, y: 5.7 },
      { speciesId: 'clover', x: 10.1, y: 5.7 },
      { speciesId: 'wild_garlic', x: 3.8, y: 2.1 },
      { speciesId: 'wild_garlic', x: 10.2, y: 2.1 },
      { speciesId: 'chives', x: 2.3, y: 5.1 },
      { speciesId: 'borage', x: 11.7, y: 5.1 },
    ],
  },
  {
    id: 'fenceline_berry_alley',
    name: 'South-Facing Grape & Berry Row',
    category: 'Small Space',
    climate: 'maritime',
    plotShape: 'row',
    site: 'Long Row (14m × 5m) · Fence / Driveway Strip',
    story: 'Turns a narrow sunny fence line into an edible alley: trellised Hardy Grapevines and Runner Beans line the North fence behind Black Currant, Gooseberry, Rosemary, Lavender, and Alpine Strawberries.',
    plants: [
      { speciesId: 'grape', x: 2.6, y: 1.4 },
      { speciesId: 'grape', x: 6.4, y: 1.4 },
      { speciesId: 'runner_bean', x: 10.6, y: 1.4 },
      { speciesId: 'black_currant', x: 4.5, y: 2.4 },
      { speciesId: 'gooseberry', x: 8.5, y: 2.4 },
      { speciesId: 'rosemary', x: 12.1, y: 2.5 },
      { speciesId: 'lavender', x: 2.8, y: 3.6 },
      { speciesId: 'borage', x: 6.4, y: 3.6 },
      { speciesId: 'strawberry', x: 9.8, y: 3.7 },
      { speciesId: 'chives', x: 4.6, y: 3.8 },
    ],
  },
];

export const PRESET_LAYOUTS: Record<string, Array<{ speciesId: string; x: number; y: number }>> =
  Object.fromEntries(GUILD_PRESETS.map((p) => [p.id, p.plants]));

