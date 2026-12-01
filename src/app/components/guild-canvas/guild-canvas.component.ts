import { Component, ElementRef, ViewChild, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuildPlannerService } from '../../services/guild-planner.service';
import { GROUND_META, PlacedPlant, SPECIES_BY_ID } from '../../data/guild-species';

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
            {{ planner.yardWidth }}m × {{ planner.yardHeight }}m Yard Plan
          </span>
          <span class="text-[#56695d] hidden sm:inline">
            Hover to check placement · Click to plant · Drag to move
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
          <button
            type="button"
            (click)="planner.showLabels.set(!planner.showLabels())"
            class="px-2.5 py-1 rounded-lg font-medium border transition-colors"
            [class]="
              planner.showLabels()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
          >
            Labels
          </button>
        </div>
      </div>

      <!-- Live Mode & Feedback Strip -->
      <div
        class="px-4 py-2 border-b text-xs font-medium flex flex-wrap items-center justify-between gap-2 transition-colors"
        [class]="
          activeFeedback()?.status === 'great'
            ? 'bg-[#e6f6ec] border-[#b7e2c7] text-[#14532d]'
            : activeFeedback()?.status === 'warning'
            ? 'bg-[#fdecec] border-[#f3c2c2] text-[#8a2323]'
            : planner.activeBrushSpeciesId()
            ? 'bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]'
            : 'bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]'
        "
      >
        <div class="flex items-center gap-2">
          <span
            class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold"
            [class]="
              planner.activeBrushSpeciesId()
                ? 'bg-[#1b6b43] text-white'
                : 'bg-[#dfe7e1] text-[#263d30]'
            "
          >
            {{ planner.activeBrushSpeciesId() ? 'Placing: ' + speciesMap[planner.activeBrushSpeciesId()!].name : 'Select / Move' }}
          </span>
          <span>
            @if (activeFeedback(); as fb) {
              {{ fb.headline }}
            } @else if (planner.activeBrushSpeciesId()) {
              Move over the yard to preview placement, then click to plant.
            } @else {
              Click any plant to inspect, drag to move, or pick a species on the left to plant.
            }
          </span>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          @if (planner.activeBrushSpeciesId()) {
            <button
              type="button"
              (click)="planner.activeBrushSpeciesId.set(null)"
              class="px-2 py-0.5 rounded-md bg-white/90 border border-[#c4d3c9] text-[#14261c] hover:bg-white font-semibold text-[11px]"
            >
              Done Placing (Esc)
            </button>
          }
          <span class="font-mono text-[10px] opacity-75">
            1 sq = 1m × 1m
          </span>
        </div>
      </div>

      <!-- Interactive 2D SVG Architectural Canvas -->
      <div class="relative bg-[#eff4ee] select-none touch-none">
        <svg
          #svgEl
          [attr.viewBox]="'0 0 ' + planner.yardWidth * scale + ' ' + planner.yardHeight * scale"
          class="w-full h-auto block"
          [class.cursor-crosshair]="!!planner.activeBrushSpeciesId()"
          [class.cursor-default]="!planner.activeBrushSpeciesId()"
          (pointermove)="onPointerMove($event)"
          (pointerup)="onPointerUp()"
          (pointerleave)="onPointerLeave()"
          (click)="onCanvasClick($event)"
        >
          <defs>
            <pattern id="yardGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(40,68,50,0.12)" stroke-width="1" />
            </pattern>
            <pattern id="pat_woodchips" width="28" height="28" patternUnits="userSpaceOnUse">
              <rect x="2" y="3" width="6.5" height="2.4" rx="1" fill="#9c774c" opacity="0.26" transform="rotate(18 5 4)" />
              <rect x="14" y="6" width="6" height="2.2" rx="1" fill="#7d5c3b" opacity="0.22" transform="rotate(-24 17 7)" />
              <rect x="7" y="15" width="7" height="2.4" rx="1" fill="#b89364" opacity="0.26" transform="rotate(32 10 16)" />
              <rect x="19" y="19" width="5.5" height="2.2" rx="1" fill="#8b6944" opacity="0.24" transform="rotate(-12 22 20)" />
              <rect x="2" y="22" width="5.5" height="2" rx="1" fill="#a88459" opacity="0.22" transform="rotate(42 5 23)" />
            </pattern>
            <pattern id="pat_meadow" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M 4 10 Q 5.5 6 7 10 M 5.5 10 Q 6 5 8 8" stroke="#5d8c4d" stroke-width="0.9" fill="none" opacity="0.28" />
              <path d="M 16 20 Q 17.5 16 19 20 M 17.5 20 Q 18 15 20 18" stroke="#6c9a57" stroke-width="0.9" fill="none" opacity="0.26" />
              <path d="M 18 8 Q 19 5 20 8" stroke="#527d42" stroke-width="0.8" fill="none" opacity="0.24" />
              <circle cx="13" cy="8" r="1.1" fill="#ffffff" opacity="0.6" />
            </pattern>
            <pattern id="pat_humus" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="5" r="1.1" fill="#5c4330" opacity="0.28" />
              <circle cx="14" cy="4" r="1.2" fill="#4f3929" opacity="0.24" />
              <circle cx="20" cy="14" r="1.0" fill="#6b513a" opacity="0.26" />
              <circle cx="9" cy="18" r="1.2" fill="#5c4330" opacity="0.22" />
              <ellipse cx="16" cy="19" rx="3" ry="1.3" fill="#8c6239" opacity="0.22" transform="rotate(-20 16 19)" />
            </pattern>
            <pattern id="pat_gravel" width="24" height="24" patternUnits="userSpaceOnUse">
              <ellipse cx="5" cy="5" rx="2.1" ry="1.5" fill="#b39b78" opacity="0.30" />
              <ellipse cx="15" cy="8" rx="1.8" ry="1.3" fill="#9c8666" opacity="0.26" />
              <ellipse cx="8" cy="16" rx="2.0" ry="1.4" fill="#c7b08e" opacity="0.32" />
              <ellipse cx="19" cy="19" rx="1.7" ry="1.2" fill="#a88f6e" opacity="0.28" />
              <ellipse cx="3" cy="21" rx="1.5" ry="1.1" fill="#b89f7d" opacity="0.24" />
            </pattern>
            <linearGradient id="sunEdge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f7c852" stop-opacity="0" />
              <stop offset="100%" stop-color="#f7c852" stop-opacity="0.22" />
            </linearGradient>
          </defs>

          <!-- Ground Surface Base + Pattern + 1m Grid -->
          <rect x="0" y="0" [attr.width]="planner.yardWidth * scale" [attr.height]="planner.yardHeight * scale" [attr.fill]="groundMeta[planner.groundStyle()].bgHex" />
          <rect x="0" y="0" [attr.width]="planner.yardWidth * scale" [attr.height]="planner.yardHeight * scale" [attr.fill]="'url(#pat_' + planner.groundStyle() + ')'" />
          <rect x="0" y="0" [attr.width]="planner.yardWidth * scale" [attr.height]="planner.yardHeight * scale" fill="url(#yardGrid)" />
          <!-- Warm Southern Sun Band -->
          <rect x="0" [attr.y]="planner.yardHeight * scale - 70" [attr.width]="planner.yardWidth * scale" height="70" fill="url(#sunEdge)" pointer-events="none" />

          <!-- Compass & Sun Direction Labels -->
          <text [attr.x]="(planner.yardWidth * scale) / 2" y="22" text-anchor="middle" fill="#637a6c" font-size="11" font-family="JetBrains Mono, monospace">
            NORTH · COOL SHADE SIDE
          </text>
          <text [attr.x]="(planner.yardWidth * scale) / 2" [attr.y]="planner.yardHeight * scale - 14" text-anchor="middle" fill="#9c6c12" font-size="11" font-weight="600" font-family="JetBrains Mono, monospace">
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
                  opacity="0.14"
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
                [attr.stroke-width]="link.kind === 'warning' ? 2.6 : 1.8"
                stroke-dasharray="6 5"
                opacity="0.72"
                pointer-events="none"
              />
            }
          }

          <!-- Layer 3: Placed Plants (True Ecological Height Order: Root/Groundcover -> Shrub -> Canopy) -->
          @for (p of sortedPlants(); track p.uid) {
            @let spec = speciesMap[p.speciesId];
            @let isSelected = planner.selectedPlantUid() === p.uid;
            @let isHovered = hoveredPlantUid() === p.uid;
            @let hasWarning = warningUids().has(p.uid);
            @let rPx = (spec ? spec.radiusMeters : 0.7) * scale;
            @if (spec) {
              <g
                [attr.pointer-events]="planner.activeBrushSpeciesId() ? 'none' : 'auto'"
                [class.cursor-grab]="!planner.activeBrushSpeciesId()"
                [class.active:cursor-grabbing]="!planner.activeBrushSpeciesId()"
                (pointerenter)="onPlantPointerEnter(p.uid)"
                (pointerleave)="onPlantPointerLeave(p.uid)"
                (pointerdown)="onPlantPointerDown($event, p)"
                (click)="onPlantClick($event, p.uid)"
              >
                <!-- Selection / Warning / Hover Footprint Guide Ring -->
                @if (isSelected || isHovered || hasWarning) {
                  <circle
                    [attr.cx]="p.x * scale"
                    [attr.cy]="p.y * scale"
                    [attr.r]="rPx"
                    [attr.fill]="hasWarning ? '#dc2626' : spec.color"
                    [attr.fill-opacity]="hasWarning ? 0.14 : 0.08"
                    [attr.stroke]="hasWarning ? '#dc2626' : isSelected ? '#14261c' : spec.color"
                    [attr.stroke-width]="isSelected || hasWarning ? 2.4 : 1.5"
                    stroke-dasharray="5 4"
                  />
                }

                <!-- Top-Down Watercolor Botanical Illustration -->
                <image
                  [attr.href]="'assets/topdown/' + spec.id + '.png'"
                  [attr.x]="p.x * scale - rPx * 1.06"
                  [attr.y]="p.y * scale - rPx * 1.06"
                  [attr.width]="rPx * 2.12"
                  [attr.height]="rPx * 2.12"
                  preserveAspectRatio="xMidYMid meet"
                  [attr.opacity]="spec.layer <= 2 ? 0.84 : 0.96"
                  style="filter: drop-shadow(0 3px 4px rgba(20, 38, 28, 0.14));"
                />
              </g>
            }
          }

          <!-- Layer 4: Dedicated Always-On-Top Plant Labels & Warning Badges (Interactive for tucked understory!) -->
          <g>
            @for (p of sortedPlants(); track p.uid) {
              @let spec = speciesMap[p.speciesId];
              @let isSelected = planner.selectedPlantUid() === p.uid;
              @let isHovered = hoveredPlantUid() === p.uid;
              @let hasWarning = warningUids().has(p.uid);
              @let rPx = (spec ? spec.radiusMeters : 0.7) * scale;
              @if (spec) {
                <g
                  [attr.pointer-events]="planner.activeBrushSpeciesId() ? 'none' : 'auto'"
                  [class.cursor-grab]="!planner.activeBrushSpeciesId()"
                  [class.active:cursor-grabbing]="!planner.activeBrushSpeciesId()"
                  (pointerenter)="onPlantPointerEnter(p.uid)"
                  (pointerleave)="onPlantPointerLeave(p.uid)"
                  (pointerdown)="onPlantPointerDown($event, p)"
                  (click)="onPlantClick($event, p.uid)"
                >
                  @if (hasWarning) {
                    <circle
                      [attr.cx]="p.x * scale + Math.min(rPx * 0.52, 46)"
                      [attr.cy]="p.y * scale - Math.min(rPx * 0.52, 46)"
                      r="10"
                      fill="#dc2626"
                      stroke="#ffffff"
                      stroke-width="2"
                    />
                    <text
                      [attr.x]="p.x * scale + Math.min(rPx * 0.52, 46)"
                      [attr.y]="p.y * scale - Math.min(rPx * 0.52, 46) + 4"
                      text-anchor="middle"
                      fill="#ffffff"
                      font-size="11"
                      font-weight="700"
                      pointer-events="none"
                    >
                      !
                    </text>
                  }

                  @if (planner.showLabels() || isSelected) {
                    <g [attr.opacity]="isSelected || isHovered ? 1 : 0.92">
                      <rect
                        [attr.x]="p.x * scale - 50"
                        [attr.y]="p.y * scale + Math.min(rPx * 0.65, 58)"
                        width="100"
                        height="18"
                        rx="9"
                        [attr.fill]="isSelected ? '#14261c' : '#ffffff'"
                        [attr.fill-opacity]="isSelected ? 0.95 : 0.92"
                        [attr.stroke]="hasWarning ? '#dc2626' : isSelected ? '#14261c' : '#c8d6cc'"
                        stroke-width="1.2"
                      />
                      <text
                        [attr.x]="p.x * scale"
                        [attr.y]="p.y * scale + Math.min(rPx * 0.65, 58) + 12.5"
                        text-anchor="middle"
                        [attr.fill]="isSelected ? '#ffffff' : '#14261c'"
                        font-size="9.5"
                        font-weight="600"
                        font-family="Plus Jakarta Sans, sans-serif"
                        pointer-events="none"
                      >
                        {{ spec.name }}
                      </text>
                    </g>
                  }
                </g>
              }
            }
          </g>

          <!-- Layer 4b: Drip-Line Sweet-Spot & Trunk Keep-Clear Guides (shown while Placing or Dragging!) -->
          @if (activeMovingSpec(); as movingSpec) {
            <g pointer-events="none">
              @for (p of sortedPlants(); track p.uid) {
                @let treeSpec = speciesMap[p.speciesId];
                @if (treeSpec && treeSpec.layer <= 2 && p.uid !== draggingUid()) {
                  @let rPx = treeSpec.radiusMeters * scale;
                  <!-- Trunk Keep-Clear Collar (0.6m) -->
                  @if (movingSpec.layer !== 7) {
                    <circle
                      [attr.cx]="p.x * scale"
                      [attr.cy]="p.y * scale"
                      [attr.r]="0.6 * scale"
                      fill="#dc2626"
                      fill-opacity="0.1"
                      stroke="#dc2626"
                      stroke-width="1.2"
                      stroke-dasharray="3 3"
                    />
                  }
                  <!-- Drip-Line Ideal Guild Zone Ring (when placing/dragging understory helpers) -->
                  @if (movingSpec.layer >= 4 && movingSpec.layer <= 6 && movingSpec.sunNeed !== 'shade') {
                    <circle
                      [attr.cx]="p.x * scale"
                      [attr.cy]="p.y * scale"
                      [attr.r]="rPx"
                      fill="none"
                      stroke="#16a34a"
                      [attr.stroke-width]="rPx * 0.55"
                      stroke-opacity="0.14"
                    />
                    <circle
                      [attr.cx]="p.x * scale"
                      [attr.cy]="p.y * scale"
                      [attr.r]="rPx"
                      fill="none"
                      stroke="#16a34a"
                      stroke-width="1.2"
                      stroke-dasharray="4 4"
                      stroke-opacity="0.55"
                    />
                  }
                }
              }
            </g>
          }

          <!-- Layer 5: Live Hover Ghost Preview + Meter Distance Pills -->
          @if (hoverPreview(); as ghost) {
            @let grPx = ghost.spec.radiusMeters * scale;
            <g pointer-events="none">
              <!-- Live preview synergy/warning lines with meter distance badges -->
              @for (pl of ghost.eval.previewLinks; track $index) {
                @let midX = ((ghost.x + pl.x) / 2) * scale;
                @let midY = ((ghost.y + pl.y) / 2) * scale;
                <line
                  [attr.x1]="ghost.x * scale"
                  [attr.y1]="ghost.y * scale"
                  [attr.x2]="pl.x * scale"
                  [attr.y2]="pl.y * scale"
                  [attr.stroke]="pl.kind === 'synergy' ? '#16a34a' : '#dc2626'"
                  stroke-width="2.4"
                  stroke-dasharray="5 4"
                />
                <rect
                  [attr.x]="midX - 20"
                  [attr.y]="midY - 9"
                  width="40"
                  height="16"
                  rx="8"
                  [attr.fill]="pl.kind === 'synergy' ? '#16a34a' : '#dc2626'"
                />
                <text
                  [attr.x]="midX"
                  [attr.y]="midY + 2.5"
                  text-anchor="middle"
                  fill="#ffffff"
                  font-size="9.5"
                  font-weight="600"
                  font-family="JetBrains Mono, monospace"
                >
                  {{ pl.distanceMeters.toFixed(1) }}m
                </text>
              }

              <!-- Ghost canopy footprint ring -->
              <circle
                [attr.cx]="ghost.x * scale"
                [attr.cy]="ghost.y * scale"
                [attr.r]="grPx"
                [attr.fill]="
                  ghost.eval.status === 'great'
                    ? '#22c55e'
                    : ghost.eval.status === 'warning'
                    ? '#ef4444'
                    : '#64748b'
                "
                fill-opacity="0.16"
                [attr.stroke]="
                  ghost.eval.status === 'great'
                    ? '#16a34a'
                    : ghost.eval.status === 'warning'
                    ? '#dc2626'
                    : '#475569'
                "
                stroke-width="2.5"
                stroke-dasharray="6 4"
              />

              <!-- Translucent Watercolor Sprite Ghost -->
              <image
                [attr.href]="'assets/topdown/' + ghost.spec.id + '.png'"
                [attr.x]="ghost.x * scale - grPx * 1.06"
                [attr.y]="ghost.y * scale - grPx * 1.06"
                [attr.width]="grPx * 2.12"
                [attr.height]="grPx * 2.12"
                preserveAspectRatio="xMidYMid meet"
                opacity="0.62"
              />
            </g>
          }

          <!-- Live Meter Distance Pills while Dragging an Existing Plant -->
          @if (dragPreviewLinks(); as dLinks) {
            <g pointer-events="none">
              @for (pl of dLinks.links; track $index) {
                @let midX = ((dLinks.x + pl.x) / 2) * scale;
                @let midY = ((dLinks.y + pl.y) / 2) * scale;
                <line
                  [attr.x1]="dLinks.x * scale"
                  [attr.y1]="dLinks.y * scale"
                  [attr.x2]="pl.x * scale"
                  [attr.y2]="pl.y * scale"
                  [attr.stroke]="pl.kind === 'synergy' ? '#16a34a' : '#dc2626'"
                  stroke-width="2.4"
                  stroke-dasharray="5 4"
                />
                <rect
                  [attr.x]="midX - 20"
                  [attr.y]="midY - 9"
                  width="40"
                  height="16"
                  rx="8"
                  [attr.fill]="pl.kind === 'synergy' ? '#16a34a' : '#dc2626'"
                />
                <text
                  [attr.x]="midX"
                  [attr.y]="midY + 2.5"
                  text-anchor="middle"
                  fill="#ffffff"
                  font-size="9.5"
                  font-weight="600"
                  font-family="JetBrains Mono, monospace"
                >
                  {{ pl.distanceMeters.toFixed(1) }}m
                </text>
              }
            </g>
          }
        </svg>
      </div>
    </div>
  `,
})
export class GuildCanvasComponent {
  @ViewChild('svgEl', { static: true }) svgEl!: ElementRef<SVGSVGElement>;
  readonly Math = Math;
  readonly planner = inject(GuildPlannerService);
  readonly speciesMap = SPECIES_BY_ID;
  readonly groundMeta = GROUND_META;
  readonly scale = SCALE;

  readonly draggingUid = signal<string | null>(null);
  private dragOffset = { x: 0, y: 0 };
  readonly hoveredPlantUid = signal<string | null>(null);
  private hoverPos = signal<{ x: number; y: number } | null>(null);
  private didDrag = false;

  // True vertical food forest layer z-order (bottom to top):
  // 6: Root/Shade -> 5: Groundcover -> 4: Herbaceous -> 3: Shrub -> 2: Sub-Canopy -> 1: Canopy -> 7: Climbing Vine
  private readonly layerHeightRank: Record<number, number> = {
    6: 1,
    5: 2,
    4: 3,
    3: 4,
    2: 5,
    1: 6,
    7: 7,
  };

  readonly sortedPlants = computed(() =>
    [...this.planner.plants()].sort((a, b) => {
      const la = SPECIES_BY_ID[a.speciesId]?.layer ?? 5;
      const lb = SPECIES_BY_ID[b.speciesId]?.layer ?? 5;
      const rankDiff = (this.layerHeightRank[la] ?? 2) - (this.layerHeightRank[lb] ?? 2);
      if (rankDiff !== 0) return rankDiff;
      return a.y - b.y;
    })
  );

  readonly warningUids = computed(() => {
    const set = new Set<string>();
    for (const l of this.planner.spatialLinks()) {
      if (l.kind === 'warning') {
        set.add(l.toUid);
      }
    }
    return set;
  });

  readonly renderedLinks = computed(() => {
    const byUid = new Map(this.planner.plants().map((p) => [p.uid, p]));
    return this.planner
      .spatialLinks()
      .filter((l) => l.fromUid !== l.toUid)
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

  readonly activeMovingSpec = computed(() => {
    const brushId = this.planner.activeBrushSpeciesId();
    if (brushId) return SPECIES_BY_ID[brushId] ?? null;
    const dragId = this.draggingUid();
    if (dragId) {
      const p = this.planner.plants().find((x) => x.uid === dragId);
      if (p) return SPECIES_BY_ID[p.speciesId] ?? null;
    }
    return null;
  });

  readonly dragPreviewLinks = computed(() => {
    const dragId = this.draggingUid();
    if (!dragId) return null;
    const p = this.planner.plants().find((x) => x.uid === dragId);
    if (!p) return null;
    const ev = this.planner.evaluatePlacement(p.speciesId, p.x, p.y, p.uid);
    return { x: p.x, y: p.y, links: ev.previewLinks };
  });

  readonly hoverPreview = computed(() => {
    const brushId = this.planner.activeBrushSpeciesId();
    if (!brushId || this.draggingUid()) return null;
    const pos = this.hoverPos();
    if (!pos) return null;
    const spec = SPECIES_BY_ID[brushId];
    if (!spec) return null;
    return {
      x: pos.x,
      y: pos.y,
      spec,
      eval: this.planner.evaluatePlacement(brushId, pos.x, pos.y),
    };
  });

  readonly activeFeedback = computed(() => {
    // In Placing mode, always show feedback for what we are about to place
    if (this.planner.activeBrushSpeciesId()) {
      return this.hoverPreview()?.eval ?? null;
    }
    const dragId = this.draggingUid();
    if (dragId) {
      const p = this.planner.plants().find((x) => x.uid === dragId);
      if (p) {
        const ev = this.planner.evaluatePlacement(p.speciesId, p.x, p.y, p.uid);
        const name = SPECIES_BY_ID[p.speciesId]?.name ?? p.speciesId;
        return { ...ev, headline: `${name}: ${ev.headline}` };
      }
    }
    const hovId = this.hoveredPlantUid();
    if (hovId) {
      const p = this.planner.plants().find((x) => x.uid === hovId);
      if (p) {
        const ev = this.planner.evaluatePlacement(p.speciesId, p.x, p.y, p.uid);
        const name = SPECIES_BY_ID[p.speciesId]?.name ?? p.speciesId;
        return { ...ev, headline: `${name}: ${ev.headline}` };
      }
    }
    return null;
  });

  onPlantPointerEnter(uid: string): void {
    if (this.planner.activeBrushSpeciesId() || this.draggingUid()) return;
    this.hoveredPlantUid.set(uid);
  }

  onPlantPointerLeave(uid: string): void {
    if (this.hoveredPlantUid() === uid) {
      this.hoveredPlantUid.set(null);
    }
  }

  onPlantPointerDown(event: PointerEvent, plant: PlacedPlant): void {
    if (this.planner.activeBrushSpeciesId() || this.draggingUid()) return;
    event.stopPropagation();
    const pos = this.clientToMeters(event);
    this.dragOffset = { x: plant.x - pos.x, y: plant.y - pos.y };
    this.draggingUid.set(plant.uid);
    this.hoveredPlantUid.set(null);
    this.didDrag = false;
    this.planner.selectedPlantUid.set(plant.uid);
  }

  onPlantClick(event: MouseEvent, uid: string): void {
    if (this.planner.activeBrushSpeciesId()) return;
    event.stopPropagation();
    this.planner.selectedPlantUid.set(uid);
  }

  onPointerMove(event: PointerEvent): void {
    const { x, y } = this.clientToMeters(event);
    const uid = this.draggingUid();
    if (uid) {
      this.didDrag = true;
      this.planner.movePlant(uid, x + this.dragOffset.x, y + this.dragOffset.y);
      return;
    }
    this.hoverPos.set({ x, y });
  }

  onPointerUp(): void {
    this.draggingUid.set(null);
  }

  onPointerLeave(): void {
    this.draggingUid.set(null);
    this.hoverPos.set(null);
    this.hoveredPlantUid.set(null);
  }

  onCanvasClick(event: MouseEvent): void {
    if (this.didDrag) {
      this.didDrag = false;
      return;
    }
    const brush = this.planner.activeBrushSpeciesId();
    if (!brush) return;
    const { x, y } = this.clientToMeters(event);
    this.planner.placePlant(brush, x, y, event.shiftKey);
    if (!event.shiftKey) {
      this.hoverPos.set(null);
    }
  }

  private clientToMeters(event: MouseEvent): { x: number; y: number } {
    const rect = this.svgEl.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * this.planner.yardWidth;
    const y = ((event.clientY - rect.top) / rect.height) * this.planner.yardHeight;
    return { x, y };
  }
}
