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
                    Mature width: {{ (spec.radiusMeters * 2).toFixed(1) }}m (circle on map)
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
      <div class="studio-panel p-5 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold">
              Guild Resilience
            </p>
            <h2 class="font-display text-lg font-bold text-[#14261c]">Ecological Balance</h2>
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

      <!-- 12-Month Harvest Calendar -->
      <div class="studio-panel p-5">
        <div class="flex items-center justify-between mb-3">
          <h2 class="font-display text-sm font-bold text-[#14261c]">12-Month Harvest Calendar</h2>
          <span class="font-mono text-[10px] text-[#56695d]">Active crops / mo</span>
        </div>

        <div class="grid grid-cols-12 gap-1.5 items-end h-24 pt-2">
          @for (count of planner.monthlyHarvest(); track $index) {
            <div class="flex flex-col items-center gap-1 h-full justify-end">
              <div
                class="w-full rounded-t-md transition-all duration-200"
                [style.height.%]="barHeight(count)"
                [class]="count > 0 ? 'bg-[#1b6b43]' : 'bg-[#e6ede7]'"
                [title]="count + ' harvestable species'"
              ></div>
              <span class="font-mono text-[10px] text-[#56695d]">{{ monthLabels[$index] }}</span>
            </div>
          }
        </div>
      </div>

      <!-- Live Synergies & Shade Warnings -->
      <div class="studio-panel p-5 space-y-3">
        <h2 class="font-display text-sm font-bold text-[#14261c]">
          Spatial Feedback
          <span class="font-mono text-xs font-normal text-[#56695d] ml-1">
            ({{ planner.spatialLinks().length }})
          </span>
        </h2>

        @if (warnings().length > 0) {
          <div class="space-y-1.5">
            @for (w of warnings(); track w.label) {
              <div class="rounded-lg bg-[#fceaea] border border-[#efc4c4] px-3 py-2 text-xs text-[#8a2323]">
                ⚠ {{ w.label }}
              </div>
            }
          </div>
        }

        @if (synergies().length === 0) {
          <p class="text-xs text-[#6a7d71] italic">
            Place nitrogen fixers, comfrey, or aromatic herbs near canopy trees to activate guild synergies.
          </p>
        } @else {
          <ul class="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            @for (s of synergies(); track $index) {
              <li class="rounded-lg bg-[#eef6f0] border border-[#d2e8d8] px-3 py-1.5 text-xs text-[#1a4d30]">
                ✓ {{ s.label }}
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

  barHeight(count: number): number {
    if (count === 0) return 8;
    const max = Math.max(4, ...this.planner.monthlyHarvest());
    return Math.max(18, Math.round((count / max) * 100));
  }
}
