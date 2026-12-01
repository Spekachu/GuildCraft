import * as THREE from 'three';
import { GroundStyle, PlotShape } from '../data/guild-species';

/**
 * Generates a fine-grained, seamlessly tiled watercolor ground texture for the 3D turntable.
 */
export function createGroundTexture(
  style: GroundStyle,
  shape: PlotShape,
  yardWidth: number,
  yardHeight: number
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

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

  // 3. Seamlessly wrapped fine-grain 256x256 watercolor tile
  const tileSize = 256;
  const tile = document.createElement('canvas');
  tile.width = tileSize;
  tile.height = tileSize;
  const tctx = tile.getContext('2d')!;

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

  // 4. Subtle meter guides & compass markings
  const guideStroke = style === 'humus' ? 'rgba(255, 250, 240, 0.22)' : 'rgba(54, 78, 56, 0.20)';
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
    const stepX = size / (yardWidth + 0.6);
    const stepY = size / (yardHeight + 0.6);
    for (let c = 1; c < yardWidth; c++) {
      const gx = (c + 0.3) * stepX;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, size);
      ctx.stroke();
    }
    for (let r = 1; r < yardHeight; r++) {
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
  return tex;
}

/**
 * Generates the 4-way emerald drag-handle ring texture shown under the selected 3D plant.
 */
export function createMoveHandleTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = 'rgba(27, 107, 67, 0.20)';
  ctx.beginPath();
  ctx.arc(cx, cy, 104, 0, Math.PI * 2);
  ctx.fill();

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
  return tex;
}
