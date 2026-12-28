import {
  CENTER_X, CENTER_Y, HEIGHT, RADIUS, WIDTH, plantAt, projectFlower, type Spot,
} from "@/lib/pixel-globe";

export interface Flower extends Spot {
  planted: number;
  color: number;
}

export interface Garden {
  angle: number;
  time: number;
  flowers: Flower[];
  hover: { x: number; y: number } | null;
}

const PETALS = [
  ["#d63271", "#ff8db7", "#ffe0dc"],
  ["#d7781e", "#ffcc39", "#fff5aa"],
  ["#7833bb", "#ba8bff", "#ffdbff"],
  ["#167eb5", "#53e5f9", "#ddfffd"],
];

function drawTarget(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#fff7cd";
  ctx.shadowColor = "#152846";
  ctx.shadowOffsetY = 2;
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(10, 5, 2, 7);
    ctx.fillRect(5, 10, 5, 2);
    ctx.rotate(Math.PI / 2);
  }
  ctx.fillRect(-2, -2, 4, 4);
  ctx.restore();
}

function drawFlower(ctx: CanvasRenderingContext2D, flower: Flower, age: number, angle: number) {
  const point = projectFlower(flower, angle);
  if (!point) return;

  const grow = Math.min(1, age / 0.32);
  const scale = Math.min(1, point.depth * 2.8) * grow * (1 + 0.2 * Math.sin(grow * Math.PI));
  const [shadow, petal, light] = PETALS[flower.color % PETALS.length];
  ctx.save();
  ctx.translate(point.x, point.y);
  if (age < 0.55) {
    const progress = age / 0.55;
    const ray = Math.round(5 * Math.sin(progress * Math.PI));
    ctx.fillStyle = "#fff2a7";
    for (const direction of [-1, 0, 1]) {
      const x = direction * Math.round(10 + 18 * progress);
      const y = -Math.round(13 + (direction ? 22 : 40) * progress);
      ctx.fillRect(x - ray, y - 1, ray * 2, 2);
      ctx.fillRect(x - 1, y - ray, 2, ray * 2);
    }
  }
  ctx.scale(scale, scale);
  ctx.fillStyle = "#14233baa";
  ctx.fillRect(-11, -2, 22, 6);
  ctx.fillStyle = "#173c39";
  ctx.fillRect(-3, -18, 6, 19);
  ctx.fillRect(-11, -11, 9, 7);
  ctx.fillRect(3, -9, 8, 6);
  ctx.fillStyle = "#acfc69";
  ctx.fillRect(-1, -16, 2, 15);
  ctx.fillRect(-9, -10, 5, 4);
  ctx.fillRect(3, -8, 6, 3);
  ctx.fillStyle = "#36203d";
  ctx.fillRect(-6, -30, 12, 21);
  ctx.fillRect(-11, -25, 22, 11);
  ctx.fillStyle = shadow;
  ctx.fillRect(-4, -28, 8, 17);
  ctx.fillRect(-9, -23, 18, 7);
  ctx.fillStyle = petal;
  ctx.fillRect(-4, -28, 8, 14);
  ctx.fillRect(-9, -23, 18, 5);
  ctx.fillStyle = light;
  ctx.fillRect(-4, -28, 6, 3);
  ctx.fillRect(-9, -23, 4, 2);
  ctx.fillStyle = "#fff7a9";
  ctx.fillRect(-3, -23, 6, 6);
  ctx.restore();
}

function drawBee(
  ctx: CanvasRenderingContext2D,
  garden: Garden,
  bee: { x: number; y: number; time: number },
  still: boolean,
) {
  const { time, angle, flowers } = garden;
  const latest = flowers.at(-1);
  const target = latest && projectFlower(latest, angle);
  const phase = time * 0.46 + 0.4;
  let x = CENTER_X + Math.cos(phase) * (RADIUS + 17);
  let y = CENTER_Y - Math.abs(Math.sin(phase)) * (RADIUS + 25) + Math.sin(time * 5) * 4;
  if (latest && target && !still) {
    const age = time - latest.planted;
    const weight = Math.min(1, Math.max(0, (2.1 - age) / 0.7), target.depth * 4);
    x += (target.x + 13 - x) * weight;
    y += (target.y - 37 - y) * weight - Math.sin(Math.PI * Math.min(1, age / 0.5)) * 28;
  }
  // Start each flight from the bee's actual position, even on rapid successive taps.
  const follow = 1 - Math.exp(-7 * (time - bee.time));
  bee.x += (x - bee.x) * follow;
  bee.y += (y - bee.y) * follow;
  bee.time = time;
  ctx.save();
  ctx.translate(Math.round(bee.x), Math.round(bee.y));
  ctx.scale(bee.x > CENTER_X ? -1 : 1, 1);
  ctx.fillStyle = "#362134";
  ctx.fillRect(-10, -5, 19, 11);
  ctx.fillRect(-12, -1, 2, 2);
  ctx.fillRect(-6, 6, 2, 2);
  ctx.fillRect(4, 6, 2, 2);
  ctx.fillStyle = "#ffcb37";
  ctx.fillRect(-9, -4, 16, 8);
  ctx.fillStyle = "#402433";
  ctx.fillRect(-6, -4, 3, 8);
  ctx.fillRect(-1, -4, 3, 8);
  ctx.fillRect(5, -2, 2, 3);
  ctx.fillStyle = "#acdbfb";
  ctx.fillRect(-7, -7, 12, 3);
  ctx.fillStyle = "#efffff";
  ctx.fillRect(-5, Math.sin(time * 22) > 0 ? -8 : -11, 7, 5);
  ctx.restore();
}

