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
  GROUND_META,
  GroundStyle,
  GuildSpecies,
  PLOT_SHAPE_META,
  PlacedPlant,
  PlotShape,
  SPECIES_BY_ID,
} from '../../data/guild-species';

interface BillboardEntry {
  uid: string;
  group: THREE.Group;
  card: THREE.Mesh;
  label: THREE.Sprite | null;
  worldX: number;
  worldZ: number;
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
            (click)="autoRotate.set(!autoRotate())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              autoRotate()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
          >
            ⟳ Spin
          </button>
          <button
            type="button"
            (click)="snapCamera('diorama')"
            class="px-2 py-1 rounded-lg font-medium border bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5] transition-colors text-[11px]"
          >
            3/4
          </button>
          <button
            type="button"
            (click)="snapCamera('top')"
            class="px-2 py-1 rounded-lg font-medium border bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5] transition-colors text-[11px]"
          >
            Top
          </button>
          <button
            type="button"
            (click)="planner.showShade.set(!planner.showShade())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              planner.showShade()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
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
                : 'bg-white text-[#56695d] border-[#dce4de]'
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
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
            title="Show or hide plant name labels (selected plant always shows its label)"
          >
            Labels
          </button>
          <button
            type="button"
            (click)="planner.showPath.set(!planner.showPath())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              planner.showPath()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
            title="Show a stepping-stone harvest access path"
          >
            Path
          </button>
          <button
            type="button"
            (click)="planner.showNorthWall.set(!planner.showNorthWall())"
            class="px-2 py-1 rounded-lg font-medium border transition-colors text-[11px]"
            [class]="
              planner.showNorthWall()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
            title="Show a timber windbreak fence/wall along the North edge"
          >
            Wall
          </button>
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
              Drag to orbit · Right-drag or ✋ Pan to slide across wide beds · Tap a plant to move it.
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
          [class.cursor-crosshair]="!!planner.activeBrushSpeciesId()"
          [class.cursor-grabbing]="!!draggingUid()"
          [class.cursor-move]="!planner.activeBrushSpeciesId() && !draggingUid() && hoveringSelected()"
          [class.cursor-grab]="!planner.activeBrushSpeciesId() && !draggingUid() && !hoveringSelected()"
          (pointerdown)="onPointerDown($event)"
          (pointermove)="onPointerMove($event)"
          (pointerup)="onPointerUp($event)"
          (pointercancel)="onPointerUp($event)"
          (pointerleave)="onPointerLeave()"
        ></div>

        <!-- Floating Placement Hint Pill directly above the mouse/touch cursor -->
        @if (activeFeedback(); as fb) {
          @if (cursorLocalPos(); as cur) {
            <div
              class="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full px-3 py-1.5 rounded-xl border shadow-lg text-xs font-semibold max-w-[280px] sm:max-w-[340px] leading-snug backdrop-blur-md transition-colors"
              [style.left.px]="cur.x"
              [style.top.px]="cur.y"
              [class]="
                fb.status === 'great'
                  ? 'bg-[#e6f7ec]/95 border-[#86d1a0] text-[#14532d]'
                  : fb.status === 'warning'
                  ? 'bg-[#fdecec]/95 border-[#eb9b9b] text-[#8a2323]'
                  : 'bg-white/95 border-[#bfd4ee] text-[#1d4273]'
              "
            >
              {{ fb.headline }}
            </div>
          }
        }

        <!-- Score Badge -->
        <div class="pointer-events-none absolute top-2.5 right-2.5 flex items-center gap-1.5 text-[11px]">
          <span class="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#dce4de] text-[#1b6b43] font-mono font-bold shadow-sm">
            Score {{ planner.guildScore() }}/100
          </span>
        </div>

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

      <!-- Plot Shape, Ground Surface & Season Harvest Scrubber Bar -->
      <div class="px-3 py-2 border-t border-[#e5ebe6] bg-[#f8faf8] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <!-- Plot Shape Switcher -->
        <div class="flex items-center gap-1 overflow-x-auto">
          <span class="font-mono text-[10px] uppercase tracking-wider text-[#56695d] font-semibold shrink-0">
            Shape:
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

        <!-- Ground Mulch / Soil Texture Switcher -->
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

