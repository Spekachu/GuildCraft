import { Component, computed, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from '../../services/guild-planner.service';
import { SOIL_META, SPECIES_BY_ID } from '../../data/guild-species';

@Component({
  selector: 'app-planting-plan-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="fixed inset-0 z-[96] bg-[#14261c]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:static print:inset-auto print:block print:bg-white print:backdrop-blur-none print:p-0"
      (click)="close.emit()"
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
              (click)="close.emit()"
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
                  <div class="p-3 bg-white flex items-start gap-3 print:break-inside-avoid">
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
                    class="px-3 py-1.5 rounded-lg border print:break-inside-avoid"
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
  `,
})
export class PlantingPlanModalComponent {
  readonly planner = inject(GuildPlannerService);
  readonly soilMeta = SOIL_META;
  readonly close = output<void>();

  readonly printLayoutData = computed(() => {
    const plants = this.planner.plants();
    if (plants.length === 0) return null;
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

  applyCustomSize(wRaw: string, hRaw: string): void {
    const w = Number(wRaw);
    const h = Number(hRaw);
    if (!Number.isFinite(w) || !Number.isFinite(h)) return;
    this.planner.setCustomDimensions(w, h);
  }

  printPlan(): void {
    window.print();
  }
}
