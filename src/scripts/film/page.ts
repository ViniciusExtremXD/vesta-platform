/* The page of an unnamed business: drawn on the home's slab and in the
   configurator, where it takes the visitor's name. */
const TAU = Math.PI * 2;

export interface PageCopy { brand: string; nav: string[]; h1: string; h2: string; text: string[]; button: string }
export function drawPage(copy: PageCopy, sans: string, serif: string): HTMLCanvasElement {
  const W = 1340, H = 860, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true })!; // software: it goes straight to a texture
  const text = (s: string, x: number, y: number, font: string, color: string, track = 0) => {
    g.font = font; g.fillStyle = color;
    (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${track}px`;
    g.fillText(s, x, y);
  };
  g.fillStyle = '#f7f5fb'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#6236e8'; g.beginPath(); g.arc(98, 90, 13, 0, TAU); g.fill();
  text(copy.brand, 126, 101, `600 30px ${sans}`, '#0c0a12', -0.6);
  let x = W - 76;
  [...copy.nav].reverse().forEach((s) => { g.font = `500 25px ${sans}`; x -= g.measureText(s).width; text(s, x, 100, `500 25px ${sans}`, '#4f4863'); x -= 42; });
  text(copy.h1, 80, 344, `500 92px ${sans}`, '#0c0a12', -4);
  text(copy.h2, 80, 436, `italic 400 104px ${serif}`, '#0c0a12', -2);
  copy.text.forEach((s, i) => text(s, 84, 512 + i * 40, `400 29px ${sans}`, '#4f4863', -0.3));
  g.fillStyle = '#6236e8'; g.fillRect(84, 606, 236, 72);
  g.font = `500 28px ${sans}`;
  text(copy.button, 84 + (236 - g.measureText(copy.button).width) / 2, 652, `500 28px ${sans}`, '#ffffff');
  // the picture: a lit sphere in a dark room
  const px = 792, py = 190, pw = 472, ph = 590;
  g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
  const room = g.createLinearGradient(px, py, px + pw, py + ph);
  room.addColorStop(0, '#2a1c5c'); room.addColorStop(1, '#0d0a1a');
  g.fillStyle = room; g.fillRect(px, py, pw, ph);
  const ball = g.createRadialGradient(px + 175, py + 210, 8, px + 236, py + 290, 190);
  ball.addColorStop(0, '#ffffff'); ball.addColorStop(0.28, '#c9b5ff'); ball.addColorStop(0.7, '#6236e8'); ball.addColorStop(1, '#23124f');
  g.fillStyle = ball; g.beginPath(); g.arc(px + 236, py + 290, 168, 0, TAU); g.fill();
  g.restore();
  return c;
}