        <!-- Growth / Maturity Time Slider -->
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

        <!-- Harvest Month Scrubber -->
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
  readonly draggingUid = signal<string | null>(null);
  readonly hoveringSelected = signal(false);
  readonly cursorLocalPos = signal<{ x: number; y: number } | null>(null);
  private readonly hoverYardPos = signal<{ x: number; y: number } | null>(null);

  readonly selectedSpec = computed(() => {
    const plant = this.planner.selectedPlant();
    if (!plant) return null;
    const spec = SPECIES_BY_ID[plant.speciesId];
    return spec ? { plant, spec } : null;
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
      const links = this.planner.spatialLinks();
      const activeMonth = this.planner.activeMonth();
      // Track shape, custom dimensions, and maturity year so scene rebuilds smoothly
      this.planner.plotShape();
      this.planner.customWidth();
      this.planner.customHeight();
      this.planner.maturityYear();

      if (this.initialized) {
        this.rebuildSceneContents(
          plants,
          links,
          showSynergies,
          showShade,
          showLabels,
          selectedUid,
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
    if (this.isFullscreen()) {
      this.exitFullscreen();
    }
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
      this.planner.spatialLinks(),
      this.planner.showSynergies(),
      this.planner.showShade(),
      this.planner.showLabels(),
      this.planner.selectedPlantUid(),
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
      this.updateCursorLocalPos(event);
      const hit = this.raycastGround(event);
      if (hit) {
        this.planner.movePlant(dragId, hit.x, hit.y);
      }
      return;
    }

    if (!this.planner.activeBrushSpeciesId()) {
      if (this.hoverYardPos() !== null) this.hoverYardPos.set(null);
      if (this.cursorLocalPos() !== null) this.cursorLocalPos.set(null);
      const selUid = this.planner.selectedPlantUid();
      if (selUid) {
        const hitUid = this.raycastPlantTarget(event);
        this.hoveringSelected.set(hitUid === selUid);
      } else if (this.hoveringSelected()) {
        this.hoveringSelected.set(false);
      }
      return;
    }
    if (this.hoveringSelected()) this.hoveringSelected.set(false);
    this.updateCursorLocalPos(event);
    const hit = this.raycastGround(event);
    this.hoverYardPos.set(hit);
  }

  private updateCursorLocalPos(event: PointerEvent): void {
    const rect = this.viewportRef.nativeElement.getBoundingClientRect();
    const rawX = event.clientX - rect.left;
    const rawY = event.clientY - rect.top - 18;
    // Clamp so tooltip never clips past left/right/top edges of the 3D viewport
    const x = Math.max(150, Math.min(rect.width - 150, rawX));
    const y = Math.max(46, Math.min(rect.height - 16, rawY));
    this.cursorLocalPos.set({ x, y });
  }

  onPointerLeave(): void {
    this.hoverYardPos.set(null);
    this.cursorLocalPos.set(null);
    this.hoveringSelected.set(false);
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.initialized) return;

    if (this.draggingUid()) {
      this.draggingUid.set(null);
      this.cursorLocalPos.set(null);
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
        if (!event.shiftKey) {
          this.cursorLocalPos.set(null);
        }
      }
      return;
    }

    const hitUid = this.raycastPlantTarget(event);
    this.planner.selectedPlantUid.set(hitUid);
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

    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const cx = size / 2;
    const cy = size / 2;

    // Deterministic pseudo-random generator for organic repeatable brush texture
    let seed = style === 'woodchips' ? 11 : style === 'meadow' ? 29 : style === 'humus' ? 47 : 73;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    // 1. Base watercolor radial wash
    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.52);
    if (style === 'woodchips') {
      grad.addColorStop(0, '#e3d4bc');
      grad.addColorStop(0.55, '#d5c1a3');
      grad.addColorStop(1, '#c3ad8c');
    } else if (style === 'meadow') {
      grad.addColorStop(0, '#e2edd4');
      grad.addColorStop(0.55, '#d3e3c1');
      grad.addColorStop(1, '#bdd3a7');
    } else if (style === 'humus') {
      grad.addColorStop(0, '#c8bcab');
      grad.addColorStop(0.55, '#b6a591');
      grad.addColorStop(1, '#9d8a74');
    } else {
      // gravel
      grad.addColorStop(0, '#efe8d8');
      grad.addColorStop(0.55, '#e3d9c5');
      grad.addColorStop(1, '#d3c5ad');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // 2. Soft painterly watercolor washes
    for (let i = 0; i < 48; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * (size * 0.46);
      const bx = cx + Math.cos(ang) * dist;
      const by = cy + Math.sin(ang) * dist;
      const br = 38 + rand() * 90;
      const bGrad = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      if (style === 'woodchips') {
        bGrad.addColorStop(0, i % 2 === 0 ? 'rgba(148, 108, 66, 0.12)' : 'rgba(232, 212, 178, 0.14)');
      } else if (style === 'meadow') {
        bGrad.addColorStop(0, i % 2 === 0 ? 'rgba(116, 158, 96, 0.13)' : 'rgba(232, 224, 176, 0.13)');
      } else if (style === 'humus') {
        bGrad.addColorStop(0, i % 2 === 0 ? 'rgba(92, 68, 48, 0.16)' : 'rgba(110, 128, 92, 0.11)');
      } else {
        bGrad.addColorStop(0, i % 2 === 0 ? 'rgba(186, 156, 118, 0.13)' : 'rgba(255, 248, 232, 0.16)');
      }
      bGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Fine-grained, densely packed tiled watercolor surface pattern (256x256 tile -> 16x across disc)
    const tileSize = 256;
    const tile = document.createElement('canvas');
    tile.width = tileSize;
    tile.height = tileSize;
    const tctx = tile.getContext('2d')!;

    // Helper to draw wrapped across tile edges for seamless tiling
    const drawWrapped = (x: number, y: number, drawFn: (ox: number, oy: number) => void) => {
      for (const dx of [-tileSize, 0, tileSize]) {
        for (const dy of [-tileSize, 0, tileSize]) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= -16 && nx <= tileSize + 16 && ny >= -16 && ny <= tileSize + 16) {
            drawFn(nx, ny);
          }
        }
      }
    };

