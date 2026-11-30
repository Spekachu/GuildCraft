import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from './services/guild-planner.service';
import { CLIMATE_META, ClimateZone, GuildSpecies, LAYER_META } from './data/guild-species';
import { GuildCanvasComponent } from './components/guild-canvas/guild-canvas.component';
import { GuildTurntable3dComponent } from './components/guild-turntable-3d/guild-turntable-3d.component';
import { GuildAnalyticsComponent } from './components/guild-analytics/guild-analytics.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GuildCanvasComponent, GuildTurntable3dComponent, GuildAnalyticsComponent],
  template: `
    <div class="min-h-screen flex flex-col">
      <!-- Sleek Studio Header (compact on mobile, single-row on desktop) -->
      <header class="bg-white/92 backdrop-blur-md border-b border-[#dce4de] sticky top-0 z-30">
        <div class="max-w-[1600px] mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <!-- Brand + 3D/2D Mode Switcher -->
          <div class="flex items-center gap-3">
            <div>
              <p class="hidden sm:block font-mono text-[9px] uppercase tracking-[0.2em] text-[#1b6b43] font-semibold leading-none">
                Permaculture Guild Planner
              </p>
              <h1 class="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#14261c] leading-tight">
                GuildCraft
              </h1>
            </div>

            <!-- 3D Turntable / 2D Blueprint Toggle -->
            <div class="inline-flex rounded-xl bg-[#eaf2ec] p-0.5 border border-[#c8dacd]">
              <button
                type="button"
                (click)="viewMode.set('3d')"
                class="px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                [class]="
                  viewMode() === '3d'
                    ? 'bg-[#1b6b43] text-white shadow-sm'
                    : 'text-[#1e3a2b] hover:bg-white/70'
                "
              >
                3D Turntable
              </button>
              <button
                type="button"
                (click)="viewMode.set('2d')"
                class="px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                [class]="
                  viewMode() === '2d'
                    ? 'bg-[#14261c] text-white shadow-sm'
                    : 'text-[#1e3a2b] hover:bg-white/70'
                "
              >
                2D Map
              </button>
            </div>
          </div>

          <!-- Right Controls: Climate, Presets, Export -->
          <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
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

            <div class="inline-flex rounded-xl bg-[#f1f5f2] p-0.5 border border-[#dce4de]">
              <button
                type="button"
                (click)="planner.loadPreset('apple_guild')"
                class="px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium text-[#1e3a2b] hover:bg-white transition-colors"
              >
                Apple
              </button>
              <button
                type="button"
                (click)="planner.loadPreset('woodland_edge')"
                class="px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium text-[#1e3a2b] hover:bg-white transition-colors"
              >
                Woodland
              </button>
              <button
                type="button"
                (click)="planner.loadPreset('blank')"
                class="px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium text-[#6b3434] hover:bg-white transition-colors"
              >
                Clear
              </button>
            </div>

            <button
              type="button"
              (click)="copyPlan()"
              class="hidden sm:inline-flex px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#14261c] text-white hover:bg-[#1f3b2b] transition-colors"
            >
              {{ copied() ? '✓ Copied' : 'Export JSON' }}
            </button>
          </div>
        </div>
      </header>

      <!-- Responsive Studio Workspace (Stage-First on Mobile, 3-Column on Desktop) -->
      <main class="flex-1 max-w-[1600px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          <!-- Center Stage (renders FIRST on mobile so 3D Turntable is immediately visible!) -->
          <section class="order-1 lg:order-2 lg:col-span-6 space-y-3">
            @if (viewMode() === '3d') {
              <app-guild-turntable-3d (zoomPlate)="lightboxSpecies.set($event)" />
            } @else {
              <app-guild-canvas />
            }

            <!-- Mobile-Only Horizontal Swipeable Plant Tray right below the Stage -->
            <div class="lg:hidden studio-panel p-3 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold">
                    Tap a Plant to Place
                  </span>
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
                </div>
                @if (planner.activeBrushSpeciesId()) {
                  <button
                    type="button"
                    (click)="planner.activeBrushSpeciesId.set(null)"
                    class="px-2 py-0.5 rounded-md bg-[#14261c] text-white text-[11px] font-semibold"
                  >
                    Done
                  </button>
                } @else if (selectedLayerFilter() !== null) {
                  <button
                    type="button"
                    (click)="selectedLayerFilter.set(null)"
                    class="text-[11px] font-semibold text-[#1b6b43]"
                  >
                    Show All
                  </button>
                } @else {
                  <span class="text-[11px] text-[#56695d]">Swipe →</span>
                }
              </div>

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
            </div>
          </section>

          <!-- Desktop Left Sidebar: Full Plant Species Palette -->
          <aside class="hidden lg:block lg:order-1 lg:col-span-3 studio-panel p-4 space-y-3">
            <div class="flex items-start justify-between gap-2">
              <div>
                <p class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold">
                  Tools &amp; Plant Palette
                </p>
                <p class="text-xs text-[#56695d] mt-0.5">
                  Pick a plant to place once (hold Shift for multiples), then drag or orbit freely.
                </p>
              </div>
              <button
                type="button"
                (click)="showLayerLegend.set(!showLayerLegend())"
                class="shrink-0 px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors"
                [class]="
                  showLayerLegend()
                    ? 'bg-[#1b6b43] text-white border-[#1b6b43]'
                    : 'bg-[#f4f7f5] text-[#284533] border-[#d3e0d7] hover:bg-white'
                "
                title="Explain the 7 Food Forest Layers (L1–L7)"
              >
                ? 7 Layers
              </button>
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

            <button
              type="button"
              (click)="planner.activeBrushSpeciesId.set(null)"
              class="w-full py-2 px-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between"
              [class]="
                planner.activeBrushSpeciesId() === null
                  ? 'bg-[#14261c] text-white border-[#14261c]'
                  : 'bg-[#f4f7f5] text-[#14261c] border-[#dce4de] hover:bg-white'
              "
            >
              <span>↖ {{ viewMode() === '3d' ? 'Orbit / Move Plants' : 'Select / Move Plants' }}</span>
              <span class="font-mono text-[10px] opacity-80">Esc</span>
            </button>

            <div class="space-y-2 max-h-[590px] overflow-y-auto pr-1">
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
          </aside>

          <!-- Right: Live Ecological Analytics & Harvest Calendar -->
          <aside class="order-2 lg:order-3 lg:col-span-3">
            <app-guild-analytics (zoomPlate)="lightboxSpecies.set($event)" />
          </aside>
        </div>
      </main>

      <footer class="border-t border-[#dce4de] bg-white/70 py-4 mt-4">
        <div class="max-w-[1600px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#56695d]">
          <span>
            GuildCraft · Auto-saved locally. Vintage botanical plates: Public Domain via Wikimedia Commons.
          </span>
          <a href="https://spekachu.github.io/" class="font-mono text-[#1b6b43] hover:underline">
            Built by Spencer Johnson →
          </a>
        </div>
      </footer>

      <!-- Root-Level Botanical Plate Lightbox -->
      @if (lightboxSpecies(); as sp) {
        <div
          class="fixed inset-0 z-[100] bg-[#14261c]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          (click)="lightboxSpecies.set(null)"
        >
          <div
            class="studio-panel max-w-2xl w-full p-5 sm:p-6 flex flex-col items-center gap-4 max-h-[92vh]"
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
            <div class="overflow-y-auto w-full flex justify-center bg-[#f5efe2] rounded-xl p-4 border border-[#e4dac5]">
              <img
                [src]="'assets/botanicals/' + sp.id + '.jpg'"
                [alt]="'Botanical plate of ' + sp.name"
                class="max-h-[72vh] w-auto object-contain mix-blend-multiply"
              />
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
  readonly layerMeta = LAYER_META;
  readonly viewMode = signal<'2d' | '3d'>('3d');
  readonly showLayerLegend = signal(false);
  readonly selectedLayerFilter = signal<number | null>(null);
  readonly copied = signal(false);
  readonly lightboxSpecies = signal<GuildSpecies | null>(null);

  readonly filteredSpecies = computed(() => {
    const all = this.planner.availableSpecies();
    const layer = this.selectedLayerFilter();
    return layer === null ? all : all.filter((s) => s.layer === layer);
  });

  toggleLayerFilter(layer: number): void {
    this.selectedLayerFilter.set(this.selectedLayerFilter() === layer ? null : layer);
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    this.lightboxSpecies.set(null);
    this.planner.activeBrushSpeciesId.set(null);
  }

  onClimateChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value as ClimateZone;
    this.planner.climate.set(val);
  }

  copyPlan(): void {
    const json = this.planner.exportPlanJson();
    navigator.clipboard?.writeText(json).catch(() => {});
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2200);
  }
}
