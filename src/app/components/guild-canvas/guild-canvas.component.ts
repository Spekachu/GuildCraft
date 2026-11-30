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
          viewBox="0 0 800 640"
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

          <!-- Layer 3: Placed Plants (Top-Down Watercolor Plan View) -->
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
                  [attr.opacity]="spec.layer <= 2 ? 0.88 : 0.96"
                  style="filter: drop-shadow(0 3px 4px rgba(20, 38, 28, 0.14));"
                />

                <!-- Warning Badge if placed in bad shade -->
                @if (hasWarning) {
                  <circle
                    [attr.cx]="p.x * scale + rPx * 0.55"
                    [attr.cy]="p.y * scale - rPx * 0.55"
                    r="10"
                    fill="#dc2626"
                    stroke="#ffffff"
                    stroke-width="2"
                  />
                  <text
                    [attr.x]="p.x * scale + rPx * 0.55"
                    [attr.y]="p.y * scale - rPx * 0.55 + 4"
                    text-anchor="middle"
                    fill="#ffffff"
                    font-size="11"
                    font-weight="700"
                    pointer-events="none"
                  >
                    !
                  </text>
                }

                <!-- Clean Translucent Label Pill -->
                <g pointer-events="none" [attr.opacity]="isSelected || isHovered ? 1 : 0.85">
                  <rect
                    [attr.x]="p.x * scale - 46"
                    [attr.y]="p.y * scale + rPx * 0.72"
                    width="92"
                    height="17"
                    rx="8.5"
                    fill="#ffffff"
                    fill-opacity="0.86"
                    [attr.stroke]="isSelected ? '#14261c' : '#d5dfd7'"
                    stroke-width="1"
                  />
                  <text
                    [attr.x]="p.x * scale"
                    [attr.y]="p.y * scale + rPx * 0.72 + 12"
                    text-anchor="middle"
                    fill="#14261c"
                    font-size="9.5"
                    font-weight="600"
                    font-family="Plus Jakarta Sans, sans-serif"
                  >
                    {{ spec.name }}
                  </text>
                </g>
              </g>
            }
          }

          <!-- Layer 4: Live Hover Ghost Preview (before clicking to plant!) -->
          @if (hoverPreview(); as ghost) {
            @let grPx = ghost.spec.radiusMeters * scale;
            <g pointer-events="none">
              <!-- Live preview synergy/warning lines to neighbors -->
              @for (pl of ghost.eval.previewLinks; track $index) {
                <line
                  [attr.x1]="ghost.x * scale"
                  [attr.y1]="ghost.y * scale"
                  [attr.x2]="pl.x * scale"
                  [attr.y2]="pl.y * scale"
                  [attr.stroke]="pl.kind === 'synergy' ? '#16a34a' : '#dc2626'"
                  stroke-width="2.6"
                  stroke-dasharray="5 4"
                />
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
  private dragOffset = { x: 0, y: 0 };
  readonly hoveredPlantUid = signal<string | null>(null);
  private hoverPos = signal<{ x: number; y: number } | null>(null);
  private didDrag = false;

  readonly sortedPlants = computed(() =>
    [...this.planner.plants()].sort((a, b) => {
      const ra = SPECIES_BY_ID[a.speciesId]?.radiusMeters ?? 0;
      const rb = SPECIES_BY_ID[b.speciesId]?.radiusMeters ?? 0;
      return rb - ra;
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
    this.planner.placePlant(brush, x, y);
  }

  private clientToMeters(event: MouseEvent): { x: number; y: number } {
    const rect = this.svgEl.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * this.planner.yardWidth;
    const y = ((event.clientY - rect.top) / rect.height) * this.planner.yardHeight;
    return { x, y };
  }
}
