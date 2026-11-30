import { Component, ElementRef, ViewChild, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from '../../services/guild-planner.service';
import { PlacedPlant, SPECIES_BY_ID } from '../../data/guild-species';

const SCALE = 80; // 80px per meter -> 10m x 8m = 800 x 640

@Component({
  selector: 'app-guild-canvas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="studio-panel overflow-hidden flex flex-col">
      <!-- Canvas Toolbar -->
      <div class="px-4 py-3 border-b border-[#e5ebe6] bg-[#f8faf8] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-3">
          <span class="font-mono text-[11px] font-semibold text-[#1b6b43]">
            10m × 8m Yard Plan
          </span>
          <span class="text-[#56695d] hidden sm:inline">
            Click grid to place selected plant · Drag any plant to reposition
          </span>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="planner.showShade.set(!planner.showShade())"
            class="px-2.5 py-1 rounded-lg font-medium border transition-colors"
            [class]="
              planner.showShade()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
          >
            North Shade
          </button>
          <button
            type="button"
            (click)="planner.showSynergies.set(!planner.showSynergies())"
            class="px-2.5 py-1 rounded-lg font-medium border transition-colors"
            [class]="
              planner.showSynergies()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
          >
            Synergy Lines
          </button>
        </div>
      </div>

      <!-- Interactive 2D SVG Architectural Canvas -->
      <div class="relative bg-[#eff4ee] select-none touch-none">
        <svg
          #svgEl
          viewBox="0 0 800 640"
          class="w-full h-auto block cursor-crosshair"
          (pointermove)="onPointerMove($event)"
          (pointerup)="onPointerUp()"
          (pointerleave)="onPointerUp()"
          (click)="onCanvasClick($event)"
        >
          <defs>
            <pattern id="yardGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#d9e3da" stroke-width="1" />
            </pattern>
            <linearGradient id="sunEdge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f7c852" stop-opacity="0" />
              <stop offset="100%" stop-color="#f7c852" stop-opacity="0.22" />
            </linearGradient>
          </defs>

          <!-- 1m Grid Background -->
          <rect x="0" y="0" width="800" height="640" fill="url(#yardGrid)" />
          <!-- Warm Southern Sun Band -->
          <rect x="0" y="570" width="800" height="70" fill="url(#sunEdge)" pointer-events="none" />

          <!-- Compass & Sun Direction Labels -->
          <text x="400" y="22" text-anchor="middle" fill="#637a6c" font-size="11" font-family="JetBrains Mono, monospace">
            NORTH · COOL SHADE SIDE
          </text>
          <text x="400" y="626" text-anchor="middle" fill="#9c6c12" font-size="11" font-weight="600" font-family="JetBrains Mono, monospace">
            ☀ SOUTH · PRIMARY SUNLIGHT DIRECTION
          </text>

          <!-- Layer 1: Cast Northward Shade Ellipses -->
          @if (planner.showShade()) {
            @for (p of sortedPlants(); track p.uid) {
              @let spec = speciesMap[p.speciesId];
              @if (spec?.castsShade) {
                <ellipse
                  [attr.cx]="p.x * scale"
                  [attr.cy]="(p.y - spec.radiusMeters * 0.65) * scale"
                  [attr.rx]="spec.radiusMeters * scale * 0.96"
                  [attr.ry]="spec.radiusMeters * scale * 0.85"
                  fill="#29485e"
                  opacity="0.13"
                  pointer-events="none"
                />
              }
            }
          }

          <!-- Layer 2: Live Synergy & Shade-Warning Lines -->
          @if (planner.showSynergies()) {
            @for (link of renderedLinks(); track $index) {
              <line
                [attr.x1]="link.x1"
                [attr.y1]="link.y1"
                [attr.x2]="link.x2"
                [attr.y2]="link.y2"
                [attr.stroke]="link.kind === 'synergy' ? '#1b8a54' : '#d64545'"
                [attr.stroke-width]="link.kind === 'warning' ? 2.5 : 1.8"
                stroke-dasharray="6 5"
                opacity="0.72"
                pointer-events="none"
              />
            }
          }

          <!-- Layer 3: Placed Plants (Sorted Canopy-First so Understory is clickable) -->
          @for (p of sortedPlants(); track p.uid) {
            @let spec = speciesMap[p.speciesId];
            @let isSelected = planner.selectedPlantUid() === p.uid;
            @let badgeR = spec && spec.layer <= 2 ? 26 : 19;
            @if (spec) {
              <g
                class="cursor-grab active:cursor-grabbing"
                (pointerdown)="onPlantPointerDown($event, p)"
                (click)="$event.stopPropagation(); planner.selectedPlantUid.set(p.uid)"
              >
                <defs>
                  <clipPath [attr.id]="'clip-' + p.uid">
                    <circle [attr.cx]="p.x * scale" [attr.cy]="p.y * scale" [attr.r]="badgeR - 2" />
                  </clipPath>
                </defs>

                <!-- Mature Canopy / Spread Footprint -->
                <circle
                  [attr.cx]="p.x * scale"
                  [attr.cy]="p.y * scale"
                  [attr.r]="spec.radiusMeters * scale"
                  [attr.fill]="spec.color"
                  [attr.fill-opacity]="spec.layer <= 2 ? 0.16 : 0.24"
                  [attr.stroke]="isSelected ? '#14261c' : spec.color"
                  [attr.stroke-width]="isSelected ? 2.8 : 1.6"
                  [attr.stroke-dasharray]="spec.layer === 5 ? '4 3' : 'none'"
                />

                <!-- Botanical Plate Medallion -->
                <circle
                  [attr.cx]="p.x * scale"
                  [attr.cy]="p.y * scale"
                  [attr.r]="badgeR"
                  fill="#f7f2e7"
                  [attr.stroke]="isSelected ? '#14261c' : spec.color"
                  [attr.stroke-width]="isSelected ? 3 : 2"
                />
                <image
                  [attr.href]="'assets/botanicals/' + spec.id + '.jpg'"
                  [attr.x]="p.x * scale - badgeR"
                  [attr.y]="p.y * scale - badgeR"
                  [attr.width]="badgeR * 2"
                  [attr.height]="badgeR * 2"
                  preserveAspectRatio="xMidYMid slice"
                  [attr.clip-path]="'url(#clip-' + p.uid + ')'"
                  pointer-events="none"
                />

                <!-- Plant Label -->
                <text
                  [attr.x]="p.x * scale"
                  [attr.y]="p.y * scale + badgeR + 14"
                  text-anchor="middle"
                  fill="#14261c"
                  font-size="11"
                  font-weight="600"
                  font-family="Plus Jakarta Sans, sans-serif"
                  pointer-events="none"
                >
                  {{ spec.name }}
                </text>
              </g>
            }
          }
        </svg>
      </div>
    </div>
  `,
})
export class GuildCanvasComponent {
  @ViewChild('svgEl', { static: true }) svgEl!: ElementRef<SVGSVGElement>;
  readonly planner = inject(GuildPlannerService);
  readonly speciesMap = SPECIES_BY_ID;
  readonly scale = SCALE;

  private draggingUid = signal<string | null>(null);
  private didDrag = false;

  // Render larger canopies underneath smaller understory plants so smaller plants stay clickable
  readonly sortedPlants = computed(() =>
    [...this.planner.plants()].sort((a, b) => {
      const ra = SPECIES_BY_ID[a.speciesId]?.radiusMeters ?? 0;
      const rb = SPECIES_BY_ID[b.speciesId]?.radiusMeters ?? 0;
      return rb - ra;
    })
  );

  readonly renderedLinks = computed(() => {
    const byUid = new Map(this.planner.plants().map((p) => [p.uid, p]));
    return this.planner
      .spatialLinks()
      .map((link) => {
        const from = byUid.get(link.fromUid);
        const to = byUid.get(link.toUid);
        if (!from || !to) return null;
        return {
          ...link,
          x1: from.x * SCALE,
          y1: from.y * SCALE,
          x2: to.x * SCALE,
          y2: to.y * SCALE,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  });

  onPlantPointerDown(event: PointerEvent, plant: PlacedPlant): void {
    event.stopPropagation();
    this.draggingUid.set(plant.uid);
    this.didDrag = false;
    this.planner.selectedPlantUid.set(plant.uid);
  }

  onPointerMove(event: PointerEvent): void {
    const uid = this.draggingUid();
    if (!uid) return;
    this.didDrag = true;
    const { x, y } = this.clientToMeters(event);
    this.planner.movePlant(uid, x, y);
  }

  onPointerUp(): void {
    this.draggingUid.set(null);
  }

  onCanvasClick(event: MouseEvent): void {
    if (this.didDrag) {
      this.didDrag = false;
      return;
    }
    const brush = this.planner.activeBrushSpeciesId();
    if (!brush) return;
    const { x, y } = this.clientToMeters(event);
    this.planner.placePlant(brush, x, y);
  }

  private clientToMeters(event: MouseEvent): { x: number; y: number } {
    const rect = this.svgEl.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * this.planner.yardWidth;
    const y = ((event.clientY - rect.top) / rect.height) * this.planner.yardHeight;
    return { x, y };
  }
}
