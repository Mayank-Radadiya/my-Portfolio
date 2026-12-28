export const WIDTH = 660;
export const HEIGHT = 310;
export const RADIUS = 252;
export const CENTER_X = WIDTH / 2;
export const CENTER_Y = 70 + RADIUS;

export interface Spot {
  longitude: number;
  y: number;
}

// Each horizontal slice is a circle. Keep longitude in world space so a
// flower can disappear behind the planet and return to its original tile.
function rowRadius(y: number) {
  return Math.sqrt(RADIUS ** 2 - (y - CENTER_Y) ** 2);
}

export function plantAt(x: number, y: number, angle: number): Spot | null {
  const radius = rowRadius(y);
  if (!radius || Math.abs(x - CENTER_X) >= radius) return null;
  return { longitude: angle + Math.asin((x - CENTER_X) / radius), y };
}

export function projectFlower(spot: Spot, angle: number) {
  const longitude = spot.longitude - angle;
  const depth = Math.cos(longitude);
  if (depth <= 0) return null;
  return {
    x: Math.round(CENTER_X + rowRadius(spot.y) * Math.sin(longitude)),
    y: spot.y,
    depth,
  };
}

// Integrate exponential drag over the whole interval, in seconds.
export function spinStep(spin: { angle: number; velocity: number }, seconds: number) {
  const decay = Math.exp(-4 * seconds);
  return {
    angle: spin.angle + (spin.velocity * (1 - decay)) / 4,
    velocity: spin.velocity * decay,
  };
}
