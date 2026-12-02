import { Component, computed, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from '../../services/guild-planner.service';
import {
  EcoFunction,
  FUNCTION_META,
  GuildSpecies,
  MONTH_LABELS,
  SPECIES_BY_ID,
} from '../../data/guild-species';

@Component({
  selector: 'app-guild-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-4">
      <!-- Selected Plant Quick Inspector -->
      @if (planner.selectedPlant(); as sel) {
        @let spec = speciesMap[sel.speciesId];
        @if (spec) {
          <div class="studio-panel overflow-hidden border-l-4" [style.borderLeftColor]="spec.color">
            <button
              type="button"
              (click)="zoomPlate.emit(spec)"
              class="group relative w-full bg-[#f5efe2] border-b border-[#e4dac5] p-3 flex items-center justify-center cursor-zoom-in"
              [title]="'Click to enlarge botanical plate of ' + spec.name"
            >
              <img
                [src]="'assets/botanicals/' + spec.id + '.jpg'"
                [alt]="'Botanical illustration of ' + spec.name"
                class="max-h-40 w-auto object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-200"
              />
              <span class="absolute bottom-2 right-2.5 font-mono text-[10px] px-2 py-0.5 rounded bg-white/90 text-[#3c4f42] border border-[#dce4de]">
                Zoom
              </span>
            </button>
            <div class="p-4 flex items-start justify-between gap-3">
              <div>
                <div class="font-mono text-[10px] uppercase tracking-wider text-[#56695d]">
                  Selected · L{{ spec.layer }} {{ spec.layerLabel }}
                </div>
                <h3 class="font-display font-bold text-base text-[#14261c]">{{ spec.name }}</h3>
                <p class="text-xs text-[#4b5f53] mt-0.5">{{ spec.shortNote }}</p>
                <div class="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  <span class="px-2 py-0.5 rounded bg-[#f0f5f1] text-[#284533] border border-[#dce6de]">
                    Mature width: {{ planner.formatLength(spec.radiusMeters * 2) }}
                  </span>
                  <span class="px-2 py-0.5 rounded bg-[#fdf6e7] text-[#7c5312] border border-[#ecd9b0] capitalize">
                    Prefers: {{ spec.sunNeed }} sun
                  </span>
                </div>
              </div>
              <button
                type="button"
                (click)="planner.removePlant(sel.uid)"
                class="shrink-0 px-2.5 py-1 rounded-lg bg-[#fceaea] text-[#9b2626] hover:bg-[#f7d8d8] text-xs font-semibold transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        }
      }

      <!-- Guild Balance Score & Ecological Functions -->
      <div class="studio-panel p-4 space-y-3.5">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold">
              Guild Resilience
            </p>
            <h2 class="font-display text-base font-bold text-[#14261c]">Ecological Balance</h2>
          </div>
          <div class="text-right">
            <span class="font-mono text-2xl font-bold text-[#1b6b43]">{{ planner.guildScore() }}</span>
            <span class="font-mono text-xs text-[#56695d]">/100</span>
          </div>
        </div>

        <div class="w-full h-2 rounded-full bg-[#e6ede7] overflow-hidden">
          <div
            class="h-full bg-[#1b6b43] transition-all duration-300"
            [style.width.%]="planner.guildScore()"
          ></div>
        </div>

        <!-- 6 Core Permaculture Functions -->
        <div>
          <p class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] mb-2">
            Guild Functions Covered ({{ planner.coveredFunctions().size }}/6)
          </p>
          <div class="grid grid-cols-2 gap-1.5">
            @for (fn of allFunctions; track fn) {
              @let active = planner.coveredFunctions().has(fn);
              <div
                class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs border"
                [class]="
                  active
                    ? 'bg-[#eaf5ee] border-[#b7dec5] text-[#14472c] font-medium'
                    : 'bg-[#f8faf8] border-[#e4ebe6] text-[#7a8c81]'
                "
              >
                <span
                  class="w-2 h-2 rounded-full shrink-0"
                  [style.backgroundColor]="active ? fnMeta[fn].color : '#cbd6ce'"
                ></span>
                <span class="truncate">{{ fnMeta[fn].label }}</span>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Interactive 12-Month Harvest Calendar -->
      <div class="studio-panel p-4">
        <div class="flex items-center justify-between mb-2.5">
          <h2 class="font-display text-sm font-bold text-[#14261c]">12-Month Harvest</h2>
          @if (planner.activeMonth()) {
            <button
              type="button"
              (click)="planner.activeMonth.set(null)"
              class="font-mono text-[10px] text-[#b37412] hover:underline font-semibold"
            >
              Show All Year ×
            </button>
          } @else {
            <span class="font-mono text-[10px] text-[#56695d]">Click month to filter</span>
          }
        </div>

        <div class="grid grid-cols-12 gap-1 items-end h-24 pt-2">
          @for (count of planner.monthlyHarvest(); track $index) {
            @let monthNum = $index + 1;
            @let isActive = planner.activeMonth() === monthNum;
            <button
              type="button"
              (click)="toggleMonth(monthNum)"
              class="group flex flex-col items-center gap-1 h-full justify-end rounded-md focus:outline-none"
              [title]="count + ' harvestable species — click to highlight in 3D'"
            >
              <div
                class="w-full rounded-t-md transition-all duration-200"
                [style.height.%]="barHeight(count)"
                [class]="
                  isActive
                    ? 'bg-[#c98b1c] ring-2 ring-[#c98b1c]/30'
                    : count > 0
                    ? 'bg-[#1b6b43] group-hover:bg-[#238855]'
                    : 'bg-[#e6ede7] group-hover:bg-[#d5dfd7]'
                "
              ></div>
              <span
                class="font-mono text-[10px] transition-colors"
                [class]="isActive ? 'text-[#9e660c] font-bold' : 'text-[#56695d]'"
              >
                {{ monthLabels[$index] }}
              </span>
            </button>
          }
        </div>
      </div>

      <!-- Live Synergies & Shade Warnings (click any item to focus its plant) -->
      <div class="studio-panel p-4 space-y-2.5">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-sm font-bold text-[#14261c]">
            Spatial Feedback
            <span class="font-mono text-xs font-normal text-[#56695d] ml-1">
              ({{ planner.spatialLinks().length }})
            </span>
          </h2>
          @if (warnings().length > 0) {
            <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#fceaea] text-[#8a2323] font-semibold">
              {{ warnings().length }} note{{ warnings().length === 1 ? '' : 's' }}
            </span>
          }
        </div>

        @if (warnings().length > 0) {
          <div class="space-y-1.5">
            @for (w of warnings(); track w.label) {
              <button
                type="button"
                (click)="focusPlant(w.fromUid)"
                class="w-full text-left rounded-lg bg-[#fceaea] hover:bg-[#f9dede] border border-[#efc4c4] px-3 py-1.5 text-xs text-[#8a2323] transition-colors"
                title="Click to select this plant on the 3D bed"
              >
                ⚠ {{ w.label }}
              </button>
            }
          </div>
        }

        @if (synergies().length === 0) {
          <p class="text-xs text-[#6a7d71] italic">
            Place nitrogen fixers, comfrey, or aromatic herbs near crops &amp; trees to activate guild synergies.
          </p>
        } @else {
          <ul class="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            @for (s of synergies(); track $index) {
              <li>
                <button
                  type="button"
                  (click)="focusPlant(s.fromUid)"
                  class="w-full text-left rounded-lg bg-[#eef6f0] hover:bg-[#e1f1e6] border border-[#d2e8d8] px-3 py-1.5 text-xs text-[#1a4d30] transition-colors"
                  title="Click to select this plant on the 3D bed"
                >
                  ✓ {{ s.label }}
                </button>
              </li>
            }
          </ul>
        }
      </div>
    </div>
  `,
})
export class GuildAnalyticsComponent {
  readonly planner = inject(GuildPlannerService);
  readonly zoomPlate = output<GuildSpecies>();
  readonly speciesMap = SPECIES_BY_ID;
  readonly fnMeta = FUNCTION_META;
  readonly monthLabels = MONTH_LABELS;
  readonly allFunctions: EcoFunction[] = [
    'canopy',
    'nitrogen-fixer',
    'accumulator',
    'pollinator',
    'mulch',
    'pest-confuser',
  ];

  readonly synergies = computed(() =>
    this.planner.spatialLinks().filter((l) => l.kind === 'synergy')
  );

  readonly warnings = computed(() =>
    this.planner.spatialLinks().filter((l) => l.kind === 'warning')
  );

  toggleMonth(monthNum: number): void {
    this.planner.activeMonth.set(this.planner.activeMonth() === monthNum ? null : monthNum);
  }

  focusPlant(uid: string): void {
    this.planner.selectedPlantUid.set(uid);
  }

  barHeight(count: number): number {
    if (count === 0) return 8;
    const max = Math.max(4, ...this.planner.monthlyHarvest());
    return Math.max(18, Math.round((count / max) * 100));
  }
}
