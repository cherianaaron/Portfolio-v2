/** Characters from dark to bright. */
const ramp = '..:-=+*#%@';

interface Dot {
  char: string;
  alpha: number;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  delay: number;
  phase: number;
}

function sizeFor(width: number): number {
  if (width <= 480) return Math.min(220, width - 40);
  if (width <= 768) return 280;
  return 400;
}

function sample(picture: HTMLImageElement, size: number, fontSize: number): Dot[] {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  const scale = (size * 0.92) / Math.max(picture.naturalWidth, picture.naturalHeight);
  const width = picture.naturalWidth * scale;
  const height = picture.naturalHeight * scale;
  context.drawImage(picture, (size - width) / 2, (size - height) / 2, width, height);
  const { data } = context.getImageData(0, 0, size, size);

  const dots: Dot[] = [];
  for (let y = 0; y < size; y += fontSize * 1.1) {
    for (let x = 0; x < size; x += fontSize * 0.7) {
      const at = (Math.floor(y) * size + Math.floor(x)) * 4;
      if (data[at + 3] < 128) continue;
      const light = (data[at] + data[at + 1] + data[at + 2]) / 765;
      dots.push({
        char: ramp[Math.floor(light * (ramp.length - 1))],
        alpha: 0.45 + light * 0.55,
        homeX: x,
        homeY: y,
        x: x + (Math.random() - 0.5) * size,
        y: y + (Math.random() - 0.5) * size,
        vx: 0,
        vy: 0,
        delay: Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }
  return dots;
}

/**
 * Draws the image named in `data-picture` as text characters. They fly in from scattered
 * positions, sway while the pointer pushes them around, then come to rest. Transparent areas
 * stay empty.
 */
export function drawPicture(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')!;
  const color = getComputedStyle(canvas).color;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: 0, y: 0, active: false };
  const picture = new Image();

  let size = 0;
  let dots: Dot[] = [];
  let started = 0;
  let frame = 0;
  let onScreen = true;

  function paint(opacity: (dot: Dot) => number) {
    context.clearRect(0, 0, size, size);
    for (const dot of dots) {
      context.globalAlpha = opacity(dot);
      context.fillText(dot.char, dot.x, dot.y);
    }
  }

  function rest() {
    for (const dot of dots) {
      dot.x = dot.homeX;
      dot.y = dot.homeY;
      dot.vx = dot.vy = 0;
    }
    paint((dot) => dot.alpha);
    frame = 0;
  }

  function step(now: number) {
    const time = (now - started) / 1000;
    const reach = size * 0.2;
    const sway = pointer.active || time < 3 ? 0.12 : 0;
    let farthest = 0;

    for (const dot of dots) {
      const age = time - dot.delay;
      if (age < 0) continue;
      const settle = 1 - (1 - Math.min(age / 2.5, 1)) ** 3;
      const pull = 0.01 + settle * 0.08;

      if (pointer.active) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < reach) {
          const push = ((1 - distance / reach) * 4) / distance;
          dot.vx += dx * push;
          dot.vy += dy * push;
        }
      }

      dot.vx += (dot.homeX - dot.x) * pull + Math.sin(time * 0.5 + dot.homeY * 0.1) * sway;
      dot.vy += (dot.homeY - dot.y) * pull + Math.cos(time * 0.5 + dot.homeX * 0.1) * sway;
      dot.vx *= 0.9;
      dot.vy *= 0.9;
      dot.x += dot.vx;
      dot.y += dot.vy;
      farthest = Math.max(farthest, Math.hypot(dot.homeX - dot.x, dot.homeY - dot.y));
    }

    if (sway === 0 && farthest < 0.05) {
      rest();
      return;
    }

    paint((dot) => {
      const fade = Math.min(Math.max(time - dot.delay, 0) / 1.5, 1);
      return Math.max(0, dot.alpha * fade + (sway && Math.sin(time * 2 + dot.phase) * 0.08 * fade));
    });
    frame = requestAnimationFrame(step);
  }

  function run() {
    cancelAnimationFrame(frame);
    if (dots.length === 0) return;
    if (still.matches) {
      rest();
    } else if (onScreen) {
      frame = requestAnimationFrame(step);
    }
  }

  function resize() {
    const next = sizeFor(window.innerWidth);
    if (next === size) return;
    size = next;
    const density = window.devicePixelRatio || 1;
    canvas.width = canvas.height = size * density;
    context.scale(density, density);
    const fontSize = size <= 280 ? 5 : 7;
    context.font = `${fontSize}px monospace`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = color;
    dots = sample(picture, size, fontSize);
    started = performance.now();
    run();
  }

  canvas.addEventListener('pointermove', (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.active = true;
    if (frame === 0 && !still.matches) run();
  });
  for (const type of ['pointerleave', 'pointerup', 'pointercancel']) {
    canvas.addEventListener(type, () => {
      pointer.active = false;
    });
  }

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    run();
  }).observe(canvas);

  still.addEventListener('change', run);
  picture.addEventListener('load', () => {
    resize();
    window.addEventListener('resize', resize);
  });
  picture.src = canvas.dataset.picture!;
}
