import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from './services/guild-planner.service';
import {
  CLIMATE_META,
  ClimateZone,
  FUNCTION_META,
  GUILD_PRESETS,
  GuildPreset,
  GuildSpecies,
  LAYER_META,
  PresetCategory,
  SOIL_META,
  SPECIES_BY_ID,
  SoilType,
} from './data/guild-species';
import { GuildTurntable3dComponent } from './components/guild-turntable-3d/guild-turntable-3d.component';
import { GuildAnalyticsComponent } from './components/guild-analytics/guild-analytics.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GuildTurntable3dComponent, GuildAnalyticsComponent],
  template: `
    <div class="min-h-screen flex flex-col print:min-h-0 print:block">
      <!-- Sleek Studio Header -->
      <header class="bg-white/92 backdrop-blur-md border-b border-[#dce4de] sticky top-0 z-30 print:hidden">
        <div class="max-w-[2200px] mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <!-- Brand -->
          <div>
            <p class="hidden sm:block font-mono text-[9px] uppercase tracking-[0.2em] text-[#1b6b43] font-semibold leading-none">
              Permaculture Guild Studio
            </p>
            <h1 class="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#14261c] leading-tight">
              GuildCraft
            </h1>
          </div>

          <!-- Right Controls: Guild Library, Planting Plan, Soil, Climate, Units, Share -->
          <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              (click)="showLibrary.set(true)"
              class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1b6b43] text-white hover:bg-[#155736] shadow-sm transition-colors flex items-center gap-1.5"
            >
              <span>Guild Library</span>
              <span class="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-white/20">
                {{ presets.length }}
              </span>
            </button>

            <button
              type="button"
              (click)="showPlantingPlan.set(true)"
              class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#f5efe2] text-[#2f2618] border border-[#dfd2b9] hover:bg-[#ece3cf] transition-colors"
              title="Open printable nursery shopping list, planting guide & custom bed size"
            >
              Nursery List
            </button>

            <select
              aria-label="Soil type"
              [value]="planner.soilType()"
              (change)="onSoilChange($event)"
              class="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[#f4f7f5] border border-[#d6e0d9] text-[#14261c] focus:outline-none focus:border-[#1b6b43]"
              title="Your site's soil type (checks plant drainage & pH compatibility)"
            >
              @for (s of soilTypes; track s) {
                <option [value]="s">{{ soilMeta[s].label }}</option>
              }
            </select>

            <select
              aria-label="Climate zone"
              [value]="planner.climate()"
              (change)="onClimateChange($event)"
              class="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[#f4f7f5] border border-[#d6e0d9] text-[#14261c] focus:outline-none focus:border-[#1b6b43]"
            >
              @for (z of climateZones; track z) {
                <option [value]="z">{{ climateMeta[z].label }} ({{ climateMeta[z].zone }})</option>
              }
            </select>

            <!-- Metric / Imperial Units Toggle -->
            <div class="inline-flex rounded-xl bg-[#f1f5f2] p-0.5 border border-[#d6e0d9]">
              <button
                type="button"
                (click)="planner.unit.set('m')"
                class="px-2 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors"
                [class]="planner.unit() === 'm' ? 'bg-[#14261c] text-white' : 'text-[#4c5f53]'"
              >
                m
              </button>
              <button
                type="button"
                (click)="planner.unit.set('ft')"
                class="px-2 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors"
                [class]="planner.unit() === 'ft' ? 'bg-[#14261c] text-white' : 'text-[#4c5f53]'"
              >
                ft
              </button>
            </div>

            <button
              type="button"
              (click)="copyShareLink()"
              class="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#f4f7f5] text-[#14261c] border border-[#d6e0d9] hover:bg-white transition-colors"
              title="Copy a shareable link to this guild layout"
            >
              {{ shared() ? '✓ Link Copied' : 'Share' }}
            </button>

            <button
              type="button"
              (click)="planner.loadPreset('blank')"
              class="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[#fdf3f3] text-[#7f2b2b] border border-[#f0d0d0] hover:bg-[#fbe7e7] transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </header>

      <!-- Responsive Studio Workspace (Stage-First on Mobile, Fluid Wide 3-Column on Desktop) -->
      <main class="flex-1 max-w-[2200px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-5 print:hidden">
        <!-- Quick Horizontal Guild Preset Ribbon -->
        <div class="mb-3.5 flex items-center gap-2 overflow-x-auto pb-1">
          <span class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold shrink-0">
            Quick Spin:
          </span>
          @for (p of presets; track p.id) {
            @let active = planner.activePresetId() === p.id;
            <button
              type="button"
              (click)="planner.loadPreset(p.id)"
              class="shrink-0 px-2.5 py-1 rounded-full text-xs font-medium border transition-all"
              [class]="
                active
                  ? 'bg-[#14261c] text-white border-[#14261c] shadow-sm'
                  : 'bg-white text-[#233d2e] border-[#dce4de] hover:border-[#9ebca8]'
              "
            >
              {{ p.name }}
            </button>
          }
        </div>

        <div
          class="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_320px] gap-4 lg:gap-6 items-start"
          [ngClass]="
            paletteCollapsed()
              ? 'xl:grid-cols-[56px_minmax(0,1fr)_330px]'
              : 'xl:grid-cols-[310px_minmax(0,1fr)_330px]'
          "
        >
          <!-- Center Stage (renders FIRST on mobile & left column on mid-size 2-column screens) -->
          <section class="order-1 xl:order-2 min-w-0 space-y-3">
            <app-guild-turntable-3d (zoomPlate)="lightboxSpecies.set($event)" />

            <!-- Collapsible Plant Selector for Small & Mid-Size Screens (< xl) -->
            <div class="xl:hidden studio-panel p-3 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    (click)="paletteCollapsed.set(!paletteCollapsed())"
                    class="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-bold hover:text-[#124d2f]"
                    [attr.aria-expanded]="!paletteCollapsed()"
                  >
                    <span>{{ paletteCollapsed() ? '▸' : '▾' }}</span>
                    <span>Plant Selector ({{ filteredSpecies().length }})</span>
                  </button>
                  @if (!paletteCollapsed()) {
                    <button
                      type="button"
                      (click)="showLayerLegend.set(!showLayerLegend())"
                      class="px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors"
                      [class]="
                        showLayerLegend()
                          ? 'bg-[#1b6b43] text-white border-[#1b6b43]'
                          : 'bg-[#f4f7f5] text-[#284533] border-[#d3e0d7]'
                      "
                    >
                      ? 7 Layers
                    </button>
                  }
                </div>
                <div class="flex items-center gap-1.5">
                  @if (planner.activeBrushSpeciesId()) {
                    <button
                      type="button"
                      (click)="planner.activeBrushSpeciesId.set(null)"
                      class="px-2 py-0.5 rounded-md bg-[#14261c] text-white text-[11px] font-semibold"
                    >
                      Done
                    </button>
                  } @else if (!paletteCollapsed() && selectedLayerFilter() !== null) {
                    <button
                      type="button"
                      (click)="selectedLayerFilter.set(null)"
                      class="text-[11px] font-semibold text-[#1b6b43]"
                    >
                      Show All
                    </button>
                  }
                  <button
                    type="button"
                    (click)="paletteCollapsed.set(!paletteCollapsed())"
                    class="px-2 py-0.5 rounded-lg bg-[#f4f7f5] hover:bg-[#e7efe9] border border-[#d6e2d9] text-[10px] font-semibold text-[#284533]"
                  >
                    {{ paletteCollapsed() ? 'Expand' : 'Collapse' }}
                  </button>
                </div>
              </div>

              @if (!paletteCollapsed()) {
                <input
                  type="search"
                  [value]="speciesSearch()"
                  (input)="onSearchInput($event)"
                  placeholder="Search 28 plants (e.g. blueberry, tomato)..."
                  class="w-full px-3 py-1.5 rounded-xl border border-[#d6e0d9] bg-[#f8faf8] text-xs text-[#14261c] placeholder:text-[#7c8f83] focus:outline-none focus:border-[#1b6b43] focus:bg-white transition-colors"
                />

              @if (showLayerLegend()) {
                <div class="rounded-xl bg-[#f7faf7] border border-[#dce6de] p-2.5 space-y-1.5 text-[11px]">
                  <div class="flex items-center justify-between">
                    <span class="font-semibold text-[#14261c]">Food Forest Layers (tap to filter)</span>
                    @if (selectedLayerFilter() !== null) {
                      <button type="button" (click)="selectedLayerFilter.set(null)" class="text-[10px] font-semibold text-[#1b6b43]">
                        Reset
                      </button>
                    }
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    @for (lm of layerMeta; track lm.layer) {
                      <button
                        type="button"
                        (click)="toggleLayerFilter(lm.layer)"
                        class="text-left px-2 py-1 rounded-lg border flex items-start gap-2 transition-colors"
                        [class]="
                          selectedLayerFilter() === lm.layer
                            ? 'bg-[#e6f5ec] border-[#1b6b43]'
                            : 'bg-white border-[#e5ece7] hover:border-[#b9ccb9]'
                        "
                      >
                        <span class="w-2 h-2 rounded-full mt-1 shrink-0" [style.backgroundColor]="lm.color"></span>
                        <div class="min-w-0">
                          <span class="font-mono font-bold text-[10px] text-[#14261c]">L{{ lm.layer }} {{ lm.label }}</span>
                          <span class="text-[10px] text-[#56695d] ml-1">({{ lm.height }})</span>
                          <p class="text-[10px] text-[#56695d] leading-snug">{{ lm.role }}</p>
                        </div>
                      </button>
                    }
                  </div>
                </div>
              }

              <div class="flex gap-2 overflow-x-auto pb-1 snap-x">
                @for (spec of filteredSpecies(); track spec.id) {
                  @let active = planner.activeBrushSpeciesId() === spec.id;
                  <button
                    type="button"
                    (click)="planner.activeBrushSpeciesId.set(active ? null : spec.id)"
                    class="snap-start shrink-0 w-24 p-1.5 rounded-xl border transition-all flex flex-col items-center text-center gap-1"
                    [class]="
                      active
                        ? 'bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]'
                        : 'bg-white border-[#e4ebe6]'
                    "
                  >
                    <div class="w-12 h-12 rounded-lg bg-[#f5efe2] border border-[#e4dac5] p-0.5 flex items-center justify-center overflow-hidden">
                      <img
                        [src]="'assets/side/' + spec.id + '.png'"
                        [alt]="spec.name"
                        loading="lazy"
                        class="w-full h-full object-contain"
                      />
                    </div>
                    <span class="font-display font-bold text-[11px] text-[#14261c] leading-tight line-clamp-1 w-full">
                      {{ spec.name }}
                    </span>
                    <span class="font-mono text-[9px] text-[#56695d] truncate w-full">
                      L{{ spec.layer }} · {{ spec.layerLabel }}
                    </span>
                  </button>
                }
              </div>
              }
            </div>

            <!-- Ecological Story Card for Active Preset -->
            @if (planner.activePreset(); as pr) {
              <div class="studio-panel px-4 py-3 bg-[#f9fbf8] border-l-4 border-l-[#1b6b43] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div class="space-y-0.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-display font-bold text-sm text-[#14261c]">{{ pr.name }}</span>
                    <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#e8f4ec] text-[#145334]">
                      {{ pr.site }}
                    </span>
                  </div>
                  <p class="text-xs text-[#4b5f53] leading-relaxed">{{ pr.story }}</p>
                </div>
                <button
                  type="button"
                  (click)="showLibrary.set(true)"
                  class="shrink-0 self-start sm:self-center px-2.5 py-1 rounded-lg bg-white border border-[#d6e0d9] text-[11px] font-semibold text-[#1b6b43] hover:bg-[#eef5f0]"
                >
                  Browse All →
                </button>
              </div>
            }
          </section>

          <!-- Wide-Desktop Left Sidebar: Collapsible Plant Species Palette (xl+) -->
          <aside
            class="hidden xl:block xl:order-1 min-w-0 studio-panel transition-all"
            [ngClass]="paletteCollapsed() ? 'p-2 flex flex-col items-center gap-2' : 'p-4 space-y-3'"
          >
            @if (paletteCollapsed()) {
              <button
                type="button"
                (click)="paletteCollapsed.set(false)"
                class="w-full py-3 rounded-xl bg-[#eef6f1] hover:bg-[#dfeee5] border border-[#cde2d4] text-[#1b6b43] flex flex-col items-center gap-2 transition-colors"
                title="Expand Plant Selector"
              >
                <span class="text-sm font-bold leading-none">»</span>
                <span
                  class="font-mono text-[10px] uppercase tracking-wider font-bold"
                  style="writing-mode: vertical-rl; transform: rotate(180deg);"
                >
                  Plants ({{ filteredSpecies().length }})
                </span>
              </button>
            } @else {
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold">
                  Plant Palette ({{ filteredSpecies().length }})
                </p>
                <p class="text-xs text-[#56695d] mt-0.5">
                  Click any plant to place (hold Shift for multiples).
                </p>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  (click)="showLayerLegend.set(!showLayerLegend())"
                  class="px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors"
                  [class]="
                    showLayerLegend()
                      ? 'bg-[#1b6b43] text-white border-[#1b6b43]'
                      : 'bg-[#f4f7f5] text-[#284533] border-[#d3e0d7] hover:bg-white'
                  "
                  title="Explain the 7 Food Forest Layers (L1–L7)"
                >
                  ? 7L
                </button>
                <button
                  type="button"
                  (click)="paletteCollapsed.set(true)"
                  class="px-1.5 py-1 rounded-lg text-[11px] font-bold border bg-[#f4f7f5] text-[#284533] border-[#d3e0d7] hover:bg-white transition-colors"
                  title="Collapse Plant Palette for a wider 3D view"
                >
                  «
                </button>
              </div>
            </div>

            @if (showLayerLegend()) {
              <div class="rounded-xl bg-[#f7faf7] border border-[#dce6de] p-2.5 space-y-1.5">
                <div class="flex items-center justify-between text-[11px]">
                  <span class="font-semibold text-[#14261c]">7 Food Forest Layers</span>
                  @if (selectedLayerFilter() !== null) {
                    <button
                      type="button"
                      (click)="selectedLayerFilter.set(null)"
                      class="text-[10px] font-semibold text-[#1b6b43] hover:underline"
                    >
                      Show All
                    </button>
                  } @else {
                    <span class="text-[10px] text-[#56695d]">Click to filter</span>
                  }
                </div>
                <div class="space-y-1">
                  @for (lm of layerMeta; track lm.layer) {
                    <button
                      type="button"
                      (click)="toggleLayerFilter(lm.layer)"
                      class="w-full text-left px-2 py-1 rounded-lg border flex items-start gap-2 transition-colors"
                      [class]="
                        selectedLayerFilter() === lm.layer
                          ? 'bg-[#e6f5ec] border-[#1b6b43]'
                          : 'bg-white border-[#e5ece7] hover:border-[#b9ccb9]'
                      "
                    >
                      <span class="w-2 h-2 rounded-full mt-1 shrink-0" [style.backgroundColor]="lm.color"></span>
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                          <span class="font-mono font-bold text-[10px] text-[#14261c]">L{{ lm.layer }} {{ lm.label }}</span>
                          <span class="text-[10px] text-[#56695d]">{{ lm.height }}</span>
                        </div>
                        <p class="text-[10px] text-[#56695d] leading-snug">{{ lm.role }}</p>
                      </div>
                    </button>
                  }
                </div>
              </div>
            }

            @if (planner.activeBrushSpeciesId()) {
              <button
                type="button"
                (click)="planner.activeBrushSpeciesId.set(null)"
                class="w-full py-2 px-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between bg-[#14261c] text-white border-[#14261c] hover:bg-[#1f3b2b]"
              >
                <span>✕ Cancel Placing</span>
                <span class="font-mono text-[10px] opacity-80">Esc</span>
              </button>
            }

            <!-- Instant Species Search -->
            <div class="relative">
              <input
                type="search"
                [value]="speciesSearch()"
                (input)="onSearchInput($event)"
                placeholder="Search 28 plants (e.g. blueberry, tomato)..."
                class="w-full px-3 py-1.5 rounded-xl border border-[#d6e0d9] bg-[#f8faf8] text-xs text-[#14261c] placeholder:text-[#7c8f83] focus:outline-none focus:border-[#1b6b43] focus:bg-white transition-colors"
              />
            </div>

            <div class="space-y-2 max-h-[610px] overflow-y-auto pr-1">
              @for (spec of filteredSpecies(); track spec.id) {
                @let active = planner.activeBrushSpeciesId() === spec.id;
                <button
                  type="button"
                  (click)="planner.activeBrushSpeciesId.set(active ? null : spec.id)"
                  class="w-full text-left p-2 rounded-xl border transition-all flex items-center gap-3"
                  [class]="
                    active
                      ? 'bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]'
                      : 'bg-white border-[#e4ebe6] hover:border-[#b9ccb9]'
                  "
                >
                  <div class="w-11 h-14 rounded-lg bg-[#f5efe2] border border-[#e4dac5] p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      [src]="'assets/botanicals/' + spec.id + '.jpg'"
                      [alt]="spec.name"
                      loading="lazy"
                      class="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-display font-bold text-xs text-[#14261c] truncate">
                        {{ spec.name }}
                      </span>
                      <span
                        class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#f1f5f2] text-[#2d4a39] shrink-0"
                        [title]="'Layer ' + spec.layer + ': ' + spec.layerLabel"
                      >
                        L{{ spec.layer }} · {{ spec.layerLabel }}
                      </span>
                    </div>
                    <p class="text-[11px] text-[#56695d] leading-snug mt-0.5 line-clamp-2">
                      {{ spec.shortNote }}
                    </p>
                  </div>
                </button>
              }
            </div>
            }
          </aside>

          <!-- Right: Live Ecological Analytics & Harvest Calendar -->
          <aside class="order-2 xl:order-3 min-w-0">
            <app-guild-analytics (zoomPlate)="lightboxSpecies.set($event)" />
          </aside>
        </div>
      </main>

      <footer class="border-t border-[#dce4de] bg-white/70 py-4 mt-4 print:hidden">
        <div class="max-w-[2200px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#56695d]">
          <span>
            GuildCraft · Auto-saved locally. Vintage botanical plates: Public Domain via Wikimedia Commons &amp; original watercolors.
          </span>
          <a href="https://spekachu.github.io/" class="font-mono text-[#1b6b43] hover:underline">
            Built by Spencer Johnson →
          </a>
        </div>
      </footer>

      <!-- Curated Guild Library & Custom Saves Modal -->
      @if (showLibrary()) {
        <div
          class="fixed inset-0 z-[95] bg-[#14261c]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          (click)="showLibrary.set(false)"
        >
          <div
            class="studio-panel max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden"
            (click)="$event.stopPropagation()"
          >
            <!-- Modal Header -->
            <div class="px-5 py-4 border-b border-[#dce4de] bg-[#f8faf8] flex items-center justify-between gap-3">
              <div>
                <p class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold">
                  Curated Permaculture Guilds
                </p>
                <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#14261c]">
                  Guild Library &amp; Saved Designs
                </h2>
              </div>
              <button
                type="button"
                (click)="showLibrary.set(false)"
                class="px-3 py-1.5 rounded-xl bg-[#eaf0ec] hover:bg-[#dce6df] text-xs font-semibold text-[#14261c]"
              >
                Close
              </button>
            </div>

            <!-- Category Filters + Save Current Bar -->
            <div class="px-5 py-3 border-b border-[#e6ede8] bg-white flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                @for (cat of presetCategories; track cat) {
                  <button
                    type="button"
                    (click)="selectedCategory.set(cat)"
                    class="px-2.5 py-1 rounded-full text-xs font-semibold transition-colors"
                    [class]="
                      selectedCategory() === cat
                        ? 'bg-[#1b6b43] text-white'
                        : 'bg-[#f1f5f2] text-[#284533] hover:bg-[#e4ede7]'
                    "
                  >
                    {{ cat }}
                  </button>
                }
              </div>

              <div class="flex items-center gap-1.5">
                <input
                  #saveNameInput
                  type="text"
                  placeholder="Name current guild..."
                  class="px-2.5 py-1 rounded-lg border border-[#cfdcd3] text-xs bg-[#f9fbf9] focus:outline-none focus:border-[#1b6b43] w-40 sm:w-48"
                  (keydown.enter)="saveGuildFromInput(saveNameInput)"
                />
                <button
                  type="button"
                  (click)="saveGuildFromInput(saveNameInput)"
                  class="px-3 py-1 rounded-lg bg-[#14261c] text-white text-xs font-semibold hover:bg-[#1f3b2b]"
                >
                  Save Current
                </button>
              </div>
            </div>

            <!-- Scrollable Guild Cards -->
            <div class="p-5 overflow-y-auto space-y-5">
              @if (planner.savedGuilds().length > 0) {
                <div class="space-y-2">
                  <h3 class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold">
                    My Saved Guilds ({{ planner.savedGuilds().length }})
                  </h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    @for (sg of planner.savedGuilds(); track sg.id) {
                      <div class="rounded-xl border border-[#d6e2d9] bg-[#f8fbf9] p-3 flex items-center justify-between gap-2">
                        <div class="min-w-0">
                          <p class="font-display font-bold text-sm text-[#14261c] truncate">{{ sg.name }}</p>
                          <p class="font-mono text-[10px] text-[#56695d]">
                            {{ sg.plants.length }} plants · {{ climateMeta[sg.climate].label }}
                          </p>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            (click)="loadSaved(sg.id)"
                            class="px-2.5 py-1 rounded-lg bg-[#1b6b43] text-white text-xs font-semibold"
                          >
                            Load
                          </button>
                          <button
                            type="button"
                            (click)="planner.deleteSavedGuild(sg.id)"
                            class="px-2 py-1 rounded-lg bg-[#fceaea] text-[#9b2626] text-xs font-semibold"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              }

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                @for (preset of filteredPresets(); track preset.id) {
                  @let active = planner.activePresetId() === preset.id;
                  <button
                    type="button"
                    (click)="selectPreset(preset)"
                    class="text-left rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 hover:shadow-md"
                    [class]="
                      active
                        ? 'bg-[#ecf7f0] border-[#1b6b43] ring-1 ring-[#1b6b43]'
                        : 'bg-white border-[#dce4de] hover:border-[#9ebca8]'
                    "
                  >
                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#eef4f0] text-[#1b6b43] font-semibold">
                          {{ preset.category }}
                        </span>
                        <span class="font-mono text-[10px] text-[#56695d]">
                          {{ preset.plants.length }} plants
                        </span>
                      </div>
                      <h3 class="font-display font-bold text-base text-[#14261c]">
                        {{ preset.name }}
                      </h3>
                      <p class="font-mono text-[10px] text-[#4c6155]">{{ preset.site }}</p>
                      <p class="text-xs text-[#4b5f53] leading-relaxed">
                        {{ preset.story }}
                      </p>
                    </div>

                    <!-- Mini Watercolor Species Strip -->
                    <div class="flex items-center gap-1 pt-2 border-t border-[#e8efe9] overflow-hidden">
                      @for (spId of uniquePresetSpecies(preset); track spId) {
                        <div class="w-8 h-8 rounded-lg bg-[#f5efe2] border border-[#e5dbc7] p-0.5 shrink-0">
                          <img
                            [src]="'assets/side/' + spId + '.png'"
                            [alt]="spId"
                            loading="lazy"
                            class="w-full h-full object-contain"
                          />
                        </div>
                      }
                    </div>
                  </button>
                }
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Printable Nursery Shopping List, Planting Guide & Custom Bed Size Modal -->
      @if (showPlantingPlan()) {
        <div
          class="fixed inset-0 z-[96] bg-[#14261c]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:static print:inset-auto print:block print:bg-white print:backdrop-blur-none print:p-0"
          (click)="showPlantingPlan.set(false)"
        >
          <div
            class="studio-panel max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden print:block print:max-w-none print:max-h-none print:overflow-visible print:shadow-none print:border-0"
            (click)="$event.stopPropagation()"
          >
            <div class="px-5 py-4 border-b border-[#dce4de] bg-[#f8faf8] flex flex-wrap items-center justify-between gap-3 print:bg-white print:px-0 print:pt-0">
              <div>
                <p class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold">
                  Homestead Planting Sheet · {{ planner.formatBedDimensions() }} · {{ soilMeta[planner.soilType()].label }}
                </p>
                <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#14261c]">
                  {{ planner.activePreset()?.name ?? 'Custom Permaculture Guild' }}
                </h2>
              </div>
              <div class="flex items-center gap-2 print:hidden">
                <button
                  type="button"
                  (click)="printPlan()"
                  class="px-3.5 py-1.5 rounded-xl bg-[#1b6b43] text-white hover:bg-[#155736] text-xs font-semibold shadow-sm"
                >
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  (click)="showPlantingPlan.set(false)"
                  class="px-3 py-1.5 rounded-xl bg-[#eaf0ec] hover:bg-[#dce6df] text-xs font-semibold text-[#14261c]"
                >
                  Close
                </button>
              </div>
            </div>

            <div class="p-5 overflow-y-auto space-y-5 print:overflow-visible print:px-0 print:py-4">
              <!-- Custom Bed Dimensions Tool (hidden when printing) -->
              <div class="rounded-xl bg-[#f7faf7] border border-[#dce6de] p-3.5 flex flex-wrap items-center justify-between gap-3 print:hidden">
                <div>
                  <p class="font-semibold text-xs text-[#14261c]">Custom Bed Dimensions (meters)</p>
                  <p class="text-[11px] text-[#56695d]">
                    Resize the 3D bed to match your actual yard (5–20 m wide × 4–14 m deep).
                  </p>
                </div>
                <div class="flex items-center gap-2 text-xs">
                  <label class="flex items-center gap-1 font-mono text-[11px]">
                    W
                    <input
                      #customW
                      type="number"
                      min="5"
                      max="20"
                      [value]="planner.yardWidth"
                      class="w-14 px-2 py-1 rounded-lg border border-[#cfdcd3] bg-white text-center"
                    />
                  </label>
                  <span class="text-[#56695d]">×</span>
                  <label class="flex items-center gap-1 font-mono text-[11px]">
                    D
                    <input
                      #customH
                      type="number"
                      min="4"
                      max="14"
                      [value]="planner.yardHeight"
                      class="w-14 px-2 py-1 rounded-lg border border-[#cfdcd3] bg-white text-center"
                    />
                  </label>
                  <button
                    type="button"
                    (click)="applyCustomSize(customW.value, customH.value)"
                    class="px-3 py-1 rounded-lg bg-[#14261c] text-white font-semibold hover:bg-[#1f3b2b]"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <!-- Scaled Top-Down Printable Garden Layout Map (Vector SVG) -->
              @if (printLayoutData(); as map) {
                <div class="space-y-2 print:break-inside-avoid">
                  <div class="flex items-center justify-between">
                    <h3 class="font-display font-bold text-sm text-[#14261c]">
                      Top-Down Planting Blueprint
                    </h3>
                    <span class="font-mono text-[10px] text-[#56695d]">
                      N ↑ Shade · S ↓ Sun · Grid = 1 m
                    </span>
                  </div>
                  <div class="rounded-xl border border-[#dce4de] bg-[#faf9f4] p-2.5 flex justify-center">
                    <svg
                      [attr.viewBox]="'0 0 ' + map.vbW + ' ' + map.vbH"
                      class="w-full max-h-[280px] print:max-h-[300px] h-auto"
                      role="img"
                      aria-label="Top-down planting blueprint"
                    >
                      <!-- Subtle 1m Grid -->
                      @for (gx of map.gridX; track gx) {
                        <line
                          [attr.x1]="gx"
                          [attr.y1]="map.pad"
                          [attr.x2]="gx"
                          [attr.y2]="map.vbH - map.pad"
                          stroke="#e2e6dc"
                          stroke-width="0.03"
                        />
                      }
                      @for (gy of map.gridY; track gy) {
                        <line
                          [attr.x1]="map.pad"
                          [attr.y1]="gy"
                          [attr.x2]="map.vbW - map.pad"
                          [attr.y2]="gy"
                          stroke="#e2e6dc"
                          stroke-width="0.03"
                        />
                      }

                      <!-- Bed Outline -->
                      @if (planner.plotShape() === 'circle') {
                        <ellipse
                          [attr.cx]="map.pad + map.w / 2"
                          [attr.cy]="map.pad + map.h / 2"
                          [attr.rx]="map.w / 2"
                          [attr.ry]="map.h / 2"
                          fill="#f3efe3"
                          fill-opacity="0.55"
                          stroke="#8da694"
                          stroke-width="0.06"
                        />
                      } @else {
                        <rect
                          [attr.x]="map.pad"
                          [attr.y]="map.pad"
                          [attr.width]="map.w"
                          [attr.height]="map.h"
                          rx="0.2"
                          fill="#f3efe3"
                          fill-opacity="0.55"
                          stroke="#8da694"
                          stroke-width="0.06"
                        />
                      }

                      <!-- Synergy Connections -->
                      @for (seg of map.synergySegments; track $index) {
                        <line
                          [attr.x1]="seg.x1"
                          [attr.y1]="seg.y1"
                          [attr.x2]="seg.x2"
                          [attr.y2]="seg.y2"
                          stroke="#1b8a52"
                          stroke-width="0.04"
                          stroke-dasharray="0.14 0.1"
                          stroke-opacity="0.55"
                        />
                      }

                      <!-- Canopy Spreads & Plant Markers -->
                      @for (pt of map.points; track pt.uid) {
                        <circle
                          [attr.cx]="pt.x"
                          [attr.cy]="pt.y"
                          [attr.r]="pt.r"
                          [attr.fill]="pt.color"
                          fill-opacity="0.14"
                          [attr.stroke]="pt.color"
                          stroke-width="0.04"
                          stroke-opacity="0.65"
                        />
                        <circle
                          [attr.cx]="pt.x"
                          [attr.cy]="pt.y"
                          r="0.13"
                          [attr.fill]="pt.color"
                          stroke="#ffffff"
                          stroke-width="0.04"
                        />
                        <text
                          [attr.x]="pt.x"
                          [attr.y]="pt.y - 0.2"
                          text-anchor="middle"
                          font-size="0.28"
                          font-weight="700"
                          fill="#14261c"
                          stroke="#faf9f4"
                          stroke-width="0.06"
                          paint-order="stroke"
                        >
                          {{ pt.name }}
                        </text>
                      }

                      <!-- Compass North -->
                      <text
                        [attr.x]="map.vbW / 2"
                        [attr.y]="map.pad * 0.65"
                        text-anchor="middle"
                        font-size="0.32"
                        font-weight="700"
                        fill="#1b6b43"
                      >
                        N ↑
                      </text>
                    </svg>
                  </div>
                </div>
              }

              <!-- Nursery Shopping Checklist -->
              <div class="space-y-2.5">
                <div class="flex items-center justify-between">
                  <h3 class="font-display font-bold text-sm text-[#14261c]">
                    Nursery Shopping List ({{ planner.plants().length }} total plants)
                  </h3>
                  <span class="font-mono text-[11px] text-[#1b6b43] font-semibold">
                    Guild Score: {{ planner.guildScore() }}/100
                  </span>
                </div>

                @if (planner.nurseryList().length === 0) {
                  <p class="text-xs text-[#56695d] italic">No plants placed yet.</p>
                } @else {
                  <div class="divide-y divide-[#e8efe9] border border-[#dce4de] rounded-xl overflow-hidden">
                    @for (item of planner.nurseryList(); track item.spec.id) {
                      <div class="p-3 bg-white flex items-start gap-3">
                        <input
                          type="checkbox"
                          class="mt-1 rounded border-[#b9ccb9] text-[#1b6b43] print:border-black"
                        />
                        <div class="w-10 h-10 rounded-lg bg-[#f5efe2] border border-[#e4dac5] p-0.5 shrink-0">
                          <img
                            [src]="'assets/side/' + item.spec.id + '.png'"
                            [alt]="item.spec.name"
                            class="w-full h-full object-contain"
                          />
                        </div>
                        <div class="min-w-0 flex-1">
                          <div class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span class="font-mono font-bold text-xs text-[#1b6b43] mr-1.5">{{ item.count }}×</span>
                              <span class="font-display font-bold text-sm text-[#14261c]">{{ item.spec.name }}</span>
                              <span class="italic text-[11px] text-[#56695d] ml-1.5">{{ item.spec.scientificName }}</span>
                            </div>
                            <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-[#f1f5f2] text-[#2d4a39]">
                              L{{ item.spec.layer }} · {{ item.spec.layerLabel }}
                            </span>
                          </div>
                          <p class="text-xs text-[#4b5f53] mt-0.5">{{ item.plantingTip }}</p>
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>

              <!-- Active Site & Spacing Notes -->
              @if (planner.spatialLinks().length > 0) {
                <div class="space-y-2">
                  <h3 class="font-display font-bold text-sm text-[#14261c]">
                    Site &amp; Companion Notes
                  </h3>
                  <div class="space-y-1.5 text-xs">
                    @for (link of planner.spatialLinks(); track $index) {
                      <div
                        class="px-3 py-1.5 rounded-lg border"
                        [class]="
                          link.kind === 'warning'
                            ? 'bg-[#fceaea] border-[#f0c7c7] text-[#8a2323]'
                            : 'bg-[#edf7f0] border-[#cce6d4] text-[#14472c]'
                        "
                      >
                        {{ link.kind === 'warning' ? '⚠' : '✓' }} {{ link.label }}
                      </div>
                    }
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      }

      <!-- Root-Level Botanical Plate Lightbox -->
      @if (lightboxSpecies(); as sp) {
        <div
          class="fixed inset-0 z-[100] bg-[#14261c]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          (click)="lightboxSpecies.set(null)"
        >
          <div
            class="studio-panel max-w-2xl w-full p-5 sm:p-6 flex flex-col gap-4 max-h-[92vh] overflow-y-auto"
            (click)="$event.stopPropagation()"
          >
            <div class="w-full flex items-center justify-between gap-4">
              <div>
                <h3 class="font-display text-xl font-bold text-[#14261c]">{{ sp.name }}</h3>
                <p class="italic text-xs text-[#56695d]">{{ sp.scientificName }}</p>
              </div>
              <button
                type="button"
                (click)="lightboxSpecies.set(null)"
                class="px-3 py-1.5 rounded-xl bg-[#eef3ef] hover:bg-[#dfe8e1] text-xs font-semibold text-[#14261c]"
              >
                Close
              </button>
            </div>
            <div class="w-full flex justify-center bg-[#f5efe2] rounded-xl p-4 border border-[#e4dac5]">
              <img
                [src]="'assets/botanicals/' + sp.id + '.jpg'"
                [alt]="'Botanical plate of ' + sp.name"
                class="max-h-[52vh] w-auto object-contain mix-blend-multiply"
              />
            </div>
            <div class="w-full space-y-2.5 bg-[#f8faf8] rounded-xl p-3.5 border border-[#e2ebe4]">
              <p class="text-sm text-[#1e3327] leading-relaxed">
                {{ sp.shortNote }}
              </p>
              <div class="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#355141]">
                <span class="px-2 py-0.5 rounded-md bg-white border border-[#d6e5db]">
                  L{{ sp.layer }} · {{ sp.layerLabel }}
                </span>
                <span class="px-2 py-0.5 rounded-md bg-white border border-[#d6e5db]">
                  {{ sp.sunNeed }} sun
                </span>
                <span class="px-2 py-0.5 rounded-md bg-white border border-[#d6e5db]">
                  Spread {{ planner.formatLength(sp.radiusMeters * 2) }}
                </span>
              </div>
              @if (sp.functions.length > 0) {
                <div class="flex flex-wrap gap-1.5">
                  @for (fn of sp.functions; track fn) {
                    <span
                      class="text-[11px] font-semibold px-2 py-0.5 rounded-full text-white"
                      [style.backgroundColor]="functionMeta[fn].color"
                    >
                      {{ functionMeta[fn].label }}
                    </span>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AppComponent {
  readonly planner = inject(GuildPlannerService);
  readonly climateMeta = CLIMATE_META;
  readonly climateZones: ClimateZone[] = ['central-eu', 'maritime', 'mediterranean'];
  readonly soilMeta = SOIL_META;
  readonly soilTypes: SoilType[] = ['loam', 'clay', 'sandy', 'acidic'];
  readonly layerMeta = LAYER_META;
  readonly functionMeta = FUNCTION_META;
  readonly presets = GUILD_PRESETS;
  readonly presetCategories: Array<'All' | PresetCategory> = [
    'All',
    'Orchard',
    'Small Space',
    'Shade & Edge',
    'Soil & Wildlife',
  ];

  readonly showLayerLegend = signal(false);
  readonly paletteCollapsed = signal(false);
  readonly showLibrary = signal(false);
  readonly showPlantingPlan = signal(false);
  readonly selectedCategory = signal<'All' | PresetCategory>('All');
  readonly selectedLayerFilter = signal<number | null>(null);
  readonly speciesSearch = signal<string>('');
  readonly shared = signal(false);
  readonly lightboxSpecies = signal<GuildSpecies | null>(null);

  readonly filteredSpecies = computed(() => {
    const all = this.planner.availableSpecies();
    const layer = this.selectedLayerFilter();
    const q = this.speciesSearch().trim().toLowerCase();
    return all.filter((s) => {
      if (layer !== null && s.layer !== layer) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q) ||
        s.layerLabel.toLowerCase().includes(q) ||
        s.shortNote.toLowerCase().includes(q)
      );
    });
  });

  readonly printLayoutData = computed(() => {
    const plants = this.planner.plants();
    if (plants.length === 0) return null;
    // Track plot shape and custom dimensions
    this.planner.plotShape();
    this.planner.customWidth();
    this.planner.customHeight();
    const w = this.planner.yardWidth;
    const h = this.planner.yardHeight;
    const pad = 0.7;

    const gridX: number[] = [];
    for (let x = 0; x <= w; x++) gridX.push(pad + x);
    const gridY: number[] = [];
    for (let y = 0; y <= h; y++) gridY.push(pad + y);

    const plantByUid = new Map(plants.map((p) => [p.uid, p]));
    const seenPairs = new Set<string>();
    const synergySegments: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    for (const link of this.planner.spatialLinks()) {
      if (link.kind !== 'synergy' || link.fromUid === link.toUid) continue;
      const key = [link.fromUid, link.toUid].sort().join(':');
      if (seenPairs.has(key)) continue;
      seenPairs.add(key);
      const a = plantByUid.get(link.fromUid);
      const b = plantByUid.get(link.toUid);
      if (!a || !b) continue;
      synergySegments.push({ x1: pad + a.x, y1: pad + a.y, x2: pad + b.x, y2: pad + b.y });
    }

    const points = plants
      .map((p) => {
        const spec = SPECIES_BY_ID[p.speciesId];
        if (!spec) return null;
        return {
          uid: p.uid,
          name: spec.name,
          x: pad + p.x,
          y: pad + p.y,
          r: spec.radiusMeters,
          color: spec.color,
          layer: spec.layer,
        };
      })
      .filter((pt): pt is NonNullable<typeof pt> => pt !== null)
      // Draw larger canopies first so smaller herbs/groundcovers remain legible on top
      .sort((a, b) => a.layer - b.layer);

    return {
      w,
      h,
      pad,
      vbW: w + pad * 2,
      vbH: h + pad * 2,
      gridX,
      gridY,
      synergySegments,
      points,
    };
  });

  onSearchInput(event: Event): void {
    this.speciesSearch.set((event.target as HTMLInputElement).value);
  }

  readonly filteredPresets = computed(() => {
    const cat = this.selectedCategory();
    return cat === 'All' ? this.presets : this.presets.filter((p) => p.category === cat);
  });

  toggleLayerFilter(layer: number): void {
    this.selectedLayerFilter.set(this.selectedLayerFilter() === layer ? null : layer);
  }

  selectPreset(preset: GuildPreset): void {
    this.planner.loadPreset(preset.id);
    this.showLibrary.set(false);
  }

  loadSaved(id: string): void {
    this.planner.loadSavedGuild(id);
    this.showLibrary.set(false);
  }

  saveGuildFromInput(input: HTMLInputElement): void {
    const name = input.value.trim();
    if (!name) return;
    this.planner.saveCurrentGuild(name);
    input.value = '';
  }

  applyCustomSize(wStr: string, hStr: string): void {
    const w = Number(wStr);
    const h = Number(hStr);
    if (!Number.isNaN(w) && !Number.isNaN(h)) {
      this.planner.setCustomDimensions(w, h);
    }
  }

  printPlan(): void {
    window.print();
  }

  uniquePresetSpecies(preset: GuildPreset): string[] {
    return Array.from(new Set(preset.plants.map((p) => p.speciesId)));
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      if (event.shiftKey) {
        this.planner.redo();
      } else {
        this.planner.undo();
      }
    }
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    this.lightboxSpecies.set(null);
    this.showLibrary.set(false);
    this.showPlantingPlan.set(false);
    this.planner.activeBrushSpeciesId.set(null);
  }

  onClimateChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value as ClimateZone;
    this.planner.climate.set(val);
  }

  onSoilChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value as SoilType;
    this.planner.soilType.set(val);
  }

  copyShareLink(): void {
    const url = this.planner.getShareUrl();
    navigator.clipboard?.writeText(url).catch(() => {});
    this.shared.set(true);
    setTimeout(() => this.shared.set(false), 2200);
  }
}
