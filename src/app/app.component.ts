import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from './services/guild-planner.service';
import { CLIMATE_META, ClimateZone, GuildSpecies } from './data/guild-species';
import { GuildCanvasComponent } from './components/guild-canvas/guild-canvas.component';
import { GuildTurntable3dComponent } from './components/guild-turntable-3d/guild-turntable-3d.component';
import { GuildAnalyticsComponent } from './components/guild-analytics/guild-analytics.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GuildCanvasComponent, GuildTurntable3dComponent, GuildAnalyticsComponent],
  template: `
    <div class="min-h-screen flex flex-col">
      <!-- Top Studio Header -->
      <header class="bg-white/90 backdrop-blur-md border-b border-[#dce4de] sticky top-0 z-30">
        <div class="max-w-[1600px] mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1b6b43] font-semibold">
              Permaculture Yard &amp; Food Forest Planner
            </p>
            <h1 class="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#14261c] leading-none mt-0.5">
              GuildCraft
            </h1>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <!-- 2D Blueprint / 3D Turntable Mode Switcher -->
            <div class="inline-flex rounded-xl bg-[#eaf2ec] p-0.5 border border-[#c8dacd]">
              <button
                type="button"
                (click)="viewMode.set('2d')"
                class="px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                [class]="
                  viewMode() === '2d'
                    ? 'bg-[#14261c] text-white shadow-sm'
                    : 'text-[#1e3a2b] hover:bg-white/70'
                "
              >
                2D Blueprint
              </button>
              <button
                type="button"
                (click)="viewMode.set('3d')"
                class="px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                [class]="
                  viewMode() === '3d'
                    ? 'bg-[#1b6b43] text-white shadow-sm'
                    : 'text-[#1e3a2b] hover:bg-white/70'
                "
              >
                3D Turntable
              </button>
            </div>

            <!-- Climate Zone Picker -->
            <select
              aria-label="Climate zone"
              [value]="planner.climate()"
              (change)="onClimateChange($event)"
              class="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#f4f7f5] border border-[#d6e0d9] text-[#14261c] focus:outline-none focus:border-[#1b6b43]"
            >
              @for (z of climateZones; track z) {
                <option [value]="z">{{ climateMeta[z].label }} ({{ climateMeta[z].zone }})</option>
              }
            </select>

            <!-- Starter Presets -->
            <div class="inline-flex rounded-xl bg-[#f1f5f2] p-0.5 border border-[#dce4de]">
              <button
                type="button"
                (click)="planner.loadPreset('apple_guild')"
                class="px-2.5 py-1 rounded-lg text-xs font-medium text-[#1e3a2b] hover:bg-white transition-colors"
              >
                Apple Guild
              </button>
              <button
                type="button"
                (click)="planner.loadPreset('woodland_edge')"
                class="px-2.5 py-1 rounded-lg text-xs font-medium text-[#1e3a2b] hover:bg-white transition-colors"
              >
                Woodland Edge
              </button>
              <button
                type="button"
                (click)="planner.loadPreset('blank')"
                class="px-2.5 py-1 rounded-lg text-xs font-medium text-[#6b3434] hover:bg-white transition-colors"
              >
                Clear
              </button>
            </div>

            <button
              type="button"
              (click)="copyPlan()"
              class="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#14261c] text-white hover:bg-[#1f3b2b] transition-colors"
            >
              {{ copied() ? '✓ Plan Copied' : 'Export JSON' }}
            </button>
          </div>
        </div>
      </header>

      <!-- 3-Column Studio Workspace -->
      <main class="flex-1 max-w-[1600px] w-full mx-auto px-5 sm:px-8 py-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left: Plant Species Palette with Vintage Botanical Plates -->
          <aside class="lg:col-span-3 studio-panel p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div>
                <p class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold">
                  Tools &amp; Plant Palette
                </p>
                <p class="text-xs text-[#56695d] mt-0.5">
                  Click a plant to start placing, or switch back to Select / Move.
                </p>
              </div>
            </div>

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
              <span>↖ {{ viewMode() === '3d' ? 'Orbit / Inspect Plants' : 'Select / Move Plants' }}</span>
              <span class="font-mono text-[10px] opacity-80">Esc</span>
            </button>

            <div class="space-y-2 max-h-[590px] overflow-y-auto pr-1">
              @for (spec of planner.availableSpecies(); track spec.id) {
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
                      <span class="font-mono text-[10px] text-[#56695d] shrink-0">
                        L{{ spec.layer }}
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

          <!-- Center: 2D Spatial Yard Canvas or 3D Watercolor Turntable -->
          <section class="lg:col-span-6">
            @if (viewMode() === '3d') {
              <app-guild-turntable-3d />
            } @else {
              <app-guild-canvas />
            }
          </section>

          <!-- Right: Live Ecological Analytics & Harvest Calendar -->
          <aside class="lg:col-span-3">
            <app-guild-analytics (zoomPlate)="lightboxSpecies.set($event)" />
          </aside>
        </div>
      </main>

      <footer class="border-t border-[#dce4de] bg-white/70 py-5 mt-6">
        <div class="max-w-[1600px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#56695d]">
          <span>
            GuildCraft · Layouts auto-save locally. Vintage botanical plates: Public Domain via Wikimedia Commons (Thomé, Sturm, Köhler).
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
  readonly viewMode = signal<'2d' | '3d'>('3d');
  readonly copied = signal(false);
  readonly lightboxSpecies = signal<GuildSpecies | null>(null);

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
