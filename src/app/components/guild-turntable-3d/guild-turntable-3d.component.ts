import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  computed,
  effect,
  inject,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GuildPlannerService } from '../../services/guild-planner.service';
import {
  FUNCTION_META,
  GROUND_META,
  GroundStyle,
  GuildSpecies,
  MONTH_LABELS,
  PLOT_SHAPE_META,
  PlacedPlant,
  PlotShape,
  SPECIES_BY_ID,
  SpatialLink,
} from '../../data/guild-species';
import { createGroundTexture, createMoveHandleTexture } from '../../utils/turntable-textures';

interface BillboardEntry {
  uid: string;
  group: THREE.Group;
  card: THREE.Mesh;
  label: THREE.Sprite | null;
  isSelected: boolean;
  baseLabelVisible: boolean;
  baseLabelOpacity: number;
  worldX: number;
  worldZ: number;
}

interface LinkVisualEntry {
  key: string;
  kind: 'synergy' | 'warning';
  tube: THREE.Mesh;
  tubeMat: THREE.MeshBasicMaterial;
  bead: THREE.Mesh;
  beadMat: THREE.MeshBasicMaterial;
  halo: THREE.Mesh;
  haloMat: THREE.MeshBasicMaterial;
}

const SEASON_MONTHS: Array<{ m: number | null; label: string }> = [
  { m: null, label: 'All' },
  { m: 3, label: 'Mar' },
  { m: 4, label: 'Apr' },
  { m: 5, label: 'May' },
  { m: 6, label: 'Jun' },
  { m: 7, label: 'Jul' },
  { m: 8, label: 'Aug' },
  { m: 9, label: 'Sep' },
  { m: 10, label: 'Oct' },
];

