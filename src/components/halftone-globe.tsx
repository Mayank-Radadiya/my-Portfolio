"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { useInView } from "framer-motion";
import { useTheme } from "next-themes";
import { useSound } from "@/components/sound-provider";
import { createGlobeRenderer, type Garden } from "@/components/minecraft/globe-art";
import { PixelSakura } from "@/components/minecraft/pixel-icons";
import { CENTER_X, HEIGHT, WIDTH, plantAt, projectFlower, spinStep } from "@/lib/pixel-globe";
import styles from "./halftone-globe.module.css";

interface Drag {
  id: number;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  moved: boolean;
}

const MAX_FLOWERS = 32;
const FIRST_ROW = 114;
const LAST_ROW = 258;
const STEP_ANGLE = Math.PI / 5;

export function HalftoneGlobe({ onPlant }: { onPlant?: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const visible = useInView(canvas);
  const { resolvedTheme } = useTheme();
  const { play } = useSound();
  const hintId = useId();
  const [paused, setPaused] = useState(false);
  const [count, setCount] = useState(0);

  // Keep animation and pointer samples out of React's render cycle.
  const garden = useRef<Garden>({ angle: 0.2, time: 0, flowers: [], hover: null });
  const drag = useRef<Drag | null>(null);
  const velocity = useRef(0);
  const restUntil = useRef(0);
  const targetRow = useRef(186);
  const draw = useRef<() => void>();
  const still = useRef(false);

  useEffect(() => {
    if (!visible || !canvas.current) return;
    const render = createGlobeRenderer(canvas.current, resolvedTheme === "dark");
    if (!render) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const world = garden.current;
    let last = 0;
    let next = 0;
    let frame = 0;

    const paint = () => render(world, still.current);
    draw.current = paint;
    const tick = (now: number) => {
      const elapsed = now - last;
      // Render at 30 Hz during the idle orbit and at display speed during a flick.
      if (now >= next || Math.abs(velocity.current) > 0.05) {
        const seconds = Math.min(0.1, elapsed / 1000);
        last = now;
        if (now >= next) next = Math.max(now, next + 1000 / 30);
        world.time += seconds;
        if (!drag.current) {
          const spin = spinStep({ angle: world.angle, velocity: velocity.current }, seconds);
          world.angle = spin.angle;
          velocity.current = spin.velocity;
          if (!world.hover && world.time >= restUntil.current) world.angle += seconds * 0.16;
        }
        paint();
      }
      frame = requestAnimationFrame(tick);
    };

    function syncMotion() {
      cancelAnimationFrame(frame);
      still.current = paused || motion.matches;
      velocity.current = 0;
      paint();
      last = next = performance.now();
      if (!still.current) frame = requestAnimationFrame(tick);
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", syncMotion);
      draw.current = undefined;
    };
  }, [visible, resolvedTheme, paused]);

  function position(event: MouseEvent<HTMLButtonElement>) {
    const bounds = canvas.current!.getBoundingClientRect();
    return {
      x: Math.round((event.clientX - bounds.left) * WIDTH / bounds.width),
      y: Math.round((event.clientY - bounds.top) * HEIGHT / bounds.height),
    };
  }

  function begin(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      moved: false,
    };
    velocity.current = 0;
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    const world = garden.current;
    if (!gesture) {
      if (event.pointerType !== "touch") {
        world.hover = position(event);
        draw.current?.();
      }
      return;
    }
    if (event.pointerId !== gesture.id) return;
    if (!gesture.moved && Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < 6) return;
    gesture.moved = true;
    world.hover = null;
    const delta = (gesture.lastX - event.clientX) * 2.5 / event.currentTarget.offsetWidth;
    world.angle += delta;
    const speed = delta * 1000 / Math.max(8, event.timeStamp - gesture.lastTime);
    velocity.current = Math.max(-6, Math.min(6, speed));
    gesture.lastTime = event.timeStamp;
    gesture.lastX = event.clientX;
    draw.current?.();
  }

  function finish(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    if (!gesture || event.pointerId !== gesture.id) return;
    drag.current = null;
    if (still.current || event.type !== "pointerup" || event.timeStamp - gesture.lastTime > 90) {
      velocity.current = 0;
    }
    restUntil.current = garden.current.time + 2;
    if (!gesture.moved && event.type === "pointerup") plant(position(event));
  }

  function plant({ x, y }: { x: number; y: number }) {
    const world = garden.current;
    const spot = plantAt(x, y, world.angle);
    if (!spot) return;
    const flowers = world.flowers;
    const color = (flowers.at(-1)?.color ?? -1) + 1;
    // Replanting a visible tile changes its color without stacking sprites.
    const previous = flowers.findIndex((flower) => {
      const point = projectFlower(flower, world.angle);
      return point && Math.hypot(point.x - x, point.y - y) < 12;
    });
    if (previous >= 0) flowers.splice(previous, 1);
    else if (flowers.length >= MAX_FLOWERS) flowers.shift();
    flowers.push({ ...spot, color, planted: still.current ? -Infinity : world.time });
    setCount(flowers.length);
    world.hover = null;
    restUntil.current = world.time + 2.25;
    velocity.current = 0;
    draw.current?.();
    play("pop");
    onPlant?.();
  }

  function turn(direction: number) {
    const world = garden.current;
    const step = direction * STEP_ANGLE;
    // An impulse decays to a fifth turn of the visible hemisphere.
    if (still.current) world.angle += step;
    else velocity.current = step * 4;
    restUntil.current = world.time + 2;
    draw.current?.();
    play("tick");
  }

  function aim(offset = 0) {
    targetRow.current = Math.max(FIRST_ROW, Math.min(LAST_ROW, targetRow.current + offset));
    garden.current.hover = { x: CENTER_X, y: targetRow.current };
    draw.current?.();
  }

  function clearTarget() {
    garden.current.hover = null;
    draw.current?.();
  }

  return (
    <div role="group" aria-label="Pixel globe" className={styles.game}>
      <div className={styles.orbit}>
        <canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-hidden="true" className="pixel-art" />
        <button
          type="button"
          className={styles.surface}
          aria-label="Plant a flower on the globe"
          aria-describedby={hintId}
          onPointerDown={begin}
          onPointerMove={move}
          onPointerUp={finish}
          onPointerCancel={finish}
          onLostPointerCapture={finish}
          onPointerLeave={clearTarget}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) aim();
          }}
          onBlur={clearTarget}
          onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
            event.preventDefault();
            if (event.key === "ArrowUp" || event.key === "ArrowDown") {
              aim(event.key === "ArrowUp" ? -24 : 24);
            } else {
              aim();
              turn(event.key === "ArrowRight" ? -1 : 1);
            }
          }}
          onClick={(event) => {
            // Pointer releases are handled above, including drag cancellation.
            if (event.detail === 0) plant({ x: CENTER_X, y: targetRow.current });
          }}
        />
      </div>

      {(["left", "right"] as const).map((side) => (
        <button
          key={side}
          type="button"
          className={`${styles.turn} ${styles[side]}`}
          aria-label={`Rotate ${side}`}
          onClick={() => turn(side === "right" ? -1 : 1)}
        >
          <svg width="24" height="24" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
            <path transform={side === "right" ? "translate(12 0) scale(-1 1)" : undefined}
              d="M7 1h2v2H7v2H5v2h2v2h2v2H7V9H5V7H3V5h2V3h2z" />
          </svg>
        </button>
      ))}

      <div className={styles.guide}>
        <button
          type="button"
          className={styles.pause}
          aria-label={paused ? "Resume rotation" : "Pause rotation"}
          title={paused ? "Resume rotation" : "Pause rotation"}
          onClick={() => {
            setPaused(!paused);
            play("click");
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M3 2h3v2h3v2h3v4H9v2H6v2H3z" : "M3 2h4v12H3zm6 0h4v12H9z"} />
          </svg>
        </button>
        <span id={hintId}>
          Drag to spin. Tap to plant.
          <span className="sr-only"> Left and right rotate. Up and down aim. Enter or Space plants a flower.</span>
        </span>
        <span className={styles.count} role="status">
          <PixelSakura className="size-4" />
          {count}<span className="sr-only"> {count === 1 ? "flower" : "flowers"} planted</span>
        </span>
      </div>
    </div>
  );
}

export default HalftoneGlobe;
