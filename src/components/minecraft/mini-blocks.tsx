"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { useInView } from "framer-motion";
import { useSound } from "@/components/sound-provider";
import { type BurstKind, useMinecraft } from "./minecraft-provider";
import { StopIcon, type StopKind } from "./biome-art";
import { Railway } from "./railway";
import { MinecartCat } from "./minecart-cat";
import { PixelHeart, PixelPickaxe } from "./pixel-icons";
import { SpawnSign } from "./spawn-sign";
import styles from "./mini-blocks.module.css";

interface Stop {
  id: StopKind;
  label: string;
  xp: number;
  burst: BurstKind;
  color: string;
}

const STOPS: readonly Stop[] = [
  { id: "sakura", label: "Sakura", xp: 2, burst: "sakura", color: "#ff99bd" },
  { id: "grass", label: "Grass", xp: 1, burst: "moss", color: "#b3ed71" },
  { id: "emerald", label: "Emerald", xp: 3, burst: "xp", color: "#4df6ae" },
  { id: "diamond", label: "Diamond", xp: 4, burst: "diamond", color: "#6be1ff" },
  { id: "campfire", label: "Campfire", xp: 2, burst: "ember", color: "#ffaf58" },
];

const CENTER = Math.floor(STOPS.length / 2);

interface Journey {
  at: number;
  distance: number;
  visits: Partial<Record<StopKind, number>>;
  action: "idle" | "ride" | "pet" | "ring";
  turn: number;
  rings: number;
}

export function MiniBlocks() {
  const { addXp, level, xpProgress, particlesEnabled } = useMinecraft();
  const { play, playNote } = useSound();
  const panel = useRef<HTMLElement>(null);
  const visible = useInView(panel, { amount: 0.12 });
  const [trip, setTrip] = useState<Journey>({
    at: CENTER, distance: 0, visits: {}, action: "idle", turn: 0, rings: 0,
  });

  const stop = STOPS[trip.at];
  const visited = Object.keys(trip.visits).length;
  const complete = visited === STOPS.length;
  const celebrate = complete && (trip.action !== "ride" || trip.visits[stop.id] === 1);
  const travel = trip.distance ? 240 + Math.abs(trip.distance) * 165 : 0;

  function visit(event: MouseEvent<HTMLButtonElement>, index: number) {
    const target = STOPS[index];
    play(target.id === "diamond" || target.id === "emerald" ? "xp" : "mine");
    if (particlesEnabled) {
      const rect = event.currentTarget.getBoundingClientRect();
      addXp(target.xp, rect.left + rect.width / 2, rect.top + rect.height / 2, target.burst);
    } else {
      addXp(target.xp);
    }
    setTrip((prev) => ({
      ...prev,
      at: index,
      distance: index - prev.at,
      visits: { ...prev.visits, [target.id]: (prev.visits[target.id] ?? 0) + 1 },
      action: "ride",
      turn: prev.turn + 1,
    }));
  }

  function greet(action: "pet" | "ring") {
    if (complete) play("success");
    else if (action === "ring") playNote(5);
    else play("pop");

    setTrip((prev) => ({
      ...prev,
      action,
      distance: 0,
      turn: prev.turn + 1,
      rings: prev.rings + Number(action === "ring"),
    }));
  }

  return (
    <section ref={panel} aria-label="Mini Biome" className={styles.biome} data-active={visible}>
      <div
        className={styles.scene}
        style={{
          "--travel": `${travel}ms`,
          "--turns": `${trip.distance * 1.6}turn`,
          "--lean": `${Math.sign(trip.distance) * -5}deg`,
          "--accent": visited ? stop.color : "#ffcf67",
        } as CSSProperties}
      >
        <Railway rings={trip.rings} particles={particlesEnabled} />
        <SpawnSign complete={complete} rings={trip.rings} onRing={() => greet("ring")} />

        {/* The track and stop buttons share the same inset and five column centers. */}
        <div
          className={styles.carriage}
          style={{ transform: `translateX(${(trip.at - CENTER) * 100 / STOPS.length}%)` }}
        >
          <button
            className={styles.pet}
            type="button"
            aria-label={complete ? "Pet the cat and replay the fireworks" : "Pet the cat"}
            title="Pet the cat"
            onClick={() => greet("pet")}
          >
            <span key={trip.turn} className={styles.conductor} data-action={trip.action}>
              <MinecartCat pin={visited ? stop.id : undefined} />
              {(trip.action === "ride" || trip.action === "pet") && (
                <span className={styles.bubble} aria-hidden="true">
                  {trip.action === "ride" ? `+${stop.xp} XP` : <PixelHeart className="size-4" />}
                </span>
              )}
            </span>
          </button>
        </div>
        <div className={styles.track} aria-hidden="true" />
        {celebrate && (
          <div key={trip.turn} className={styles.fireworks} aria-hidden="true">
            {STOPS.map(({ id, color }) => <i key={id} style={{ color }} />)}
          </div>
        )}
      </div>

      <div className={styles.stops}>
        {STOPS.map(({ id, label, xp, color }, index) => {
          const count = trip.visits[id] ?? 0;
          return (
            <button
              key={id}
              type="button"
              className={styles.stop}
              style={{ "--gem": color } as CSSProperties}
              aria-label={`Mine ${label} for ${xp} XP${count ? `, collected ${count} times` : ""}`}
              title={`${label} (+${xp} XP)`}
              aria-current={index === trip.at ? "location" : undefined}
              data-visited={count > 0}
              onMouseEnter={() => play("tick")}
              onClick={(event) => visit(event, index)}
            >
              <span key={count} className={count ? styles.picked : undefined}>
                <StopIcon kind={id} />
                {count > 0 && <span className={styles.count}>{count}</span>}
              </span>
              {label}
            </button>
          );
        })}
      </div>

      <div className={styles.hud}>
        <h2><PixelPickaxe className="size-4" />Mini Biome</h2>
        <p>{complete ? "Ring the bell for fireworks" : "Pick a stop or ring the bell"}</p>
        <span>Lv. {level}</span>
        <div className={styles.meter} aria-hidden="true">
          <div style={{ transform: `scaleX(${xpProgress / 100})` }} />
        </div>
      </div>
      <span role="status" className="sr-only">
        {trip.action === "ring" && (trip.rings % 2 ? "Train heading to the clock tower. " : "Train heading back across the bridge. ")}
        {stop.label}. Level {level}, {xpProgress / 10} of 10 XP. {visited} of {STOPS.length} stops visited.
        {complete && " Ring the bell on the Spawn Sign to replay the fireworks."}
      </span>
    </section>
  );
}

export default MiniBlocks;