    if (style === 'woodchips') {
      const chipColors = ['#b99468', '#a67f53', '#caa97e', '#8e6b47', '#d8be96', '#7d5f41', '#c19f74'];
      for (let i = 0; i < 620; i++) {
        const x = rand() * tileSize;
        const y = rand() * tileSize;
        const cw = 3.5 + rand() * 5.8;
        const ch = 1.6 + rand() * 2.4;
        const rot = rand() * Math.PI;
        const color = chipColors[Math.floor(rand() * chipColors.length)];
        const alpha = 0.42 + rand() * 0.36;
        drawWrapped(x, y, (ox, oy) => {
          tctx.save();
          tctx.translate(ox, oy);
          tctx.rotate(rot);
          tctx.fillStyle = color;
          tctx.globalAlpha = alpha;
          tctx.beginPath();
          tctx.roundRect(-cw / 2, -ch / 2, cw, ch, 1);
          tctx.fill();
          tctx.strokeStyle = 'rgba(72, 48, 28, 0.28)';
          tctx.lineWidth = 0.55;
          tctx.stroke();
          tctx.restore();
        });
      }
    } else if (style === 'meadow') {
      for (let i = 0; i < 520; i++) {
        const x = rand() * tileSize;
        const y = rand() * tileSize;
        const h1 = 4 + rand() * 4.5;
        const lean = (rand() - 0.5) * 3;
        const stroke =
          i % 3 === 0
            ? 'rgba(74, 114, 60, 0.40)'
            : i % 3 === 1
            ? 'rgba(104, 146, 78, 0.36)'
            : 'rgba(132, 168, 94, 0.34)';
        drawWrapped(x, y, (ox, oy) => {
          tctx.strokeStyle = stroke;
          tctx.lineWidth = 0.9;
          for (let b = -1; b <= 1; b++) {
            tctx.beginPath();
            tctx.moveTo(ox, oy);
            tctx.quadraticCurveTo(ox + b * 1.6, oy - h1 * 0.55, ox + b * 2.6 + lean, oy - h1);
            tctx.stroke();
          }
        });
      }
      // Tiny clover & wildflower dots
      for (let i = 0; i < 75; i++) {
        const x = rand() * tileSize;
        const y = rand() * tileSize;
        const r = 0.9 + rand() * 1.1;
        const fill = i % 4 === 0 ? 'rgba(244, 210, 102, 0.72)' : 'rgba(255, 253, 244, 0.78)';
        drawWrapped(x, y, (ox, oy) => {
          tctx.fillStyle = fill;
          tctx.beginPath();
          tctx.arc(ox, oy, r, 0, Math.PI * 2);
          tctx.fill();
        });
      }
    } else if (style === 'humus') {
      for (let i = 0; i < 950; i++) {
        const x = rand() * tileSize;
        const y = rand() * tileSize;
        const r = 0.7 + rand() * 1.7;
        const fill =
          i % 3 === 0
            ? 'rgba(66, 46, 32, 0.38)'
            : i % 3 === 1
            ? 'rgba(98, 72, 48, 0.32)'
            : 'rgba(154, 134, 108, 0.28)';
        drawWrapped(x, y, (ox, oy) => {
          tctx.fillStyle = fill;
          tctx.beginPath();
          tctx.arc(ox, oy, r, 0, Math.PI * 2);
          tctx.fill();
        });
      }
      // Fine fallen leaf bits
      for (let i = 0; i < 120; i++) {
        const x = rand() * tileSize;
        const y = rand() * tileSize;
        const rx = 2.6 + rand() * 2.6;
        const ry = 1.2 + rand() * 1.3;
        const rot = rand() * Math.PI * 2;
        const fill = i % 2 === 0 ? 'rgba(142, 96, 54, 0.36)' : 'rgba(108, 128, 76, 0.32)';
        drawWrapped(x, y, (ox, oy) => {
          tctx.save();
          tctx.translate(ox, oy);
          tctx.rotate(rot);
          tctx.fillStyle = fill;
          tctx.beginPath();
          tctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          tctx.fill();
          tctx.restore();
        });
      }
    } else {
      // Fine crushed Mediterranean limestone & terracotta gravel
      const pebbleColors = ['#dfd4be', '#cfc1a6', '#c5ae8d', '#ebe3d3', '#b89f7d', '#c9997b'];
      for (let i = 0; i < 720; i++) {
        const x = rand() * tileSize;
        const y = rand() * tileSize;
        const rx = 1.3 + rand() * 2.4;
        const ry = 1.0 + rand() * 1.9;
        const rot = rand() * Math.PI;
        const color = pebbleColors[Math.floor(rand() * pebbleColors.length)];
        const alpha = 0.58 + rand() * 0.32;
        drawWrapped(x, y, (ox, oy) => {
          tctx.save();
          tctx.translate(ox, oy);
          tctx.rotate(rot);
          tctx.fillStyle = color;
          tctx.globalAlpha = alpha;
          tctx.beginPath();
          tctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          tctx.fill();
          tctx.strokeStyle = 'rgba(98, 80, 56, 0.28)';
          tctx.lineWidth = 0.5;
          tctx.stroke();
          tctx.restore();
        });
      }
    }