@Component({
  selector: 'app-guild-turntable-3d',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [class]="
        isFullscreen()
          ? 'fixed inset-0 z-[80] h-[100dvh] w-screen bg-[#f3efe4] flex flex-col overflow-hidden'
          : 'studio-panel overflow-hidden flex flex-col'
      "
    >
      <!-- 3D Turntable Toolbar -->
      <div class="px-3 sm:px-4 py-2 border-b border-[#e5ebe6] bg-[#f8faf8] flex flex-wrap items-center justify-between gap-1.5 text-xs shrink-0">
        <div class="flex items-center gap-2 min-w-0">
          <span class="font-mono text-[11px] font-semibold text-[#1b6b43] shrink-0">
            3D Turntable
          </span>
          @if (planner.activePreset(); as pr) {
            <span class="hidden sm:inline-block truncate text-[11px] font-medium text-[#2c4637] bg-[#eaf4ee] px-2 py-0.5 rounded-full border border-[#cde2d4]">
              {{ pr.name }}
            </span>
          }
        </div>

        <div class="flex flex-wrap items-center gap-1">
          <!-- History -->
          <button
            type="button"
            (click)="planner.undo()"
            [disabled]="!planner.canUndo()"
            class="px-2 py-1 rounded-lg font-medium border bg-white text-[#2b4234] border-[#dce4de] hover:bg-[#f4f7f5] disabled:opacity-35 transition-colors text-[11px]"
            title="Undo (Ctrl+Z)"
          >
            ↶
          </button>
          <button
            type="button"
            (click)="planner.redo()"
            [disabled]="!planner.canRedo()"
            class="px-2 py-1 rounded-lg font-medium border bg-white text-[#2b4234] border-[#dce4de] hover:bg-[#f4f7f5] disabled:opacity-35 transition-colors text-[11px]"
            title="Redo (Ctrl+Shift+Z)"
          >
            ↷
          </button>

          <span class="hidden sm:inline-block w-px h-4 bg-[#dce4de] mx-0.5"></span>

          <!-- Camera -->
          <button
            type="button"
            (click)="panMode.set(!panMode())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              panMode()
                ? 'bg-[#14261c] text-white border-[#14261c]'
                : 'bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5]'
            "
            title="Switch primary drag between Orbit and Pan across wide plots (or right-click drag / two-finger drag anytime)"
          >
            {{ panMode() ? '✋ Panning' : '✋ Pan' }}
          </button>
          <button
            type="button"
            (click)="snapCamera('diorama')"
            class="px-2 py-1 rounded-lg font-medium border bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5] transition-colors text-[11px]"
            title="Reset to 3/4 diorama view"
          >
            3/4
          </button>
          <button
            type="button"
            (click)="snapCamera('top')"
            class="px-2 py-1 rounded-lg font-medium border bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5] transition-colors text-[11px]"
            title="Top-down view"
          >
            Top
          </button>
          <button
            type="button"
            (click)="autoRotate.set(!autoRotate())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              autoRotate()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5]'
            "
            title="Gently spin the turntable"
          >
            ⟳ Spin
          </button>

          <span class="hidden sm:inline-block w-px h-4 bg-[#dce4de] mx-0.5"></span>

          <!-- Overlays -->
          <button
            type="button"
            (click)="planner.showShade.set(!planner.showShade())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              planner.showShade()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5]'
            "
          >
            Shade
          </button>
          <button
            type="button"
            (click)="planner.showSynergies.set(!planner.showSynergies())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              planner.showSynergies()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5]'
            "
          >
            Links
          </button>
          <button
            type="button"
            (click)="planner.showLabels.set(!planner.showLabels())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              planner.showLabels()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5]'
            "
            title="Show or hide plant name labels (hovering or selecting any plant still shows its label)"
          >
            Labels
          </button>

          <span class="hidden sm:inline-block w-px h-4 bg-[#dce4de] mx-0.5"></span>

          <button
            type="button"
            (click)="toggleFullscreen()"
            class="px-2.5 py-1 rounded-lg font-semibold border transition-colors text-[11px]"
            [class]="
              isFullscreen()
                ? 'bg-[#14261c] text-white border-[#14261c]'
                : 'bg-[#eaf4ee] text-[#145334] border-[#b7d9c4] hover:bg-[#dcf0e4]'
            "
            [title]="isFullscreen() ? 'Exit fullscreen' : 'Expand fullscreen (great on mobile)'"
          >
            {{ isFullscreen() ? '✕ Exit' : '⛶ Full' }}
          </button>
        </div>
      </div>

      <!-- Compact Single-Row Mode Strip (fixed height, zero layout shift) -->
      <div
        class="px-3 sm:px-4 h-9 border-b text-xs font-medium flex flex-nowrap items-center justify-between gap-2 transition-colors shrink-0 overflow-hidden"
        [class]="
          planner.activeBrushSpeciesId()
            ? 'bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]'
            : draggingUid()
            ? 'bg-[#e6f2ff] border-[#bdd7f5] text-[#1d4273]'
            : 'bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]'
        "
      >
        <div class="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
          <span
            class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold shrink-0"
            [class]="
              planner.activeBrushSpeciesId()
                ? 'bg-[#1b6b43] text-white'
                : draggingUid()
                ? 'bg-[#1d4273] text-white'
                : panMode()
                ? 'bg-[#14261c] text-white'
                : 'bg-[#dfe7e1] text-[#263d30]'
            "
          >
            @if (planner.activeBrushSpeciesId(); as bid) {
              Placing: {{ speciesMap[bid].name }}
            } @else if (draggingUid()) {
              Moving
            } @else if (panMode()) {
              Pan Mode
            } @else {
              Orbit / Move
            }
          </span>
          <span class="truncate">
            @if (planner.activeBrushSpeciesId()) {
              Move over the bed to check placement, then click to plant.
            } @else if (draggingUid()) {
              Drag to reposition — release to drop.
            } @else if (panMode()) {
              Drag to pan across the bed (click 3/4 or Top to re-center).
            } @else if (planner.activeMonth()) {
              Highlighting {{ harvestCountInMonth() }} plant(s) ready to harvest in {{ monthName(planner.activeMonth()!) }}.
            } @else {
              Drag to orbit · Right-drag or ✋ Pan to slide · Click any plant or synergy orb to inspect.
            }
          </span>
        </div>

        @if (planner.activeBrushSpeciesId()) {
          <button
            type="button"
            (click)="planner.activeBrushSpeciesId.set(null)"
            class="px-2.5 py-0.5 rounded-md bg-white/90 border border-[#c9d7cd] text-[11px] font-semibold text-[#14261c] hover:bg-white shrink-0"
          >
            Cancel
          </button>
        }
      </div>

      <!-- 3D WebGL Viewport -->
      <div
        class="relative w-full bg-[#f3efe4] select-none overflow-hidden"
        [class]="isFullscreen() ? 'flex-1 min-h-0' : 'h-[52vh] min-h-[360px] max-h-[680px] lg:h-[600px] 2xl:h-[680px]'"
      >
        <div
          #viewport
          class="w-full h-full touch-none"
          [style.cursor]="viewportCursor()"
          (pointerdown)="onPointerDown($event)"
          (pointermove)="onPointerMove($event)"
          (pointerup)="onPointerUp($event)"
          (pointercancel)="onPointerUp($event)"
          (pointerleave)="onPointerLeave()"
        ></div>

        <!-- Semi-Transparent Placement Hint Pill pinned at Top-Center inside 3D window -->
        @if (activeFeedback(); as fb) {
          <div
            class="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full border shadow-md text-xs font-semibold max-w-[88%] sm:max-w-[76%] text-center leading-snug backdrop-blur-md transition-colors"
            [class]="
              fb.status === 'great'
                ? 'bg-[#e6f7ec]/78 border-[#86d1a0]/80 text-[#14532d]'
                : fb.status === 'warning'
                ? 'bg-[#fdecec]/80 border-[#eb9b9b]/80 text-[#8a2323]'
                : 'bg-white/75 border-[#bfd4ee]/80 text-[#1d4273]'
            "
          >
            {{ fb.headline }}
          </div>
        } @else {
          @if (selectedLinkInfo(); as info) {
          <!-- Clickable Synergy / Warning Arc Explanation Card -->
          <div
            class="absolute top-3 left-1/2 -translate-x-1/2 z-30 w-[min(24rem,calc(100%-1.5rem))] rounded-2xl border shadow-lg px-3.5 py-3 backdrop-blur-md text-xs"
            [class]="
              info.kind === 'warning'
                ? 'bg-[#fff5f5]/90 border-[#e7aaaa] text-[#6d1f1f]'
                : 'bg-[#f4fbf6]/90 border-[#9bd3b1] text-[#143d27]'
            "
            (pointerdown)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                <span
                  class="font-mono text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded"
                  [class]="
                    info.kind === 'warning'
                      ? 'bg-[#f8d4d4] text-[#8a2323]'
                      : 'bg-[#d5f0df] text-[#145334]'
                  "
                >
                  {{ info.kind === 'warning' ? '⚠ Spacing / Shade' : '✦ Synergy' }}
                </span>
                <button
                  type="button"
                  (click)="selectPlantFromCard(info.fromUid)"
                  class="inline-flex items-center gap-1 font-display font-bold hover:underline"
                >
                  <img
                    [src]="'assets/side/' + info.fromSpec.id + '.png'"
                    [alt]="info.fromSpec.name"
                    class="w-4 h-4 object-contain"
                  />
                  {{ info.fromSpec.name }}
                </button>
                <span class="opacity-60">↔</span>
                <button
                  type="button"
                  (click)="selectPlantFromCard(info.toUid)"
                  class="inline-flex items-center gap-1 font-display font-bold hover:underline"
                >
                  <img
                    [src]="'assets/side/' + info.toSpec.id + '.png'"
                    [alt]="info.toSpec.name"
                    class="w-4 h-4 object-contain"
                  />
                  {{ info.toSpec.name }}
                </button>
              </div>
              <button
                type="button"
                (click)="selectedLinkKey.set(null)"
                class="px-1.5 py-0.5 rounded-md hover:bg-black/5 text-xs shrink-0"
                aria-label="Close synergy details"
              >
                ✕
              </button>
            </div>
            <ul class="mt-2 space-y-1">
              @for (lbl of info.labels; track lbl) {
                <li class="font-semibold leading-snug">
                  {{ info.kind === 'warning' ? '• ' : '✓ ' }}{{ lbl }}
                </li>
              }
            </ul>
            @if (info.explanation) {
              <p class="mt-1.5 text-[11px] leading-relaxed opacity-90 border-t border-black/10 pt-1.5">
                {{ info.explanation }}
              </p>
            }
          </div>
          }
        }

        <!-- Fullscreen Plant Description Card (since right sidebar is hidden in fullscreen) -->
        @if (isFullscreen() && selectedSpec(); as sel) {
          <div
            class="absolute top-3 left-3 z-20 w-[min(20rem,calc(100%-6.5rem))] rounded-2xl bg-white/88 backdrop-blur-md border border-[#cddad0] shadow-lg text-xs overflow-hidden"
            (pointerdown)="$event.stopPropagation()"
          >
            <div class="px-3 py-2 flex items-center justify-between gap-2 bg-[#f5f9f6]/90 border-b border-[#e2ebe4]">
              <div class="flex items-center gap-2 min-w-0">
                <img
                  [src]="'assets/side/' + sel.spec.id + '.png'"
                  [alt]="sel.spec.name"
                  class="w-7 h-7 object-contain shrink-0"
                />
                <div class="min-w-0">
                  <div class="font-display font-bold text-[#14261c] truncate leading-tight">
                    {{ sel.spec.name }}
                  </div>
                  <div class="italic text-[10px] text-[#56695d] truncate leading-tight">
                    {{ sel.spec.scientificName }}
                  </div>
                </div>
              </div>
              <button
                type="button"
                (click)="fullscreenInfoCollapsed.set(!fullscreenInfoCollapsed())"
                class="px-2 py-0.5 rounded-lg bg-white border border-[#dce4de] text-[10px] font-semibold text-[#3c5446] hover:bg-[#eef4f0] shrink-0"
              >
                {{ fullscreenInfoCollapsed() ? 'Details' : 'Hide' }}
              </button>
            </div>

            @if (!fullscreenInfoCollapsed()) {
              <div class="p-3 space-y-2 max-h-[42dvh] overflow-y-auto">
                <p class="text-[11.5px] leading-relaxed text-[#24382c]">
                  {{ sel.spec.shortNote }}
                </p>

                <div class="flex flex-wrap gap-1 font-mono text-[10px] text-[#355141]">
                  <span class="px-1.5 py-0.5 rounded bg-[#edf4ef] border border-[#d6e5db]">
                    L{{ sel.spec.layer }} · {{ sel.spec.layerLabel }}
                  </span>
                  <span class="px-1.5 py-0.5 rounded bg-[#edf4ef] border border-[#d6e5db]">
                    {{ sel.spec.sunNeed }} sun
                  </span>
                  <span class="px-1.5 py-0.5 rounded bg-[#edf4ef] border border-[#d6e5db]">
                    Spread {{ planner.formatLength(sel.spec.radiusMeters * 2) }}
                  </span>
                  @if (sel.spec.harvestMonths.length > 0) {
                    <span class="px-1.5 py-0.5 rounded bg-[#fbf3df] border border-[#e7d4a5] text-[#7a520b]">
                      Harvest {{ formatHarvestWindow(sel.spec.harvestMonths) }}
                    </span>
                  }
                </div>

                @if (sel.spec.functions.length > 0) {
                  <div class="flex flex-wrap gap-1">
                    @for (fn of sel.spec.functions; track fn) {
                      <span
                        class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full text-white"
                        [style.backgroundColor]="functionMeta[fn].color"
                      >
                        {{ functionMeta[fn].label }}
                      </span>
                    }
                  </div>
                }

                @if (selectedPlantLinks().length > 0) {
                  <div class="pt-1.5 border-t border-[#e4ece6] space-y-1">
                    <div class="font-mono text-[9.5px] uppercase tracking-wider text-[#56695d] font-semibold">
                      Active Synergies &amp; Notes
                    </div>
                    @for (lnk of selectedPlantLinks(); track $index) {
                      <div
                        class="text-[11px] leading-snug px-2 py-1 rounded-lg"
                        [class]="
                          lnk.kind === 'warning'
                            ? 'bg-[#fdecec] text-[#8a2323]'
                            : 'bg-[#eaf6ee] text-[#145334]'
                        "
                      >
                        {{ lnk.kind === 'warning' ? '⚠ ' : '✓ ' }}{{ lnk.label }}
                      </div>
                    }
                  </div>
                }
              </div>
            }
          </div>
        }

        <!-- Score Badge (shown in fullscreen where right sidebar is hidden) -->
        @if (isFullscreen()) {
          <div class="pointer-events-none absolute top-2.5 right-2.5 flex items-center gap-1.5 text-[11px]">
            <span class="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#dce4de] text-[#1b6b43] font-mono font-bold shadow-sm">
              Score {{ planner.guildScore() }}/100
            </span>
          </div>
        }

        <!-- Floating Selected Plant Quick-Action Pill -->
        @if (selectedSpec(); as sel) {
          <div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 max-w-[94%] flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#cddad0] shadow-md text-xs">
            <span
              class="w-2.5 h-2.5 rounded-full shrink-0"
              [style.backgroundColor]="sel.spec.color"
            ></span>
            <div class="min-w-0">
              <span class="font-display font-bold text-[#14261c] truncate block leading-tight">
                {{ sel.spec.name }}
              </span>
              <span class="text-[10px] text-[#1b6b43] font-medium block leading-tight">
                ✥ Drag plant or green base ring to move
              </span>
            </div>
            <button
              type="button"
              (click)="zoomPlate.emit(sel.spec)"
              class="px-2 py-1 rounded-lg bg-[#f3eee2] hover:bg-[#eae2d0] text-[#3a3326] font-semibold text-[11px] shrink-0 transition-colors"
            >
              Plate
            </button>
            <button
              type="button"
              (click)="planner.removePlant(sel.plant.uid)"
              class="px-2 py-1 rounded-lg bg-[#fceaea] hover:bg-[#f7d8d8] text-[#9b2626] font-semibold text-[11px] shrink-0 transition-colors"
            >
              Remove
            </button>
            <button
              type="button"
              (click)="planner.selectedPlantUid.set(null)"
              class="px-1.5 py-1 rounded-lg text-[#56695d] hover:bg-[#eef3ef] text-[11px] shrink-0"
              aria-label="Deselect plant"
            >
              ✕
            </button>
          </div>
        } @else {
          <div class="pointer-events-none absolute bottom-2.5 left-2.5 flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px]">
            <span class="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-[#dce4de] text-[#294234] font-mono">
              N ↑ Shade · S ↓ Sun
            </span>
          </div>
        }
      </div>

      <!-- Structured 2-Row Stage Controls: (1) Bed & Props, (2) Growth & Harvest -->
      <div class="border-t border-[#e5ebe6] bg-[#f8faf8] divide-y divide-[#e8efe9] shrink-0">
        <!-- Row 1: Bed Shape, Ground Surface & Props -->
        <div class="px-3 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <div class="flex items-center gap-1 overflow-x-auto">
            <span class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold shrink-0">
              Bed:
            </span>
            @for (sh of plotShapes; track sh) {
              @let active = planner.plotShape() === sh;
              <button
                type="button"
                (click)="planner.setPlotShape(sh)"
                [title]="plotShapeMeta[sh].note"
                class="px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors shrink-0"
                [class]="
                  active
                    ? 'bg-[#1b6b43] text-white font-semibold shadow-sm'
                    : 'bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]'
                "
              >
                {{ plotShapeMeta[sh].label }}
              </button>
            }
          </div>

          <div class="flex items-center gap-1 overflow-x-auto">
            <span class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold shrink-0">
              Ground:
            </span>
            @for (g of groundStyles; track g) {
              @let active = planner.groundStyle() === g;
              <button
                type="button"
                (click)="planner.groundStyle.set(g)"
                [title]="groundMeta[g].note"
                class="px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors shrink-0 flex items-center gap-1"
                [class]="
                  active
                    ? 'bg-[#14261c] text-white font-semibold shadow-sm'
                    : 'bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]'
                "
              >
                <span
                  class="w-2 h-2 rounded-full border border-black/15 shrink-0"
                  [style.backgroundColor]="groundMeta[g].dotHex"
                ></span>
                <span>{{ groundMeta[g].label }}</span>
              </button>
            }
          </div>

          <div class="flex items-center gap-1">
            <span class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold shrink-0">
              Props:
            </span>
            <button
              type="button"
              (click)="planner.showPath.set(!planner.showPath())"
              class="px-2 py-0.5 rounded-full text-[11px] font-medium border transition-colors"
              [class]="
                planner.showPath()
                  ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be] font-semibold'
                  : 'bg-white text-[#4c5f53] border-[#dce4de] hover:bg-[#eef4f0]'
              "
              title="Toggle stepping-stone harvest access path"
            >
              Path
            </button>
            <button
              type="button"
              (click)="planner.showNorthWall.set(!planner.showNorthWall())"
              class="px-2 py-0.5 rounded-full text-[11px] font-medium border transition-colors"
              [class]="
                planner.showNorthWall()
                  ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be] font-semibold'
                  : 'bg-white text-[#4c5f53] border-[#dce4de] hover:bg-[#eef4f0]'
              "
              title="Toggle North timber windbreak fence"
            >
              Wall
            </button>
          </div>
        </div>

        <!-- Row 2: Growth Maturity & Harvest Season Scrubber -->
        <div class="px-3 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <div class="flex items-center gap-1 overflow-x-auto">
            <span class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold shrink-0">
              Growth:
            </span>
            @for (yr of maturityYears; track yr.value) {
              @let active = planner.maturityYear() === yr.value;
              <button
                type="button"
                (click)="planner.maturityYear.set(yr.value)"
                class="px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors shrink-0"
                [class]="
                  active
                    ? 'bg-[#2c5e3f] text-white font-semibold shadow-sm'
                    : 'bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]'
                "
              >
                {{ yr.label }}
              </button>
            }
          </div>

          <div class="flex items-center gap-1 overflow-x-auto">
            <span class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold shrink-0">
              Harvest:
            </span>
            <div class="flex items-center gap-1">
              @for (item of seasonMonths; track item.label) {
                @let active = planner.activeMonth() === item.m;
                <button
                  type="button"
                  (click)="planner.activeMonth.set(item.m)"
                  class="px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors shrink-0"
                  [class]="
                    active
                      ? 'bg-[#c98b1c] text-white font-semibold shadow-sm'
                      : 'bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]'
                  "
                >
                  {{ item.label }}
                </button>
              }
            </div>
          </div>
        </div>
      </div>

      <!-- Compact Plant Picker Strip when in Fullscreen Mode -->
      @if (isFullscreen()) {
        <div class="px-3 py-2 border-t border-[#dce4de] bg-white/95 flex items-center gap-2 overflow-x-auto shrink-0">
          <span class="font-mono text-[10px] uppercase tracking-wider text-[#1b6b43] font-semibold shrink-0">
            Add:
          </span>
          @for (spec of planner.availableSpecies(); track spec.id) {
            @let active = planner.activeBrushSpeciesId() === spec.id;
            <button
              type="button"
              (click)="planner.activeBrushSpeciesId.set(active ? null : spec.id)"
              class="shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-xl border text-[11px] font-semibold transition-all"
              [class]="
                active
                  ? 'bg-[#1b6b43] text-white border-[#1b6b43]'
                  : 'bg-[#f8faf8] text-[#14261c] border-[#dce4de]'
              "
            >
              <img [src]="'assets/side/' + spec.id + '.png'" [alt]="spec.name" class="w-5 h-5 object-contain" />
              <span>{{ spec.name }}</span>
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class GuildTurntable3dComponent implements AfterViewInit, OnDestroy {
  readonly planner = inject(GuildPlannerService);
  readonly speciesMap = SPECIES_BY_ID;
  readonly functionMeta = FUNCTION_META;
  readonly seasonMonths = SEASON_MONTHS;
  readonly groundMeta = GROUND_META;
  readonly groundStyles: GroundStyle[] = ['woodchips', 'meadow', 'humus', 'gravel'];
  readonly plotShapeMeta = PLOT_SHAPE_META;
  readonly plotShapes: PlotShape[] = ['circle', 'row', 'multi'];
  readonly maturityYears = [
    { value: 1, label: 'Yr 1' },
    { value: 3, label: 'Yr 3' },
    { value: 5, label: 'Yr 5' },
    { value: 8, label: 'Mature' },
  ];
  readonly zoomPlate = output<GuildSpecies>();

  readonly autoRotate = signal(false);
  readonly panMode = signal(false);
  readonly isFullscreen = signal(false);
  readonly fullscreenInfoCollapsed = signal(false);
  readonly draggingUid = signal<string | null>(null);
  readonly hoveringSelected = signal(false);
  readonly hoveredPlantUid = signal<string | null>(null);
  readonly hoveredLinkKey = signal<string | null>(null);
  readonly selectedLinkKey = signal<string | null>(null);
  private readonly hoverYardPos = signal<{ x: number; y: number } | null>(null);

  readonly viewportCursor = computed<string>(() => {
    if (this.planner.activeBrushSpeciesId()) return 'crosshair';
    if (this.draggingUid()) return 'grabbing';
    if (this.hoveringSelected()) return 'move';
    if (this.hoveredLinkKey() || this.hoveredPlantUid()) return 'pointer';
    return 'grab';
  });

  readonly selectedSpec = computed(() => {
    const plant = this.planner.selectedPlant();
    if (!plant) return null;
    const spec = SPECIES_BY_ID[plant.speciesId];
    return spec ? { plant, spec } : null;
  });

  readonly selectedPlantLinks = computed<SpatialLink[]>(() => {
    const sel = this.selectedSpec();
    if (!sel) return [];
    const uid = sel.plant.uid;
    return this.planner.spatialLinks().filter((l) => l.fromUid === uid || l.toUid === uid);
  });

  readonly groupedLinks = computed(() => {
    const plants = this.planner.plants();
    const plantByUid = new Map<string, PlacedPlant>();
    for (const p of plants) plantByUid.set(p.uid, p);

    const groups = new Map<
      string,
      {
        key: string;
        fromUid: string;
        toUid: string;
        fromSpec: GuildSpecies;
        toSpec: GuildSpecies;
        kind: 'synergy' | 'warning';
        labels: string[];
        explanation: string;
      }
    >();

    for (const link of this.planner.spatialLinks()) {
      if (link.fromUid === link.toUid) continue;
      const a = plantByUid.get(link.fromUid);
      const b = plantByUid.get(link.toUid);
      if (!a || !b) continue;
      const specA = SPECIES_BY_ID[a.speciesId];
      const specB = SPECIES_BY_ID[b.speciesId];
      if (!specA || !specB) continue;

      const key = [a.uid, b.uid, link.kind].sort().join(':');
      const existing = groups.get(key);
      if (existing) {
        if (!existing.labels.includes(link.label)) {
          existing.labels.push(link.label);
        }
      } else {
        groups.set(key, {
          key,
          fromUid: a.uid,
          toUid: b.uid,
          fromSpec: specA,
          toSpec: specB,
          kind: link.kind,
          labels: [link.label],
          explanation: '',
        });
      }
    }

    for (const g of groups.values()) {
      g.explanation = this.buildLinkExplanation(g.kind, g.labels);
    }

    return Array.from(groups.values());
  });

  readonly selectedLinkInfo = computed(() => {
    const key = this.selectedLinkKey();
    if (!key) return null;
    return this.groupedLinks().find((g) => g.key === key) ?? null;
  });

  readonly harvestCountInMonth = computed(() => {
    const m = this.planner.activeMonth();
    if (!m) return 0;
    return this.planner.plants().filter((p) => SPECIES_BY_ID[p.speciesId]?.harvestMonths.includes(m))
      .length;
  });

  readonly activeFeedback = computed(() => {
    const dragId = this.draggingUid();
    if (dragId) {
      const p = this.planner.plants().find((item) => item.uid === dragId);
      if (p) {
        return this.planner.evaluatePlacement(p.speciesId, p.x, p.y, p.uid);
      }
    }
    const brushId = this.planner.activeBrushSpeciesId();
    const pos = this.hoverYardPos();
    if (brushId && pos) {
      return this.planner.evaluatePlacement(brushId, pos.x, pos.y);
    }
    return null;
  });

  @ViewChild('viewport', { static: true }) viewportRef!: ElementRef<HTMLDivElement>;

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private controls!: OrbitControls;
  private resizeObserver?: ResizeObserver;
  private animFrameId = 0;

  private groundHitMesh!: THREE.Mesh;
  private topDiscMat!: THREE.MeshStandardMaterial;
  private groundTextureCache = new Map<string, THREE.CanvasTexture>();
  private moveHandleTexture?: THREE.CanvasTexture;
  private pedestalGroup = new THREE.Group();
  private dynamicGroup = new THREE.Group();
  private ghostGroup = new THREE.Group();
  private billboards: BillboardEntry[] = [];
  private interactiveTargets: THREE.Object3D[] = [];
  private linkHitTargets: THREE.Object3D[] = [];
  private linkVisuals: LinkVisualEntry[] = [];

  private textureLoader = new THREE.TextureLoader();
  private textureCache = new Map<string, THREE.Texture>();

  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };
  private initialized = false;

  private get halfW(): number {
    return this.planner.yardWidth * 0.5;
  }

  private get halfH(): number {
    return this.planner.yardHeight * 0.5;
  }

  constructor() {
    effect(() => {
      const plants = this.planner.plants();
      const showSynergies = this.planner.showSynergies();
      const showShade = this.planner.showShade();
      const showLabels = this.planner.showLabels();
      const selectedUid = this.planner.selectedPlantUid();
      const grouped = this.groupedLinks();
      const selectedLink = this.selectedLinkKey();
      const activeMonth = this.planner.activeMonth();
      // Track shape, custom dimensions, and maturity year so scene rebuilds smoothly
      this.planner.plotShape();
      this.planner.customWidth();
      this.planner.customHeight();
      this.planner.maturityYear();

      if (this.initialized) {
        this.rebuildSceneContents(
          plants,
          grouped,
          showSynergies,
          showShade,
          showLabels,
          selectedUid,
          selectedLink,
          activeMonth
        );
      }
    });

    effect(() => {
      const shape = this.planner.plotShape();
      const style = this.planner.groundStyle();
      this.planner.customWidth();
      this.planner.customHeight();
      this.planner.showPath();
      this.planner.showNorthWall();
      if (this.initialized) {
        this.buildTurntablePedestal(shape, style);
      }
    });

    effect(() => {
      const spin = this.autoRotate();
      if (this.controls) {
        this.controls.autoRotate = spin;
      }
    });

    effect(() => {
      const pan = this.panMode();
      if (this.controls) {
        this.controls.mouseButtons = {
          LEFT: pan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE,
          MIDDLE: THREE.MOUSE.DOLLY,
          RIGHT: pan ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN,
        };
        this.controls.touches = {
          ONE: pan ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN,
        };
      }
    });

    effect(() => {
      const brushId = this.planner.activeBrushSpeciesId();
      const pos = this.hoverYardPos();
      const fb = this.activeFeedback();
      if (this.initialized) {
        this.updateGhostPreview(brushId, pos, fb?.status ?? 'ok');
      }
    });
  }

  @HostListener('window:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedLinkKey()) {
      this.selectedLinkKey.set(null);
      return;
    }
    if (this.isFullscreen()) {
      this.exitFullscreen();
    }
  }

  selectPlantFromCard(uid: string): void {
    this.selectedLinkKey.set(null);
    this.planner.selectedPlantUid.set(uid);
  }

  formatHarvestWindow(months: number[]): string {
    if (!months.length) return 'Ornamental / Support';
    const sorted = [...months].sort((a, b) => a - b);
    const first = MONTH_LABELS[sorted[0] - 1] ?? '';
    const last = MONTH_LABELS[sorted[sorted.length - 1] - 1] ?? '';
    const fullMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const fName = fullMonths[sorted[0] - 1] ?? first;
    const lName = fullMonths[sorted[sorted.length - 1] - 1] ?? last;
    return fName === lName ? fName : `${fName}–${lName}`;
  }

  private buildLinkExplanation(kind: 'synergy' | 'warning', labels: string[]): string {
    const text = labels.join(' ').toLowerCase();
    if (kind === 'warning') {
      if (text.includes('digging') || text.includes('feeder roots')) {
        return 'Harvesting root crops disturbs shallow tree feeder roots. Move carrots or potatoes outside the canopy drip line.';
      }
      if (text.includes('trunk')) {
        return 'Crowding a tree trunk traps damp bark and invites rot or rodent damage. Keep a clear mulch collar around the base.';
      }
      if (text.includes('too much shade')) {
        return 'Full-sun crops lose vigor and fruit sweetness under dense canopies. Slide them toward the sunny South edge.';
      }
      if (text.includes('too close') || text.includes('drip line')) {
        return 'Same-layer woody plants compete for light and root space as they mature. Giving them room improves airflow and yields.';
      }
      return 'Adjusting spacing or sun exposure here will keep both plants healthier as the guild matures.';
    }

    const parts: string[] = [];
    if (text.includes('climbs')) {
      parts.push('Sturdy corn stalks serve as a living trellis while climbing beans fix atmospheric nitrogen at the roots.');
    }
    if (text.includes('nitrogen')) {
      parts.push('Symbiotic root-nodule bacteria convert air nitrogen into natural fertilizer shared through soil fungi.');
    }
    if (text.includes('minerals')) {
      parts.push('Deep taproots draw up potassium, calcium, and trace minerals from subsoil to feed neighbors via leaf drop or chop-and-drop.');
    }
    if (text.includes('pests')) {
      parts.push('Aromatic oils mask host scents from pest insects while flowers draw predatory hoverflies, ladybugs, and bees.');
    }
    if (text.includes('living mulch')) {
      parts.push('Broad spreading foliage shades the soil surface, locking in moisture, cooling roots, and suppressing weeds naturally.');
    }
    if (text.includes('northern shade') || text.includes('shelters')) {
      parts.push('Dappled shade on the cool North side prevents leaf scorch and keeps woodland understory plants lush all summer.');
    }
    return parts.slice(0, 2).join(' ');
  }

  toggleFullscreen(): void {
    if (this.isFullscreen()) {
      this.exitFullscreen();
    } else {
      this.isFullscreen.set(true);
      // Opportunistically request native browser fullscreen on Android/Desktop (gracefully ignored on iOS Safari)
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }

  private exitFullscreen(): void {
    this.isFullscreen.set(false);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  monthName(m: number): string {
    return SEASON_MONTHS.find((x) => x.m === m)?.label ?? `Month ${m}`;
  }

  ngAfterViewInit(): void {
    this.initThree();
    this.scene.add(this.pedestalGroup);
    this.scene.add(this.dynamicGroup);
    this.scene.add(this.ghostGroup);
    this.buildTurntablePedestal(this.planner.plotShape(), this.planner.groundStyle());
    this.initialized = true;

    this.rebuildSceneContents(
      this.planner.plants(),
      this.groupedLinks(),
      this.planner.showSynergies(),
      this.planner.showShade(),
      this.planner.showLabels(),
      this.planner.selectedPlantUid(),
      this.selectedLinkKey(),
      this.planner.activeMonth()
    );

    this.animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animFrameId);
    this.resizeObserver?.disconnect();
    this.controls?.dispose();
    this.clearGroup(this.pedestalGroup);
    this.clearGroup(this.dynamicGroup);
    this.clearGroup(this.ghostGroup);
    this.textureCache.forEach((t) => t.dispose());
    this.textureCache.clear();
    this.groundTextureCache.forEach((t) => t.dispose());
    this.groundTextureCache.clear();
    this.moveHandleTexture?.dispose();
    this.renderer?.dispose();
  }

  snapCamera(preset: 'diorama' | 'top'): void {
    if (!this.camera || !this.controls) return;
    this.autoRotate.set(false);
    const isWide = this.planner.plotShape() !== 'circle';
    if (preset === 'top') {
      this.camera.position.set(0, isWide ? 15.8 : 12.8, 0.01);
      this.controls.target.set(0, 0, 0);
    } else {
      this.camera.position.set(0, isWide ? 7.2 : 6.2, isWide ? 12.6 : 9.6);
      this.controls.target.set(0, 0.65, 0);
    }
    this.controls.update();
  }

  onPointerDown(event: PointerEvent): void {
    this.pointerDownPos = { x: event.clientX, y: event.clientY };

    if (!this.planner.activeBrushSpeciesId() && this.planner.selectedPlantUid()) {
      const hitUid = this.raycastPlantTarget(event);
      if (hitUid && hitUid === this.planner.selectedPlantUid()) {
        this.planner.recordSnapshot();
        this.draggingUid.set(hitUid);
        this.controls.enabled = false;
        this.autoRotate.set(false);
        (event.currentTarget as HTMLElement)?.setPointerCapture?.(event.pointerId);
      }
    }
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.initialized) return;

    const dragId = this.draggingUid();
    if (dragId) {
      const hit = this.raycastGround(event);
      if (hit) {
        this.planner.movePlant(dragId, hit.x, hit.y);
      }
      return;
    }

    if (!this.planner.activeBrushSpeciesId()) {
      if (this.hoverYardPos() !== null) this.hoverYardPos.set(null);
      // Do not flicker hover targets while orbiting or panning with a mouse button held
      if (event.buttons !== 0) {
        if (this.hoveredPlantUid()) this.hoveredPlantUid.set(null);
        if (this.hoveredLinkKey()) this.hoveredLinkKey.set(null);
        if (this.hoveringSelected()) this.hoveringSelected.set(false);
        this.applyHoverVisuals();
        this.renderer.domElement.style.cursor = 'grabbing';
        return;
      }

      const picked = this.pickInteractiveTarget(event);
      const selUid = this.planner.selectedPlantUid();
      const nextPlant = picked?.type === 'plant' ? picked.uid : null;
      const nextLink = picked?.type === 'link' ? picked.linkKey : null;

      this.hoveringSelected.set(!!selUid && nextPlant === selUid);
      if (this.hoveredPlantUid() !== nextPlant) {
        this.hoveredPlantUid.set(nextPlant);
      }
      if (this.hoveredLinkKey() !== nextLink) {
        this.hoveredLinkKey.set(nextLink);
      }
      this.applyHoverVisuals();
      this.renderer.domElement.style.cursor = this.viewportCursor();
      return;
    }

    if (this.hoveringSelected()) this.hoveringSelected.set(false);
    if (this.hoveredPlantUid()) this.hoveredPlantUid.set(null);
    if (this.hoveredLinkKey()) this.hoveredLinkKey.set(null);
    this.applyHoverVisuals();
    this.renderer.domElement.style.cursor = 'crosshair';
    const hit = this.raycastGround(event);
    this.hoverYardPos.set(hit);
  }

  onPointerLeave(): void {
    this.hoverYardPos.set(null);
    this.hoveringSelected.set(false);
    this.hoveredPlantUid.set(null);
    this.hoveredLinkKey.set(null);
    this.applyHoverVisuals();
    if (this.renderer) {
      this.renderer.domElement.style.cursor = 'grab';
    }
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.initialized) return;

    if (this.draggingUid()) {
      this.draggingUid.set(null);
      this.controls.enabled = true;
      return;
    }

    const moved = Math.hypot(
      event.clientX - this.pointerDownPos.x,
      event.clientY - this.pointerDownPos.y
    );
    if (moved > 7) return;

    const brushId = this.planner.activeBrushSpeciesId();
    if (brushId) {
      const hit = this.raycastGround(event);
      if (hit) {
        this.planner.placePlant(brushId, hit.x, hit.y, event.shiftKey);
        this.hoverYardPos.set(null);
      }
      return;
    }

    const picked = this.pickInteractiveTarget(event);
    if (picked?.type === 'plant') {
      this.selectedLinkKey.set(null);
      this.planner.selectedPlantUid.set(picked.uid);
      return;
    }

    if (picked?.type === 'link') {
      this.planner.selectedPlantUid.set(null);
      this.selectedLinkKey.set(this.selectedLinkKey() === picked.linkKey ? null : picked.linkKey);
      return;
    }

    this.selectedLinkKey.set(null);
    this.planner.selectedPlantUid.set(null);
  }

  private initThree(): void {
    const container = this.viewportRef.nativeElement;
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 540;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf3efe4);
    this.scene.fog = new THREE.Fog(0xf3efe4, 18, 36);

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    this.camera.position.set(0, 6.2, 9.6);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfffdf5, 0x7c8c6e, 1.05);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff4d9, 0.85);
    sun.position.set(5, 11, 7);
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight(0xd9e8f5, 0.35);
    fill.position.set(-7, 6, -6);
    this.scene.add(fill);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = false; // pan smoothly along the horizontal soil plane
    this.controls.panSpeed = 0.95;
    this.controls.target.set(0, 0.65, 0);
    this.controls.minDistance = 4.0;
    this.controls.maxDistance = 24;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.04;
    this.controls.minPolarAngle = 0.08;
    this.controls.autoRotateSpeed = 0.75;
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN,
    };
    this.controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    this.controls.update();

    this.resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      }
    });
    this.resizeObserver.observe(container);
  }

  private buildTurntablePedestal(shape: PlotShape, style: GroundStyle): void {
    this.clearGroup(this.pedestalGroup);

    const groundTex = this.getGroundTexture(style, shape);
    this.topDiscMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.94,
      metalness: 0.0,
    });

    if (shape === 'circle') {
      const radius = 5.65;
      const topDisc = new THREE.Mesh(new THREE.CircleGeometry(radius, 72), this.topDiscMat);
      topDisc.rotation.x = -Math.PI / 2;
      topDisc.position.y = 0;
      this.pedestalGroup.add(topDisc);
      this.groundHitMesh = topDisc;

      const humus = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius * 0.995, 0.28, 72, 1, false),
        new THREE.MeshStandardMaterial({ color: 0x5c4433, roughness: 0.95 })
      );
      humus.position.y = -0.145;
      this.pedestalGroup.add(humus);

      const subsoil = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.995, radius * 0.97, 0.48, 72, 1, false),
        new THREE.MeshStandardMaterial({ color: 0x8f6949, roughness: 0.95 })
      );
      subsoil.position.y = -0.52;
      this.pedestalGroup.add(subsoil);

      const stone = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.97, radius * 0.94, 0.22, 72, 1, false),
        new THREE.MeshStandardMaterial({ color: 0xa4a99f, roughness: 0.9 })
      );
      stone.position.y = -0.87;
      this.pedestalGroup.add(stone);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.045, 12, 72),
        new THREE.MeshStandardMaterial({ color: 0x7a8f6a, roughness: 0.85 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.01;
      this.pedestalGroup.add(rim);

      const shadowDisc = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 1.06, 64),
        new THREE.MeshBasicMaterial({ color: 0x2c3829, transparent: true, opacity: 0.12 })
      );
      shadowDisc.rotation.x = -Math.PI / 2;
      shadowDisc.position.y = -1.0;
      this.pedestalGroup.add(shadowDisc);
    } else {
      // Rectangular 3D Soil Cross-Section Terrace (Long Row 14x5 or Multi-Guild 14x8)
      const w = this.planner.yardWidth + 0.6;
      const d = this.planner.yardHeight + 0.6;

      const topPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, d), this.topDiscMat);
      topPlane.rotation.x = -Math.PI / 2;
      topPlane.position.y = 0;
      this.pedestalGroup.add(topPlane);
      this.groundHitMesh = topPlane;

      const humus = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.28, d),
        new THREE.MeshStandardMaterial({ color: 0x5c4433, roughness: 0.95 })
      );
      humus.position.y = -0.145;
      this.pedestalGroup.add(humus);

      const subsoil = new THREE.Mesh(
        new THREE.BoxGeometry(w - 0.08, 0.48, d - 0.08),
        new THREE.MeshStandardMaterial({ color: 0x8f6949, roughness: 0.95 })
      );
      subsoil.position.y = -0.52;
      this.pedestalGroup.add(subsoil);

      const stone = new THREE.Mesh(
        new THREE.BoxGeometry(w - 0.22, 0.22, d - 0.22),
        new THREE.MeshStandardMaterial({ color: 0xa4a99f, roughness: 0.9 })
      );
      stone.position.y = -0.87;
      this.pedestalGroup.add(stone);

      // Raised timber garden border rails
      const railMat = new THREE.MeshStandardMaterial({ color: 0x7a6548, roughness: 0.88 });
      const frontRail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.09, 0.08), railMat);
      frontRail.position.set(0, 0.025, d / 2);
      const backRail = frontRail.clone();
      backRail.position.z = -d / 2;
      const leftRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, d + 0.08), railMat);
      leftRail.position.set(-w / 2, 0.025, 0);
      const rightRail = leftRail.clone();
      rightRail.position.x = w / 2;
      this.pedestalGroup.add(frontRail, backRail, leftRail, rightRail);

      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(w + 0.9, d + 0.9),
        new THREE.MeshBasicMaterial({ color: 0x2c3829, transparent: true, opacity: 0.12 })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = -1.0;
      this.pedestalGroup.add(shadowPlane);
    }

    // Optional Stepping-Stone Harvest Access Path (South edge -> center)
    if (this.planner.showPath()) {
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc9c2b2, roughness: 0.92 });
      const steps = shape === 'row' ? 5 : 7;
      const startZ = shape === 'circle' ? 4.8 : this.halfH - 0.15;
      const endZ = shape === 'row' ? -0.4 : 0.6;
      for (let i = 0; i < steps; i++) {
        const t = i / Math.max(1, steps - 1);
        const z = startZ + (endZ - startZ) * t;
        const x = Math.sin(t * Math.PI * 1.1) * 0.55;
        const r = 0.24 + (i % 2) * 0.05;
        const paver = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.06, 0.05, 10), stoneMat);
        paver.position.set(x, 0.025, z);
        paver.scale.set(1.2, 1, 0.85);
        paver.rotation.y = i * 0.6;
        this.pedestalGroup.add(paver);
      }
    }

    // Optional Rustic Timber Windbreak Fence / Sun-Trap Wall along the North Edge
    if (this.planner.showNorthWall()) {
      const postMat = new THREE.MeshStandardMaterial({ color: 0x6f573d, roughness: 0.9 });
      const slatMat = new THREE.MeshStandardMaterial({ color: 0x8a6f50, roughness: 0.88 });
      const fenceWidth = shape === 'circle' ? 7.6 : this.planner.yardWidth + 0.2;
      const fenceZ = shape === 'circle' ? -4.35 : -this.halfH - 0.22;
      const postCount = Math.max(4, Math.round(fenceWidth / 1.8) + 1);

      for (let i = 0; i < postCount; i++) {
        const px = -fenceWidth / 2 + (i / (postCount - 1)) * fenceWidth;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.85, 0.14), postMat);
        post.position.set(px, 0.92, fenceZ);
        this.pedestalGroup.add(post);
      }
      for (const railY of [0.42, 0.96, 1.5]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(fenceWidth, 0.16, 0.06), slatMat);
        rail.position.set(0, railY, fenceZ);
        this.pedestalGroup.add(rail);
      }
    }
  }

  private getGroundTexture(style: GroundStyle, shape: PlotShape): THREE.CanvasTexture {
    const cacheKey = `${style}_${shape}_${this.planner.yardWidth}x${this.planner.yardHeight}`;
    const cached = this.groundTextureCache.get(cacheKey);
    if (cached) return cached;
    const tex = createGroundTexture(style, shape, this.planner.yardWidth, this.planner.yardHeight);
    this.groundTextureCache.set(cacheKey, tex);
    return tex;
  }

  private rebuildSceneContents(
    plants: PlacedPlant[],
    groupedLinks: ReturnType<GuildTurntable3dComponent['groupedLinks']>,
    showSynergies: boolean,
    showShade: boolean,
    showLabels: boolean,
    selectedUid: string | null,
    selectedLinkKey: string | null,
    activeMonth: number | null
  ): void {
    this.clearGroup(this.dynamicGroup);
    this.billboards = [];
    this.interactiveTargets = [];
    this.linkHitTargets = [];
    this.linkVisuals = [];

    const plantByUid = new Map<string, PlacedPlant>();
    for (const p of plants) {
      plantByUid.set(p.uid, p);
    }

    for (const p of plants) {
      const spec = SPECIES_BY_ID[p.speciesId];
      if (!spec) continue;
      const wx = p.x - this.halfW;
      const wz = p.y - this.halfH;

      if (spec.layer <= 2) {
        const dripRing = new THREE.Mesh(
          new THREE.RingGeometry(spec.radiusMeters * 0.78, spec.radiusMeters * 1.18, 56),
          new THREE.MeshBasicMaterial({
            color: 0x2b82c9,
            transparent: true,
            opacity: 0.16,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        dripRing.rotation.x = -Math.PI / 2;
        dripRing.position.set(wx, 0.012, wz);
        this.dynamicGroup.add(dripRing);

        const dripOutline = new THREE.Mesh(
          new THREE.RingGeometry(spec.radiusMeters - 0.022, spec.radiusMeters + 0.022, 56),
          new THREE.MeshBasicMaterial({
            color: 0x1e6bb8,
            transparent: true,
            opacity: 0.52,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        dripOutline.rotation.x = -Math.PI / 2;
        dripOutline.position.set(wx, 0.015, wz);
        this.dynamicGroup.add(dripOutline);

        const trunkCollar = new THREE.Mesh(
          new THREE.RingGeometry(0.56, 0.61, 40),
          new THREE.MeshBasicMaterial({
            color: 0xc2593f,
            transparent: true,
            opacity: 0.35,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        trunkCollar.rotation.x = -Math.PI / 2;
        trunkCollar.position.set(wx, 0.016, wz);
        this.dynamicGroup.add(trunkCollar);

        this.addUndergroundRoots(wx, wz, spec.radiusMeters);
      }

      if (showShade && spec.castsShade) {
        const mScale = this.planner.getMaturityScale(spec.layer);
        const shadeR = spec.radiusMeters * mScale;
        const shadeGeo = new THREE.CircleGeometry(shadeR * 0.95, 40);
        const shadeMat = new THREE.MeshBasicMaterial({
          color: 0x1f3347,
          transparent: true,
          opacity: 0.3,
          depthWrite: false,
        });
        const shadeMesh = new THREE.Mesh(shadeGeo, shadeMat);
        shadeMesh.rotation.x = -Math.PI / 2;
        shadeMesh.scale.set(1, 1.25, 1);
        shadeMesh.position.set(wx, 0.01, wz - shadeR * 0.72);
        this.dynamicGroup.add(shadeMesh);
      }
    }

    for (const p of plants) {
      const spec = SPECIES_BY_ID[p.speciesId];
      if (!spec) continue;
      const wx = p.x - this.halfW;
      const wz = p.y - this.halfH;
      const isSelected = p.uid === selectedUid;
      const isInHarvest = activeMonth !== null && spec.harvestMonths.includes(activeMonth);
      const isSeasonDimmed = activeMonth !== null && !isInHarvest;
      const height = this.getBillboardHeight(spec) * this.planner.getMaturityScale(spec.layer);

      const group = new THREE.Group();
      group.position.set(wx, 0, wz);

      const contactShadow = new THREE.Mesh(
        new THREE.CircleGeometry(Math.max(0.28, height * 0.24), 28),
        new THREE.MeshBasicMaterial({
          color: 0x263826,
          transparent: true,
          opacity: isSeasonDimmed ? 0.08 : 0.18,
          depthWrite: false,
        })
      );
      contactShadow.rotation.x = -Math.PI / 2;
      contactShadow.position.y = 0.009;
      group.add(contactShadow);

      // Golden harvest ring when scrubbing through months
      if (isInHarvest) {
        const harvestRing = new THREE.Mesh(
          new THREE.RingGeometry(Math.max(0.32, height * 0.25), Math.max(0.48, height * 0.34), 36),
          new THREE.MeshBasicMaterial({
            color: 0xd99b26,
            transparent: true,
            opacity: 0.85,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        harvestRing.rotation.x = -Math.PI / 2;
        harvestRing.position.y = 0.02;
        group.add(harvestRing);
      }

      // Clear interactive Move-Handle Base Pad for the selected plant
      if (isSelected) {
        const padRadius = Math.max(0.56, Math.min(0.95, height * 0.34));
        const movePad = new THREE.Mesh(
          new THREE.CircleGeometry(padRadius, 40),
          new THREE.MeshBasicMaterial({
            map: this.getMoveHandleTexture(),
            transparent: true,
            opacity: 0.96,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        movePad.rotation.x = -Math.PI / 2;
        movePad.position.y = 0.026;
        movePad.userData['uid'] = p.uid;
        movePad.userData['isPriorityTarget'] = true;
        group.add(movePad);
        this.interactiveTargets.push(movePad);
      }

      const tex = this.getSpeciesTexture(spec.id);
      const cardMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: isSeasonDimmed ? 0.36 : 1.0,
        alphaTest: isSeasonDimmed ? 0.05 : 0.18,
        side: THREE.DoubleSide,
      });
      const cardGeo = new THREE.PlaneGeometry(height, height);
      const card = new THREE.Mesh(cardGeo, cardMat);
      card.position.y = height * 0.5;
      card.userData['uid'] = p.uid;
      card.userData['isPlantCard'] = true;
      group.add(card);
      this.interactiveTargets.push(card);

      const labelText = isInHarvest ? `✦ ${spec.name}` : spec.name;
      const baseLabelVisible = showLabels || isSelected;
      const baseLabelOpacity = isSeasonDimmed ? 0.35 : 1.0;
      const label = this.createLabelSprite(labelText, isSelected, isInHarvest, isSeasonDimmed);
      label.position.y = height + 0.26;
      label.visible = baseLabelVisible;
      label.userData['uid'] = p.uid;
      label.userData['isPriorityTarget'] = true;
      group.add(label);
      if (baseLabelVisible) {
        this.interactiveTargets.push(label);
      }

      this.dynamicGroup.add(group);
      this.billboards.push({
        uid: p.uid,
        group,
        card,
        label,
        isSelected,
        baseLabelVisible,
        baseLabelOpacity,
        worldX: wx,
        worldZ: wz,
      });
    }

    if (showSynergies) {
      for (const link of groupedLinks) {
        const a = plantByUid.get(link.fromUid);
        const b = plantByUid.get(link.toUid);
        if (!a || !b || a.uid === b.uid) continue;

        const isSelectedArc = link.key === selectedLinkKey;
        const ax = a.x - this.halfW;
        const az = a.y - this.halfH;
        const bx = b.x - this.halfW;
        const bz = b.y - this.halfH;
        const dist = Math.hypot(bx - ax, bz - az);

        const start = new THREE.Vector3(ax, 0.25, az);
        const end = new THREE.Vector3(bx, 0.25, bz);
        const mid = new THREE.Vector3(
          (ax + bx) * 0.5,
          Math.min(2.1, 0.45 + dist * 0.28),
          (az + bz) * 0.5
        );

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const radius = isSelectedArc ? 0.038 : link.kind === 'warning' ? 0.024 : 0.02;
        const tubeGeo = new THREE.TubeGeometry(curve, 24, radius, 6, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color:
            link.kind === 'warning'
              ? isSelectedArc
                ? 0xef4444
                : 0xd94848
              : isSelectedArc
              ? 0x10b981
              : 0x1b8a52,
          transparent: true,
          opacity: isSelectedArc
            ? 0.98
            : selectedLinkKey
            ? 0.32
            : link.kind === 'warning'
            ? 0.85
            : 0.68,
        });
        const tube = new THREE.Mesh(tubeGeo, tubeMat);
        this.dynamicGroup.add(tube);

        // Visible glowing midpoint orb so users immediately see where to click/tap
        const apex = curve.getPoint(0.5);
        const beadMat = new THREE.MeshBasicMaterial({
          color: link.kind === 'warning' ? 0xef4444 : 0x16a34a,
          transparent: true,
          opacity: isSelectedArc ? 1.0 : selectedLinkKey ? 0.35 : 0.92,
        });
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), beadMat);
        bead.position.copy(apex);
        this.dynamicGroup.add(bead);

        const haloMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: isSelectedArc ? 0.65 : selectedLinkKey ? 0.14 : 0.38,
          depthWrite: false,
        });
        const halo = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 14), haloMat);
        halo.position.copy(apex);
        this.dynamicGroup.add(halo);

        this.linkVisuals.push({
          key: link.key,
          kind: link.kind,
          tube,
          tubeMat,
          bead,
          beadMat,
          halo,
          haloMat,
        });

        // Make only the midpoint orb clickable so arcs never steal clicks from plants
        const hitMat = new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const hitOrb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), hitMat);
        hitOrb.position.copy(apex);
        hitOrb.userData['linkKey'] = link.key;
        hitOrb.userData['isBead'] = true;
        this.dynamicGroup.add(hitOrb);
        this.linkHitTargets.push(hitOrb);
      }
    }

    this.applyHoverVisuals();
  }

  private addUndergroundRoots(wx: number, wz: number, spread: number): void {
    const rootMat = new THREE.MeshBasicMaterial({
      color: 0xc99c62,
      transparent: true,
      opacity: 0.42,
    });
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + 0.4;
      const rEnd = Math.min(spread * 0.85, 1.5);
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(wx, -0.05, wz),
        new THREE.Vector3(wx + Math.cos(ang) * rEnd * 0.5, -0.35, wz + Math.sin(ang) * rEnd * 0.5),
        new THREE.Vector3(wx + Math.cos(ang) * rEnd, -0.62, wz + Math.sin(ang) * rEnd)
      );
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.018, 5, false), rootMat);
      this.dynamicGroup.add(tube);
    }
  }

  private updateGhostPreview(
    brushId: string | null,
    pos: { x: number; y: number } | null,
    status: 'great' | 'ok' | 'warning'
  ): void {
    this.clearGroup(this.ghostGroup);
    if (!brushId || !pos) return;
    const spec = SPECIES_BY_ID[brushId];
    if (!spec) return;

    const wx = pos.x - this.halfW;
    const wz = pos.y - this.halfH;
    const height = this.getBillboardHeight(spec);
    const ringColor = status === 'great' ? 0x16a34a : status === 'warning' ? 0xdc2626 : 0x2563eb;

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(Math.max(0.28, spec.radiusMeters * 0.55), Math.max(0.35, spec.radiusMeters * 0.62), 36),
      new THREE.MeshBasicMaterial({
        color: ringColor,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(wx, 0.025, wz);
    this.ghostGroup.add(ring);

    const tex = this.getSpeciesTexture(spec.id);
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(height, height),
      new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.62,
        alphaTest: 0.15,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    card.position.set(wx, height * 0.5, wz);
    card.userData['isGhostCard'] = true;
    this.ghostGroup.add(card);
  }

  private getBillboardHeight(spec: GuildSpecies): number {
    switch (spec.layer) {
      case 1:
        return 3.4;
      case 2:
        return 2.35;
      case 3:
        return 1.75;
      case 7:
        return 2.25;
      case 4:
        return 1.05;
      default:
        return 0.72;
    }
  }

  private getSpeciesTexture(speciesId: string): THREE.Texture {
    const cached = this.textureCache.get(speciesId);
    if (cached) return cached;
    const tex = this.textureLoader.load(`assets/side/${speciesId}.png`);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    this.textureCache.set(speciesId, tex);
    return tex;
  }

  private createLabelSprite(
    text: string,
    selected: boolean,
    inHarvest = false,
    dimmed = false
  ): THREE.Sprite {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const font = '600 28px system-ui, -apple-system, sans-serif';
    ctx.font = font;
    const textW = Math.ceil(ctx.measureText(text).width);
    const padX = 22;
    const w = Math.max(96, textW + padX * 2);
    const h = 48;
    canvas.width = w;
    canvas.height = h;

    ctx.font = font;
    ctx.fillStyle = selected
      ? '#14261c'
      : inHarvest
      ? '#fff8e6'
      : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = selected ? '#1b6b43' : inHarvest ? '#d99b26' : '#c6d4ca';
    ctx.lineWidth = 3;

    const r = 22;
    ctx.beginPath();
    ctx.moveTo(r, 2);
    ctx.lineTo(w - r, 2);
    ctx.quadraticCurveTo(w - 2, 2, w - 2, r);
    ctx.lineTo(w - 2, h - r);
    ctx.quadraticCurveTo(w - 2, h - 2, w - r, h - 2);
    ctx.lineTo(r, h - 2);
    ctx.quadraticCurveTo(2, h - 2, 2, h - r);
    ctx.lineTo(2, r);
    ctx.quadraticCurveTo(2, 2, r, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = selected ? '#ffffff' : inHarvest ? '#8a5808' : '#14261c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 1);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity: dimmed ? 0.35 : 1.0,
      depthTest: !selected,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.renderOrder = selected ? 999 : 0;
    const scaleY = 0.28;
    sprite.scale.set((w / h) * scaleY, scaleY, 1);
    return sprite;
  }

  private getMoveHandleTexture(): THREE.CanvasTexture {
    if (!this.moveHandleTexture) {
      this.moveHandleTexture = createMoveHandleTexture();
    }
    return this.moveHandleTexture;
  }

  private applyHoverVisuals(): void {
    const hoveredPlant = this.hoveredPlantUid();
    const hoveredLink = this.hoveredLinkKey();
    const selectedLink = this.selectedLinkKey();

    for (const b of this.billboards) {
      if (!b.label) continue;
      const isHovered = b.uid === hoveredPlant;
      const bringToFront = isHovered || b.isSelected;
      b.label.visible = b.baseLabelVisible || isHovered;
      b.label.renderOrder = bringToFront ? 999 : 0;
      const mat = b.label.material as THREE.SpriteMaterial;
      mat.depthTest = !bringToFront;
      if (isHovered) {
        mat.opacity = 1.0;
        mat.color.setHex(b.isSelected ? 0xffffff : 0xd3f5e0);
      } else {
        mat.opacity = b.baseLabelOpacity;
        mat.color.setHex(0xffffff);
      }
    }

    for (const lv of this.linkVisuals) {
      const isSelected = lv.key === selectedLink;
      const isHovered = lv.key === hoveredLink;
      const isWarning = lv.kind === 'warning';

      if (isSelected || isHovered) {
        lv.tubeMat.color.setHex(isWarning ? 0xf87171 : 0x22c55e);
        lv.tubeMat.opacity = 0.98;
        lv.beadMat.color.setHex(isWarning ? 0xff4d4d : 0x10b981);
        lv.beadMat.opacity = 1.0;
        lv.haloMat.opacity = isHovered ? 0.85 : 0.65;
      } else {
        lv.tubeMat.color.setHex(isWarning ? 0xd94848 : 0x1b8a52);
        lv.tubeMat.opacity = selectedLink ? 0.32 : isWarning ? 0.85 : 0.68;
        lv.beadMat.color.setHex(isWarning ? 0xef4444 : 0x16a34a);
        lv.beadMat.opacity = selectedLink ? 0.35 : 0.92;
        lv.haloMat.opacity = selectedLink ? 0.14 : 0.38;
      }
    }
  }

  private pickInteractiveTarget(
    event: PointerEvent
  ): { type: 'plant'; uid: string } | { type: 'link'; linkKey: string } | null {
    this.updatePointerNdc(event);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    // 1. Find closest valid plant hit (ignoring hidden labels & empty transparent margins of billboard squares)
    let bestPlant: { uid: string; distance: number; isPriority: boolean } | null = null;
    const plantHits = this.raycaster.intersectObjects(this.interactiveTargets, false);
    for (const hit of plantHits) {
      if (!hit.object.visible) continue;
      const uid = hit.object.userData['uid'] as string | undefined;
      if (!uid) continue;
      if (hit.object.userData['isPlantCard'] && hit.uv) {
        if (hit.uv.x < 0.2 || hit.uv.x > 0.8 || hit.uv.y < 0.04 || hit.uv.y > 0.94) {
          continue;
        }
      }
      bestPlant = {
        uid,
        distance: hit.distance,
        isPriority: !!hit.object.userData['isPriorityTarget'],
      };
      break;
    }

    // 2. Find closest synergy/warning orb hit
    let bestLink: { linkKey: string; distance: number; isBead: boolean } | null = null;
    if (this.planner.showSynergies() && this.linkHitTargets.length > 0) {
      const linkHits = this.raycaster.intersectObjects(this.linkHitTargets, false);
      if (linkHits.length > 0) {
        const hit = linkHits[0];
        const linkKey = hit.object.userData['linkKey'] as string | undefined;
        if (linkKey) {
          bestLink = {
            linkKey,
            distance: hit.distance,
            isBead: !!hit.object.userData['isBead'],
          };
        }
      }
    }

    if (bestPlant && bestLink) {
      if (bestPlant.isPriority) return { type: 'plant', uid: bestPlant.uid };
      if (bestLink.isBead) return { type: 'link', linkKey: bestLink.linkKey };
      return bestLink.distance <= bestPlant.distance + 0.75
        ? { type: 'link', linkKey: bestLink.linkKey }
        : { type: 'plant', uid: bestPlant.uid };
    }
    if (bestLink) return { type: 'link', linkKey: bestLink.linkKey };
    if (bestPlant) return { type: 'plant', uid: bestPlant.uid };
    return null;
  }

  private raycastPlantTarget(event: PointerEvent): string | null {
    this.updatePointerNdc(event);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveTargets, false);
    for (const hit of hits) {
      if (!hit.object.visible) continue;
      const uid = hit.object.userData['uid'] as string | undefined;
      if (!uid) continue;
      if (hit.object.userData['isPlantCard'] && hit.uv) {
        if (hit.uv.x < 0.2 || hit.uv.x > 0.8 || hit.uv.y < 0.04 || hit.uv.y > 0.94) {
          continue;
        }
      }
      return uid;
    }
    return null;
  }

  private raycastGround(event: PointerEvent): { x: number; y: number } | null {
    this.updatePointerNdc(event);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.groundHitMesh, false);
    if (hits.length === 0) return null;
    const pt = hits[0].point;
    const yardX = Math.max(0.5, Math.min(this.planner.yardWidth - 0.5, pt.x + this.halfW));
    const yardY = Math.max(0.5, Math.min(this.planner.yardHeight - 0.5, pt.z + this.halfH));
    return { x: yardX, y: yardY };
  }

  private updatePointerNdc(event: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      child.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) {
          mat.forEach((m) => m.dispose());
        } else if (mat) {
          if (obj instanceof THREE.Sprite && (mat as THREE.SpriteMaterial).map) {
            (mat as THREE.SpriteMaterial).map?.dispose();
          }
          mat.dispose();
        }
      });
    }
  }

  private animate = (): void => {
    this.animFrameId = requestAnimationFrame(this.animate);
    this.controls.update();

    // Keep panned camera target within the garden bed footprint
    const maxX = this.halfW + 0.5;
    const maxZ = this.halfH + 0.5;
    const tx = Math.max(-maxX, Math.min(maxX, this.controls.target.x));
    const tz = Math.max(-maxZ, Math.min(maxZ, this.controls.target.z));
    if (tx !== this.controls.target.x || tz !== this.controls.target.z) {
      const dx = tx - this.controls.target.x;
      const dz = tz - this.controls.target.z;
      this.controls.target.x = tx;
      this.controls.target.z = tz;
      this.camera.position.x += dx;
      this.camera.position.z += dz;
    }

    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;
    for (const b of this.billboards) {
      b.card.rotation.y = Math.atan2(camX - b.worldX, camZ - b.worldZ);
    }
    for (const child of this.ghostGroup.children) {
      if (child.userData['isGhostCard']) {
        child.rotation.y = Math.atan2(camX - child.position.x, camZ - child.position.z);
      }
    }

    this.renderer.render(this.scene, this.camera);
  };
}
