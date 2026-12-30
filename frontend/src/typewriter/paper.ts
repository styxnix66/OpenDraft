import { mix } from '../utils/colorThemes';
import { PAPERS, type PaperId, type Texture } from './settings';

/** A sheet's colour by day, and by night (Dark Pages): 17% of it in near-black. */
export function paperColors(id: PaperId): { day: string; night: string } {
  const day = (PAPERS.find((p) => p.id === id) ?? PAPERS[0]).color;
  return { day, night: mix('#211f1c', day, 0.17) };
}

const SIZE = 512;
const cache = new Map<Texture, { day: string; night: string }>();

/**
 * The paper grain as CSS `url()` tiles: dark marks on white to multiply by day,
 * and their negative to screen by night. Each texture is drawn once.
 */
export function textureTiles(type: Texture): { day: string; night: string } {
  const made = cache.get(type);
  if (made) return made;
  const none = { day: 'none', night: 'none' };
  if (type === 'smooth') return none;
  const canvas = document.createElement('canvas');
  const negative = document.createElement('canvas');
  canvas.width = canvas.height = negative.width = negative.height = SIZE;
  const g = canvas.getContext('2d');
  const n = negative.getContext('2d');
  if (!g || !n) return none;
  draw(g, type);
  // Negative by compositing, which every web view has (canvas filters are newer).
  n.drawImage(canvas, 0, 0);
  n.globalCompositeOperation = 'difference';
  n.fillStyle = '#fff';
  n.fillRect(0, 0, SIZE, SIZE);
  const tiles = { day: `url(${canvas.toDataURL()})`, night: `url(${negative.toDataURL()})` };
  cache.set(type, tiles);
  return tiles;
}

/** From the approved mockup. Seeded, so the grain is the same every time. */
function draw(g: CanvasRenderingContext2D, type: Exclude<Texture, 'smooth'>): void {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#fff';
  g.fillRect(0, 0, SIZE, SIZE);

  const blot = (count: number, min: number, max: number, rgb: string, alpha: number) => {
    for (let i = 0; i < count; i++) {
      const x = random() * SIZE;
      const y = random() * SIZE;
      const r = min + random() * (max - min);
      // Repeated on every side, so the tile joins up without a seam.
      for (const dx of [-SIZE, 0, SIZE]) {
        for (const dy of [-SIZE, 0, SIZE]) {
          const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
          q.addColorStop(0, `rgba(${rgb},${alpha})`);
          q.addColorStop(1, `rgba(${rgb},0)`);
          g.fillStyle = q;
          g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
        }
      }
    }
  };
  const specks = (count: number, alpha: number) => {
    for (let i = 0; i < count; i++) {
      g.fillStyle = `rgba(95,78,48,${random() * alpha})`;
      g.fillRect(random() * SIZE, random() * SIZE, random() < 0.93 ? 1 : 2, 1);
    }
  };
  const fibres = (count: number, length: number, alpha: number) => {
    g.lineWidth = 0.9;
    for (let i = 0; i < count; i++) {
      const x = random() * SIZE;
      const y = random() * SIZE;
      const a = random() * 6.3;
      const l = 4 + random() * length;
      g.strokeStyle = `rgba(105,88,55,${0.1 + random() * alpha})`;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + (Math.cos(a + 0.6) * l) / 2, y + (Math.sin(a + 0.6) * l) / 2, x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
  };
  const rule = (rgba: string, x: number, y: number, w: number, h: number) => {
    g.fillStyle = rgba;
    g.fillRect(x, y, w, h);
  };

  switch (type) {
    case 'speckle':
      blot(70, 30, 100, '150,128,80', 0.07); specks(26000, 0.22); fibres(800, 11, 0.2);
      break;
    case 'linen':
      for (let i = 0; i < SIZE; i += 4) {
        rule(`rgba(100,85,55,${0.08 + random() * 0.14})`, 0, i, SIZE, 1.4);
        rule(`rgba(100,85,55,${0.08 + random() * 0.14})`, i, 0, 1.4, SIZE);
      }
      specks(9000, 0.25);
      break;
    case 'laid':
      for (let i = 0; i < SIZE; i += 8) rule('rgba(100,85,55,.16)', 0, i, SIZE, 2);
      for (let i = 0; i < SIZE; i += 64) rule('rgba(100,85,55,.2)', i, 0, 2, SIZE);
      specks(10000, 0.2);
      break;
    case 'fibre':
      blot(120, 10, 45, '130,112,75', 0.08); fibres(3800, 24, 0.3); specks(8000, 0.2);
      break;
    case 'aged':
      blot(26, 60, 150, '165,120,55', 0.16); blot(140, 2, 9, '130,75,25', 0.4); specks(20000, 0.3); fibres(700, 10, 0.2);
      break;
  }
}