    const pattern = ctx.createPattern(tile, 'repeat');
    if (pattern) {
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, size, size);
    }

    // 4. Subtle meter guides (concentric rings for Circle, 1m grid for Row / Multi-Guild) & compass markings
    const guideStroke =
      style === 'humus' ? 'rgba(255, 250, 240, 0.22)' : 'rgba(54, 78, 56, 0.20)';
    ctx.strokeStyle = guideStroke;
    ctx.lineWidth = 1.5;

    if (shape === 'circle') {
      const pxPerMeter = size / (5.65 * 2);
      for (let m = 1; m <= 5; m++) {
        ctx.setLineDash(m === 2 || m === 4 ? [] : [8, 8]);
        ctx.beginPath();
        ctx.arc(cx, cy, m * pxPerMeter, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(cx, 36);
      ctx.lineTo(cx, size - 36);
      ctx.moveTo(36, cy);
      ctx.lineTo(size - 36, cy);
      ctx.stroke();
    } else {
      const cols = this.planner.yardWidth;
      const rows = this.planner.yardHeight;
      const stepX = size / (cols + 0.6);
      const stepY = size / (rows + 0.6);
      for (let c = 1; c < cols; c++) {
        const gx = (c + 0.3) * stepX;
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, size);
        ctx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const gy = (r + 0.3) * stepY;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(size, gy);
        ctx.stroke();
      }
    }

    ctx.fillStyle = style === 'humus' ? 'rgba(255, 250, 240, 0.72)' : 'rgba(34, 62, 44, 0.62)';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N · COOL SHADE', cx, 42);
    ctx.fillText('S · FULL SUN', cx, size - 42);
    ctx.fillText('W', 44, cy);
    ctx.fillText('E', size - 44, cy);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    this.groundTextureCache.set(cacheKey, tex);
    return tex;
  }

  private rebuildSceneContents(
    plants: PlacedPlant[],
    links: ReturnType<GuildPlannerService['spatialLinks']>,
    showSynergies: boolean,
    showShade: boolean,
    showLabels: boolean,
    selectedUid: string | null,
    activeMonth: number | null
  ): void {
    this.clearGroup(this.dynamicGroup);
    this.billboards = [];
    this.interactiveTargets = [];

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
            color: 0x2a9158,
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
          new THREE.RingGeometry(spec.radiusMeters - 0.02, spec.radiusMeters + 0.02, 56),
          new THREE.MeshBasicMaterial({
            color: 0x1b7a46,
            transparent: true,
            opacity: 0.45,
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
          color: 0x3b5870,
          transparent: true,
          opacity: 0.16,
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
      group.add(card);
      this.interactiveTargets.push(card);

      let label: THREE.Sprite | null = null;
      if (showLabels || isSelected) {
        const labelText = isInHarvest ? `✦ ${spec.name}` : spec.name;
        label = this.createLabelSprite(labelText, isSelected, isInHarvest, isSeasonDimmed);
        label.position.y = height + 0.26;
        label.userData['uid'] = p.uid;
        group.add(label);
        this.interactiveTargets.push(label);
      }

      this.dynamicGroup.add(group);
      this.billboards.push({ uid: p.uid, group, card, label, worldX: wx, worldZ: wz });
    }

    if (showSynergies) {
      const drawnPairs = new Set<string>();
      for (const link of links) {
        const a = plantByUid.get(link.fromUid);
        const b = plantByUid.get(link.toUid);
        if (!a || !b || a.uid === b.uid) continue;

        const pairKey = [a.uid, b.uid, link.kind].sort().join(':');
        if (drawnPairs.has(pairKey)) continue;
        drawnPairs.add(pairKey);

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
        const tubeGeo = new THREE.TubeGeometry(curve, 24, link.kind === 'warning' ? 0.022 : 0.018, 6, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color: link.kind === 'warning' ? 0xd94848 : 0x1b8a52,
          transparent: true,
          opacity: link.kind === 'warning' ? 0.85 : 0.65,
        });
        this.dynamicGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
      }
    }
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
      depthTest: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.renderOrder = 999;
    const scaleY = 0.28;
    sprite.scale.set((w / h) * scaleY, scaleY, 1);
    return sprite;
  }

  private getMoveHandleTexture(): THREE.CanvasTexture {
    if (this.moveHandleTexture) return this.moveHandleTexture;
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const cx = size / 2;
    const cy = size / 2;

    // Soft glowing emerald base fill
    ctx.fillStyle = 'rgba(27, 107, 67, 0.20)';
    ctx.beginPath();
    ctx.arc(cx, cy, 104, 0, Math.PI * 2);
    ctx.fill();

    // Crisp dashed outer ring + solid inner ring
    ctx.strokeStyle = '#1b6b43';
    ctx.lineWidth = 7;
    ctx.setLineDash([18, 12]);
    ctx.beginPath();
    ctx.arc(cx, cy, 104, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.stroke();

    // 4 cardinal outward move arrows around the ring
    const drawArrow = (angle: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.fillStyle = '#1b6b43';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -124);
      ctx.lineTo(-14, -104);
      ctx.lineTo(14, -104);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    drawArrow(0);
    drawArrow(Math.PI / 2);
    drawArrow(Math.PI);
    drawArrow(-Math.PI / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.moveHandleTexture = tex;
    return tex;
  }

  private raycastPlantTarget(event: PointerEvent): string | null {
    this.updatePointerNdc(event);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveTargets, false);
    if (hits.length > 0) {
      return (hits[0].object.userData['uid'] as string) ?? null;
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
