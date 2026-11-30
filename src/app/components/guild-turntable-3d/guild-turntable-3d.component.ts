import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GuildPlannerService } from '../../services/guild-planner.service';
import { GuildSpecies, PlacedPlant, SPECIES_BY_ID } from '../../data/guild-species';

interface BillboardEntry {
  uid: string;
  group: THREE.Group;
  card: THREE.Mesh;
  label: THREE.Sprite;
  worldX: number;
  worldZ: number;
}

@Component({
  selector: 'app-guild-turntable-3d',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="studio-panel overflow-hidden flex flex-col">
      <!-- 3D Turntable Toolbar -->
      <div class="px-4 py-3 border-b border-[#e5ebe6] bg-[#f8faf8] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-3">
          <span class="font-mono text-[11px] font-semibold text-[#1b6b43]">
            3D Watercolor Turntable
          </span>
          <span class="text-[#56695d] hidden sm:inline">
            Drag to orbit 360° · Scroll to zoom · Click turntable to plant
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            (click)="autoRotate.set(!autoRotate())"
            class="px-2.5 py-1 rounded-lg font-medium border transition-colors"
            [class]="
              autoRotate()
                ? 'bg-[#e3f1ea] text-[#145334] border-[#a9d4be]'
                : 'bg-white text-[#56695d] border-[#dce4de]'
            "
          >
            {{ autoRotate() ? '⟳ Spinning' : '⟳ Auto-Spin' }}
          </button>
          <button
            type="button"
            (click)="snapCamera('diorama')"
            class="px-2.5 py-1 rounded-lg font-medium border bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5] transition-colors"
          >
            3/4 View
          </button>
          <button
            type="button"
            (click)="snapCamera('top')"
            class="px-2.5 py-1 rounded-lg font-medium border bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5] transition-colors"
          >
            Top-Down
          </button>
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
            Synergy Arcs
          </button>
        </div>
      </div>

      <!-- Live Mode & Placement Feedback Strip -->
      <div
        class="px-4 py-2 border-b text-xs font-medium flex flex-wrap items-center justify-between gap-2 transition-colors"
        [class]="
          hoverFeedback()?.status === 'great'
            ? 'bg-[#e6f6ec] border-[#b7e2c7] text-[#14532d]'
            : hoverFeedback()?.status === 'warning'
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
            {{
              planner.activeBrushSpeciesId()
                ? 'Placing: ' + speciesMap[planner.activeBrushSpeciesId()!].name
                : 'Orbit / Inspect'
            }}
          </span>
          <span>
            @if (hoverFeedback(); as fb) {
              {{ fb.headline }}
            } @else if (planner.activeBrushSpeciesId()) {
              Hover over the circular soil disc to preview placement, then click to plant.
            } @else {
              Drag to rotate around the guild, click any watercolor plant to inspect, or pick a species on the left to plant.
            }
          </span>
        </div>

        @if (planner.activeBrushSpeciesId()) {
          <button
            type="button"
            (click)="planner.activeBrushSpeciesId.set(null)"
            class="px-2.5 py-0.5 rounded-md bg-white/90 border border-[#c9d7cd] text-[11px] font-semibold text-[#14261c] hover:bg-white"
          >
            Done Placing (Esc)
          </button>
        }
      </div>

      <!-- 3D WebGL Viewport -->
      <div class="relative w-full h-[540px] sm:h-[580px] bg-[#f3efe4] select-none">
        <div
          #viewport
          class="w-full h-full"
          [class.cursor-crosshair]="!!planner.activeBrushSpeciesId()"
          [class.cursor-grab]="!planner.activeBrushSpeciesId()"
          (pointerdown)="onPointerDown($event)"
          (pointermove)="onPointerMove($event)"
          (pointerup)="onPointerUp($event)"
          (pointerleave)="onPointerLeave()"
        ></div>

        <!-- Subtle Compass & Legend Overlay -->
        <div class="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-2 text-[11px]">
          <span class="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-[#dce4de] text-[#294234] font-mono">
            N ↑ Cool Shade · S ↓ Full Sun
          </span>
          <span class="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-[#dce4de] text-[#1b6b43] font-medium">
            Green ring = ideal drip line
          </span>
        </div>

        <div class="pointer-events-none absolute top-3 right-3 text-[11px]">
          <span class="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-[#dce4de] text-[#4e6155] font-mono">
            {{ planner.plants().length }} plants · 2.5D Watercolor
          </span>
        </div>
      </div>
    </div>
  `,
})
export class GuildTurntable3dComponent implements AfterViewInit, OnDestroy {
  readonly planner = inject(GuildPlannerService);
  readonly speciesMap = SPECIES_BY_ID;
  readonly autoRotate = signal(false);

  private readonly hoverYardPos = signal<{ x: number; y: number } | null>(null);

  readonly hoverFeedback = computed(() => {
    const brushId = this.planner.activeBrushSpeciesId();
    const pos = this.hoverYardPos();
    if (!brushId || !pos) return null;
    return this.planner.evaluatePlacement(brushId, pos.x, pos.y);
  });

  @ViewChild('viewport', { static: true }) viewportRef!: ElementRef<HTMLDivElement>;

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private controls!: OrbitControls;
  private resizeObserver?: ResizeObserver;
  private animFrameId = 0;

  private groundHitMesh!: THREE.Mesh;
  private dynamicGroup = new THREE.Group();
  private ghostGroup = new THREE.Group();
  private billboards: BillboardEntry[] = [];

  private textureLoader = new THREE.TextureLoader();
  private textureCache = new Map<string, THREE.Texture>();

  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };
  private initialized = false;

  // Map yard (0..10, 0..8) -> world centered at (0, 0)
  private readonly halfW = 5;
  private readonly halfH = 4;

  constructor() {
    effect(() => {
      // Track reactive signals
      const plants = this.planner.plants();
      const showSynergies = this.planner.showSynergies();
      const showShade = this.planner.showShade();
      const selectedUid = this.planner.selectedPlantUid();
      const links = this.planner.spatialLinks();

      if (this.initialized) {
        this.rebuildSceneContents(plants, links, showSynergies, showShade, selectedUid);
      }
    });

    effect(() => {
      const spin = this.autoRotate();
      if (this.controls) {
        this.controls.autoRotate = spin;
      }
    });

    effect(() => {
      const brushId = this.planner.activeBrushSpeciesId();
      const pos = this.hoverYardPos();
      const fb = this.hoverFeedback();
      if (this.initialized) {
        this.updateGhostPreview(brushId, pos, fb?.status ?? 'ok');
      }
    });
  }

  ngAfterViewInit(): void {
    this.initThree();
    this.buildTurntablePedestal();
    this.scene.add(this.dynamicGroup);
    this.scene.add(this.ghostGroup);
    this.initialized = true;

    this.rebuildSceneContents(
      this.planner.plants(),
      this.planner.spatialLinks(),
      this.planner.showSynergies(),
      this.planner.showShade(),
      this.planner.selectedPlantUid()
    );

    this.animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animFrameId);
    this.resizeObserver?.disconnect();
    this.controls?.dispose();
    this.clearGroup(this.dynamicGroup);
    this.clearGroup(this.ghostGroup);
    this.textureCache.forEach((t) => t.dispose());
    this.textureCache.clear();
    this.renderer?.dispose();
  }

  snapCamera(preset: 'diorama' | 'top'): void {
    if (!this.camera || !this.controls) return;
    this.autoRotate.set(false);
    if (preset === 'top') {
      this.camera.position.set(0, 12.8, 0.01);
      this.controls.target.set(0, 0, 0);
    } else {
      this.camera.position.set(0, 6.2, 9.6);
      this.controls.target.set(0, 0.65, 0);
    }
    this.controls.update();
  }

  onPointerDown(event: PointerEvent): void {
    this.pointerDownPos = { x: event.clientX, y: event.clientY };
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.initialized) return;
    if (!this.planner.activeBrushSpeciesId()) {
      if (this.hoverYardPos() !== null) this.hoverYardPos.set(null);
      return;
    }
    const hit = this.raycastGround(event);
    if (hit) {
      this.hoverYardPos.set(hit);
    } else {
      this.hoverYardPos.set(null);
    }
  }

  onPointerLeave(): void {
    this.hoverYardPos.set(null);
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.initialized) return;
    // Ignore drag-to-orbit gestures
    const moved = Math.hypot(
      event.clientX - this.pointerDownPos.x,
      event.clientY - this.pointerDownPos.y
    );
    if (moved > 6) return;

    const brushId = this.planner.activeBrushSpeciesId();
    if (brushId) {
      const hit = this.raycastGround(event);
      if (hit) {
        this.planner.placePlant(brushId, hit.x, hit.y);
      }
      return;
    }

    // Select / Inspect mode: check if user clicked a watercolor plant cutout
    this.updatePointerNdc(event);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const cards = this.billboards.map((b) => b.card);
    const hits = this.raycaster.intersectObjects(cards, false);
    if (hits.length > 0) {
      const uid = hits[0].object.userData['uid'] as string | undefined;
      if (uid) {
        this.planner.selectedPlantUid.set(uid);
        return;
      }
    }
    this.planner.selectedPlantUid.set(null);
  }

  private initThree(): void {
    const container = this.viewportRef.nativeElement;
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 560;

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

    // Warm botanical daylight lighting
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
    this.controls.target.set(0, 0.65, 0);
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 18;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.04; // stay above soil horizon
    this.controls.minPolarAngle = 0.08;
    this.controls.autoRotateSpeed = 0.75;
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

  private buildTurntablePedestal(): void {
    const radius = 5.65;

    // Meadow watercolor top disc with subtle concentric rings & compass markings
    const meadowTex = this.createMeadowTexture();
    const topGeo = new THREE.CircleGeometry(radius, 72);
    const topMat = new THREE.MeshStandardMaterial({
      map: meadowTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const topDisc = new THREE.Mesh(topGeo, topMat);
    topDisc.rotation.x = -Math.PI / 2;
    topDisc.position.y = 0;
    this.scene.add(topDisc);
    this.groundHitMesh = topDisc;

    // Layer 1: Dark humus topsoil band
    const humus = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius * 0.995, 0.28, 72, 1, false),
      new THREE.MeshStandardMaterial({ color: 0x5c4433, roughness: 0.95 })
    );
    humus.position.y = -0.145;
    this.scene.add(humus);

    // Layer 2: Warm ochre clay subsoil band
    const subsoil = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.995, radius * 0.97, 0.48, 72, 1, false),
      new THREE.MeshStandardMaterial({ color: 0x8f6949, roughness: 0.95 })
    );
    subsoil.position.y = -0.52;
    this.scene.add(subsoil);

    // Layer 3: Pale limestone plinth base
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.97, radius * 0.94, 0.22, 72, 1, false),
      new THREE.MeshStandardMaterial({ color: 0xa4a99f, roughness: 0.9 })
    );
    stone.position.y = -0.87;
    this.scene.add(stone);

    // Subtle wooden rim trim around the meadow lip
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.045, 12, 72),
      new THREE.MeshStandardMaterial({ color: 0x7a8f6a, roughness: 0.85 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.01;
    this.scene.add(rim);

    // Soft floating drop shadow under the turntable
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 1.06, 64),
      new THREE.MeshBasicMaterial({
        color: 0x2c3829,
        transparent: true,
        opacity: 0.12,
      })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.0;
    this.scene.add(shadowDisc);
  }

  private createMeadowTexture(): THREE.CanvasTexture {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const cx = size / 2;
    const cy = size / 2;

    // Soft radial watercolor sage meadow wash
    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
    grad.addColorStop(0, '#e3edd6');
    grad.addColorStop(0.55, '#d7e5c8');
    grad.addColorStop(1, '#c5d8b4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle organic watercolor blotches
    for (let i = 0; i < 42; i++) {
      const ang = (i * 2.399) % (Math.PI * 2);
      const dist = ((i * 97) % 420) + 20;
      const bx = cx + Math.cos(ang) * dist;
      const by = cy + Math.sin(ang) * dist;
      const br = 40 + (i % 5) * 26;
      const bGrad = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      bGrad.addColorStop(0, i % 2 === 0 ? 'rgba(130, 168, 112, 0.10)' : 'rgba(235, 224, 186, 0.12)');
      bGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // Concentric meter guide circles (1m, 2m, 3m, 4m, 5m)
    const pxPerMeter = size / (5.65 * 2);
    ctx.strokeStyle = 'rgba(72, 102, 74, 0.16)';
    ctx.lineWidth = 1.5;
    for (let m = 1; m <= 5; m++) {
      ctx.setLineDash(m === 2 || m === 4 ? [] : [8, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, m * pxPerMeter, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Faint cardinal axes
    ctx.strokeStyle = 'rgba(72, 102, 74, 0.14)';
    ctx.beginPath();
    ctx.moveTo(cx, 36);
    ctx.lineTo(cx, size - 36);
    ctx.moveTo(36, cy);
    ctx.lineTo(size - 36, cy);
    ctx.stroke();

    // Cardinal compass labels
    ctx.fillStyle = 'rgba(34, 68, 48, 0.55)';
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
    return tex;
  }

  private rebuildSceneContents(
    plants: PlacedPlant[],
    links: ReturnType<GuildPlannerService['spatialLinks']>,
    showSynergies: boolean,
    showShade: boolean,
    selectedUid: string | null
  ): void {
    this.clearGroup(this.dynamicGroup);
    this.billboards = [];

    const plantByUid = new Map<string, PlacedPlant>();
    for (const p of plants) {
      plantByUid.set(p.uid, p);
    }

    // 1. Ecological Rings, Northward Shade & Underground Root Tendrils
    for (const p of plants) {
      const spec = SPECIES_BY_ID[p.speciesId];
      if (!spec) continue;
      const wx = p.x - this.halfW;
      const wz = p.y - this.halfH;

      // Canopy & sub-canopy drip-line sweet spot ring + trunk keep-clear collar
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

        // 0.6m trunk keep-clear collar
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

        // Subtle underground root tendrils visible along cutaway edges
        this.addUndergroundRoots(wx, wz, spec.radiusMeters);
      }

      // Northward shade shadow on the turntable
      if (showShade && spec.castsShade) {
        const shadeGeo = new THREE.CircleGeometry(spec.radiusMeters * 0.95, 40);
        const shadeMat = new THREE.MeshBasicMaterial({
          color: 0x3b5870,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
        });
        const shadeMesh = new THREE.Mesh(shadeGeo, shadeMat);
        shadeMesh.rotation.x = -Math.PI / 2;
        shadeMesh.scale.set(1, 1.25, 1);
        shadeMesh.position.set(wx, 0.01, wz - spec.radiusMeters * 0.72);
        this.dynamicGroup.add(shadeMesh);
      }
    }

    // 2. Upright 2.5D Watercolor Botanical Cutouts
    for (const p of plants) {
      const spec = SPECIES_BY_ID[p.speciesId];
      if (!spec) continue;
      const wx = p.x - this.halfW;
      const wz = p.y - this.halfH;
      const isSelected = p.uid === selectedUid;
      const height = this.getBillboardHeight(spec);

      const group = new THREE.Group();
      group.position.set(wx, 0, wz);

      // Soft ground contact shadow
      const contactShadow = new THREE.Mesh(
        new THREE.CircleGeometry(Math.max(0.28, height * 0.24), 28),
        new THREE.MeshBasicMaterial({
          color: 0x263826,
          transparent: true,
          opacity: 0.18,
          depthWrite: false,
        })
      );
      contactShadow.rotation.x = -Math.PI / 2;
      contactShadow.position.y = 0.009;
      group.add(contactShadow);

      // Selection ring if selected
      if (isSelected) {
        const selRing = new THREE.Mesh(
          new THREE.RingGeometry(Math.max(0.32, height * 0.26), Math.max(0.42, height * 0.31), 36),
          new THREE.MeshBasicMaterial({
            color: 0x1b6b43,
            transparent: true,
            opacity: 0.9,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        selRing.rotation.x = -Math.PI / 2;
        selRing.position.y = 0.022;
        group.add(selRing);
      }

      // Upright watercolor cutout card
      const tex = this.getSpeciesTexture(spec.id);
      const cardMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.18,
        side: THREE.DoubleSide,
      });
      const cardGeo = new THREE.PlaneGeometry(height, height);
      const card = new THREE.Mesh(cardGeo, cardMat);
      card.position.y = height * 0.5;
      card.userData['uid'] = p.uid;
      group.add(card);

      // Always-on-top botanical name pill
      const label = this.createLabelSprite(spec.name, isSelected);
      label.position.y = height + 0.26;
      group.add(label);

      this.dynamicGroup.add(group);
      this.billboards.push({ uid: p.uid, group, card, label, worldX: wx, worldZ: wz });
    }

    // 3. 3D Glowing Synergy & Warning Arcs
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

  private createLabelSprite(text: string, selected: boolean): THREE.Sprite {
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
    ctx.fillStyle = selected ? '#14261c' : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = selected ? '#1b6b43' : '#c6d4ca';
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

    ctx.fillStyle = selected ? '#ffffff' : '#14261c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 1);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.renderOrder = 999;
    const scaleY = 0.28;
    sprite.scale.set((w / h) * scaleY, scaleY, 1);
    return sprite;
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
          // Do not dispose shared species textures; only dispose sprite canvas textures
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

    // Smooth Y-axis cylindrical billboarding so watercolor cutouts stay upright and face camera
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