// The pixel grid stays fixed. Only sample the terrain at a new longitude per frame.
export function createGlobeRenderer(canvas: HTMLCanvasElement, dark: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = WIDTH * dpr;
  canvas.height = HEIGHT * dpr;
  ctx.scale(dpr, dpr);

  const sky = dark ? "#78f1db" : "#da598e";
  const water = dark ? ["#294e93", "#396fc1", "#3c9ac9"] : ["#639ede", "#4994ce", "#55afca"];
  const grass = dark ? ["#228c76", "#53c982", "#93e28f"] : ["#31906c", "#54b171", "#90c74e"];
  const grove = dark ? "#fa93bd" : "#e45390";
  const snow = dark ? "#c5e0fa" : "#8f84bd";
  const bee = { x: 0, y: 0, time: -Infinity };
  const grid: (Spot & { x: number; lat: number; shade: number })[] = [];
  for (let y = 74; y < HEIGHT; y += 8) {
    const lat = Math.asin((y - CENTER_Y) / RADIUS);
    for (let x = CENTER_X - RADIUS; x <= CENTER_X + RADIUS; x += 8) {
      const spot = plantAt(x, y, 0);
      if (!spot) continue;
      const light = Math.cos(spot.longitude) * Math.cos(lat);
      grid.push({ ...spot, x, lat, shade: 0.42 + 0.58 * light });
    }
  }

  return (garden: Garden, still: boolean) => {
    const { angle, time, flowers, hover } = garden;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    const latest = flowers.at(-1);
    const age = latest ? time - latest.planted : Infinity;
    const ripple = !still && latest && age < 0.55 ? projectFlower(latest, angle) : null;

    for (const { x, y, longitude, lat, shade } of grid) {
      // Whole longitudinal frequencies make the pattern seamless over repeated spins.
      const lon = longitude + angle;
      const terrain = Math.sin(lon * 2 + 0.5) * Math.cos(lat * 2.3) +
        Math.sin(lon * 5 - lat * 2) * 0.48 + Math.cos(lon * 3 + lat * 4) * 0.37;
      const detail = Math.sin(lon * 11 + lat * 7) * Math.cos(lon * 6 - lat * 13);
      let color;
      if (terrain > 1.08) color = snow;
      else if (terrain > 0.08) color = detail > 0.32 ? grove : grass[terrain > 0.7 ? 2 : terrain > 0.32 ? 1 : 0];
      else color = water[terrain < -0.62 ? 0 : terrain < -0.14 ? 1 : 2];

      const glow = hover && (x - hover.x) ** 2 + (y - hover.y) ** 2 < 23 ** 2;
      const size = glow || terrain > 0.08 ? 6 : 5;
      ctx.globalAlpha = glow ? 1 : shade;
      ctx.fillStyle = color;
      ctx.fillRect(x - (size >> 1), y - (size >> 1), size, size);
      if (terrain > 0.08) {
        ctx.fillStyle = "#ffffff63";
        ctx.fillRect(x - 3, y - 3, 3, 2);
      }
      if (ripple && Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - age * 128) < 5) {
        ctx.fillStyle = "#fff1ae";
        ctx.globalAlpha = (1 - age / 0.55) * 0.8;
        ctx.fillRect(x - 3, y - 3, 6, 6);
      }
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = sky;
    ctx.lineWidth = 2;
    ctx.shadowColor = sky;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(CENTER_X, CENTER_Y, RADIUS + 3, Math.PI, 2 * Math.PI);
    ctx.stroke();
    ctx.shadowBlur = 0;
    for (const flower of flowers) {
      drawFlower(ctx, flower, still ? 1 : time - flower.planted, angle);
    }
    if (hover) drawTarget(ctx, hover.x, hover.y);
    drawBee(ctx, garden, bee, still);
  };
}
