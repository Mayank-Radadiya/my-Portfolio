import assert from "node:assert/strict";
import test from "node:test";
import { plantAt, projectFlower, spinStep } from "../src/lib/pixel-globe.ts";

test("flowers stay on the same pixel of the rotating world, even across the seam", () => {
  const start = Math.PI * 2 - 0.1;
  for (const x of [150, 330, 510]) {
    const flower = plantAt(x, 210, start);
    assert.ok(flower);
    assert.equal(projectFlower(flower, start).x, x);
    assert.equal(projectFlower(flower, start).y, 210);
    assert.equal(projectFlower(flower, start + Math.PI), null);
    assert.equal(projectFlower(flower, start + 2 * Math.PI).x, x);
  }
});

test("the sky cannot be planted and flowers turn in the direction of the drag", () => {
  assert.equal(plantAt(120, 90, 0), null);
  assert.equal(plantAt(330, 30, 0), null);
  const flower = plantAt(330, 190, 0);
  assert.ok(projectFlower(flower, -0.5).x > 330);
  assert.ok(projectFlower(flower, 0.5).x < 330);
});

test("a flick coasts the same distance at different refresh rates and settles", () => {
  function simulate(fps) {
    let spin = { angle: 0, velocity: -4 };
    for (let step = 0; step < 2 * fps; step++) spin = spinStep(spin, 1 / fps);
    return spin;
  }
  const slow = simulate(30);
  const fast = simulate(120);
  assert.ok(Math.abs(slow.angle - fast.angle) < 0.001);
  assert.ok(slow.angle < -0.5 && slow.angle > -2);
  assert.ok(Math.abs(fast.velocity) < 0.01);
});
