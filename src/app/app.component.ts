import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from './services/guild-planner.service';
import { CLIMATE_META, ClimateZone } from './data/guild-species';
import { GuildCanvasComponent } from './components/guild-canvas/guild-canvas.component';
import { GuildAnalyticsComponent } from './components/guild-analytics/guild-analytics.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GuildCanvasComponent, GuildAnalyticsComponent],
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
          <!-- Left: Plant Species Palette -->
          <aside class="lg:col-span-3 studio-panel p-4 space-y-3">
            <div>
              <p class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold">
                Plant Palette
              </p>
              <p class="text-xs text-[#56695d] mt-0.5">
                Pick a species, then click the yard grid to place it.
              </p>
            </div>

            <div class="space-y-1.5 max-h-[620px] overflow-y-auto pr-1">
              @for (spec of planner.availableSpecies(); track spec.id) {
                @let active = planner.activeBrushSpeciesId() === spec.id;
                <button
                  type="button"
                  (click)="planner.activeBrushSpeciesId.set(spec.id)"
                  class="w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5"
                  [class]="
                    active
                      ? 'bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]'
                      : 'bg-white border-[#e4ebe6] hover:border-[#b9ccb9]'
                  "
                >
                  <span
                    class="w-3 h-3 rounded-full mt-1 shrink-0"
                    [style.backgroundColor]="spec.color"
                  ></span>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-display font-bold text-xs text-[#14261c] truncate">
                        {{ spec.name }}
                      </span>
                      <span class="font-mono text-[10px] text-[#56695d] shrink-0">
                        L{{ spec.layer }}
                      </span>
                    </div>
                    <p class="text-[11px] text-[#56695d] leading-snug mt-0.5">
                      {{ spec.shortNote }}
                    </p>
                  </div>
                </button>
              }
            </div>
          </aside>

          <!-- Center: 2D Spatial Yard Canvas -->
          <section class="lg:col-span-6">
            <app-guild-canvas />
          </section>

          <!-- Right: Live Ecological Analytics & Harvest Calendar -->
          <aside class="lg:col-span-3">
            <app-guild-analytics />
          </aside>
        </div>
      </main>

      <footer class="border-t border-[#dce4de] bg-white/70 py-5 mt-6">
        <div class="max-w-[1600px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#56695d]">
          <span>GuildCraft · Layouts auto-save locally in your browser.</span>
          <a href="https://spekachu.github.io/" class="font-mono text-[#1b6b43] hover:underline">
            Built by Spencer Johnson →
          </a>
        </div>
      </footer>
    </div>
  `,
})
export class AppComponent {
  readonly planner = inject(GuildPlannerService);
  readonly climateMeta = CLIMATE_META;
  readonly climateZones: ClimateZone[] = ['central-eu', 'maritime', 'mediterranean'];
  readonly copied = signal(false);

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
