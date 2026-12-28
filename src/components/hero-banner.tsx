"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useTheme } from "next-themes";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import {
  PixelMusicNote,
  PixelSakura,
  PixelCampfire,
  PixelHeart,
  PixelBee,
} from "@/components/minecraft/pixel-icons";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { useSound } from "@/components/sound-provider";
import { cn } from "@/lib/utils";

const TARGET_VOLUME = 0.65;
const FADE_MS = 450;

/** Deterministic ember sparks rising right above the campfire flame (x: ~25%-39%) */
const CAMPFIRE_EMBERS = [
  { left: "26%", bottom: "24%", delay: "0s", dur: "3.1s", drift: "16px", size: 3, color: "#ffe985" },
  { left: "30%", bottom: "26%", delay: "0.9s", dur: "3.6s", drift: "-10px", size: 2, color: "#f7a83e" },
  { left: "33%", bottom: "28%", delay: "1.7s", dur: "2.9s", drift: "22px", size: 3, color: "#ff9b42" },
  { left: "28%", bottom: "22%", delay: "2.4s", dur: "3.8s", drift: "8px", size: 2, color: "#fff5b8" },
  { left: "35%", bottom: "25%", delay: "1.2s", dur: "3.3s", drift: "-14px", size: 2, color: "#ffd27a" },
] as const;

/** Tiny drifting petals detaching from the cherry blossom canopy inside the window */
const CANOPY_PETALS = [
  { left: "8%", delay: "0s", dur: "5.2s", drift: "58px", color: "#ffcade" },
  { left: "18%", delay: "2.1s", dur: "6.1s", drift: "72px", color: "#f8a3c2" },
  { left: "72%", delay: "1.0s", dur: "5.6s", drift: "-48px", color: "#ffdae9" },
  { left: "86%", delay: "3.4s", dur: "6.4s", drift: "-62px", color: "#f8a3c2" },
  { left: "46%", delay: "4.2s", dur: "5.8s", drift: "44px", color: "#ffcade" },
] as const;

/** Pulsing aurora fireflies drifting across the upper sky */
const FIREFLIES = [
  { left: "44%", top: "18%", delay: "0s", dur: "3.4s", x: "10px", y: "-7px", color: "#8bf7c7" },
  { left: "58%", top: "12%", delay: "1.3s", dur: "4.1s", x: "-12px", y: "6px", color: "#ffe985" },
  { left: "66%", top: "28%", delay: "2.2s", dur: "3.6s", x: "8px", y: "-9px", color: "#7ce8ff" },
  { left: "19%", top: "30%", delay: "0.7s", dur: "4.4s", x: "6px", y: "5px", color: "#ffd27a" },
] as const;

/** Crisp overhanging pixel cherry blossom canopy cluster */
function BlossomCluster({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 26"
      className={cn(
        "pointer-events-none select-none w-20 sm:w-24 h-auto drop-shadow-[0_2px_0_rgba(45,18,30,0.34)]",
        flip && "-scale-x-100",
      )}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Cherry branch bark */}
      <rect x="0" y="0" width="22" height="5" fill="#5e3238" />
      <rect x="14" y="4" width="10" height="3" fill="#472328" />
      {/* Blossom leaves */}
      <rect x="0" y="0" width="46" height="7" fill="#f8a3c2" />
      <rect x="0" y="7" width="34" height="5" fill="#f8a3c2" />
      <rect x="4" y="12" width="12" height="5" fill="#ee74a2" />
      <rect x="20" y="12" width="10" height="4" fill="#ffcade" />
      <rect x="44" y="0" width="11" height="5" fill="#ffcade" />
      <rect x="50" y="5" width="5" height="3" fill="#ee74a2" />
      {/* Highlights */}
      <rect x="2" y="1" width="9" height="3" fill="#ffdae9" />
      <rect x="16" y="2" width="11" height="3" fill="#ffdae9" />
      <rect x="32" y="2" width="9" height="2" fill="#ffdae9" />
      <rect x="8" y="8" width="7" height="3" fill="#ffdae9" />
      {/* Hanging tiny petal tips */}
      <rect x="7" y="17" width="4" height="4" fill="#ffcade" />
      <rect x="26" y="16" width="3" height="4" fill="#f8a3c2" />
      <rect x="42" y="9" width="3" height="3" fill="#ffdae9" />
      {/* Shade pixels */}
      <rect x="0" y="9" width="4" height="3" fill="#d9598b" />
      <rect x="13" y="10" width="5" height="2" fill="#d9598b" />
    </svg>
  );
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
}

/** Atmospheric looping Minecraft campfire video banner with parallax, embers, petals, and interactive cat */
export function HeroBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeRafRef = useRef<number>(0);
  const statusTimerRef = useRef<number | null>(null);

  const [soundOn, setSoundOn] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [statusChip, setStatusChip] = useState<string | null>(null);
  const [catHovered, setCatHovered] = useState(false);

  const { resolvedTheme } = useTheme();
  const { play } = useSound();
  const { addXp, spawnBurst, particlesEnabled } = useMinecraft();
  const prefersReduced = useReducedMotion();

  // Cursor-driven subtle diorama parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const videoX = useSpring(useTransform(mouseX, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 26,
  });
  const videoY = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 26,
  });
  const canopyX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 26,
  });
  const canopyY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 26,
  });

  // Subtle scroll-linked depth zoom as you scroll down
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 16]);

  const showStatus = useCallback((label: string) => {
    setStatusChip(label);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatusChip(null);
      statusTimerRef.current = null;
    }, 1250);
  }, []);

  useEffect(() => {
    setMounted(true);
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.volume = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      video.pause();
      setIsPlaying(false);
    } else {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }

    return () => {
      cancelAnimationFrame(fadeRafRef.current);
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  const fadeVolume = (to: number, onDone?: () => void) => {
    const video = videoRef.current;
    if (!video) return;

    cancelAnimationFrame(fadeRafRef.current);
    const from = video.volume;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / FADE_MS);
      const eased = 0.5 * (1 - Math.cos(Math.PI * progress));
      video.volume = from + (to - from) * eased;

      if (progress < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        onDone?.();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  };

  const handleToggleSound = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (soundOn) {
      play("toggleOff");
      setSoundOn(false);
      showStatus("BGM Muted");
      fadeVolume(0, () => {
        video.muted = true;
      });
    } else {
      play("toggleOn");
      setSoundOn(true);
      showStatus("♪ Campfire BGM");
      video.muted = false;
      if (video.paused) {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            setSoundOn(false);
            video.muted = true;
          });
      }
      fadeVolume(TARGET_VOLUME);
    }
  };

  const handleTogglePlay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      play("click");
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          showStatus("▶ Resumed");
        })
        .catch(() => {});
    } else {
      play("close");
      video.pause();
      setIsPlaying(false);
      showStatus("❚❚ Paused");
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCatHovered(false);
  };

  const handleFrameClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    // Easter egg: tapping near the white kitten in bottom-right pets the cat!
    const nearCat = relX >= 0.72 && relY >= 0.45;
    if (nearCat) {
      play("pop");
      addXp(1, e.clientX, e.clientY, "heart");
      showStatus("purr! +1 XP");
      const id = Date.now() + Math.random();
      setHearts((prev) => [
        ...prev.slice(-4),
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ]);
      window.setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 950);
      return;
    }

    // Tapping near the campfire stokes warm embers!
    const nearFire = relX >= 0.2 && relX <= 0.44 && relY >= 0.45;
    if (nearFire) {
      play("xp");
      spawnBurst(e.clientX, e.clientY, "ember", 14);
      showStatus("Campfire stoked");
      return;
    }

    play("tick");
    spawnBurst(
      e.clientX,
      e.clientY,
      resolvedTheme === "dark" ? "ember" : "sakura",
      10,
    );
  };

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const showFx = mounted && !prefersReduced && isPlaying && particlesEnabled;

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[204px] sm:h-[244px] select-none"
    >
      {/* Ambient campfire warmth / sakura rim halo behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 -z-10 transition-opacity duration-700"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 46% 58% at 28% 82%, rgba(246,166,63,0.28) 0%, transparent 72%), radial-gradient(ellipse 52% 45% at 62% 18%, rgba(83,216,184,0.16) 0%, transparent 72%)"
            : "radial-gradient(ellipse 55% 60% at 30% 80%, rgba(248,163,194,0.34) 0%, transparent 72%), radial-gradient(ellipse 50% 48% at 74% 25%, rgba(255,214,158,0.28) 0%, transparent 72%)",
          animation: prefersReduced ? undefined : "mc-campfire-glow 4.6s ease-in-out infinite",
        }}
      />

      {/* Framed Interactive Campfire Window */}
      <div
        onClick={handleFrameClick}
        role="region"
        aria-label="Interactive Minecraft campfire scene — click the campfire or kitten for surprises"
        className="group/banner relative size-full overflow-hidden bg-[#12131b] border-2 border-[var(--line-strong)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_6px_22px_rgba(0,0,0,0.22)] cursor-pointer"
      >
        {/* Parallax + Scroll-Zoom Video Layers (separated so transforms never conflict) */}
        <motion.div
          style={prefersReduced ? undefined : { scale: scrollScale, y: scrollY }}
          className="absolute inset-0 scale-[1.04]"
        >
          <motion.div
            style={prefersReduced ? undefined : { x: videoX, y: videoY }}
            className="size-full"
          >
            <video
              ref={videoRef}
              src="/minecraft-campfire-wallpaper-1920x1080.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Minecraft campfire animated banner with calm music"
              className={cn(
                "size-full object-cover object-center transition-[filter] duration-700",
                isDark
                  ? "brightness-[0.98] contrast-[1.04]"
                  : "brightness-[1.06] saturate-[1.08]",
              )}
            />
          </motion.div>
        </motion.div>

        {/* Daylight Sunbeam Rays vs Night Aurora Shimmer */}
        {!isDark ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-6 h-[150%] w-28 bg-gradient-to-b from-amber-100/60 via-pink-100/20 to-transparent blur-xl"
            style={{
              animation: prefersReduced
                ? undefined
                : "mc-sunbeam-sweep 7.5s ease-in-out infinite",
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-emerald-400/12 via-teal-300/6 to-transparent"
          />
        )}

        {/* Crisp vignette + subtle bottom warmth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDark
              ? "linear-gradient(to top, rgba(14,15,22,0.52) 0%, transparent 44%, rgba(14,15,22,0.22) 100%)"
              : "linear-gradient(to top, rgba(84,32,54,0.26) 0%, rgba(255,214,230,0.06) 52%, rgba(255,232,240,0.2) 100%)",
          }}
        />

        {/* Campfire Rising Pixel Embers (positioned right over the flame in the video) */}
        {showFx && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {CAMPFIRE_EMBERS.map((ember, idx) => (
              <span
                key={idx}
                className="absolute block"
                style={
                  {
                    left: ember.left,
                    bottom: ember.bottom,
                    width: ember.size,
                    height: ember.size,
                    backgroundColor: ember.color,
                    boxShadow: `0 0 6px ${ember.color}`,
                    animation: `mc-ember-rise ${ember.dur} ease-out ${ember.delay} infinite`,
                    "--ember-drift": ember.drift,
                  } as React.CSSProperties
                }
              />
            ))}

            {/* Drifting sakura petals detaching across the frame */}
            {CANOPY_PETALS.map((p, idx) => (
              <span
                key={`p-${idx}`}
                className="absolute top-0 block w-[5px] h-[3px]"
                style={
                  {
                    left: p.left,
                    backgroundColor: p.color,
                    animation: `mc-video-petal ${p.dur} linear ${p.delay} infinite`,
                    "--petal-drift": p.drift,
                  } as React.CSSProperties
                }
              />
            ))}

            {/* Night: glowing fireflies in the aurora sky | Day: cruising tiny pixel bee */}
            {isDark ? (
              FIREFLIES.map((f, idx) => (
                <span
                  key={`f-${idx}`}
                  className="absolute block size-[3px]"
                  style={
                    {
                      left: f.left,
                      top: f.top,
                      backgroundColor: f.color,
                      boxShadow: `0 0 8px ${f.color}`,
                      animation: `mc-firefly-pulse ${f.dur} ease-in-out ${f.delay} infinite`,
                      "--fly-x": f.x,
                      "--fly-y": f.y,
                    } as React.CSSProperties
                  }
                />
              ))
            ) : (
              <span
                className="absolute left-[14%] top-[28%] opacity-90 drop-shadow-[0_2px_0_rgba(0,0,0,0.2)]"
                style={{ animation: "mc-bee-cruise 8.5s ease-in-out infinite" }}
              >
                <PixelBee className="w-5 h-4" />
              </span>
            )}
          </div>
        )}

        {/* Invisible cute hover zone over the white kitten for subtle tooltip hint */}
        <div
          aria-hidden="true"
          onMouseEnter={() => setCatHovered(true)}
          onMouseLeave={() => setCatHovered(false)}
          className="absolute right-[3%] bottom-0 w-[24%] h-[50%] z-10"
        >
          <AnimatePresence>
            {catHovered && (
              <motion.span
                initial={{ opacity: 0, y: 4, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 2, scale: 0.9 }}
                transition={{ duration: 0.14 }}
                className="pointer-events-none absolute right-2 -top-4 inline-flex items-center gap-1 mc-tooltip px-1.5 py-0.5 font-silkscreen text-[7.5px] text-sakura-200 whitespace-nowrap"
              >
                <PixelHeart className="size-2.5" filled />
                <span>pet me</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Floating pixel hearts burst when petting the kitten */}
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.span
              key={h.id}
              initial={{ opacity: 1, y: 0, scale: 0.7 }}
              animate={{ opacity: 0, y: -38, scale: 1.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="pointer-events-none absolute z-30"
              style={{ left: h.x - 8, top: h.y - 8 }}
            >
              <PixelHeart className="size-4" filled />
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Top Center Transient Status Feedback Pill */}
        <AnimatePresence>
          {statusChip && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.94 }}
              transition={{ duration: 0.16 }}
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-3 z-30 mc-tooltip px-2.5 py-1 font-silkscreen text-[8.5px] text-campfire-300 whitespace-nowrap"
            >
              {statusChip}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sleek Top-Right Translucent Control Pill (Pause/Play + BGM with EQ) */}
        <div
          className="absolute right-2.5 top-2.5 z-30 flex items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause campfire video" : "Play campfire video"}
            title={isPlaying ? "Pause Scene" : "Resume Scene"}
            className="flex size-7 items-center justify-center bg-[#111218]/65 text-white/90 backdrop-blur-md border border-white/15 hover:bg-[#111218]/85 hover:border-white/30 transition-all cursor-pointer active:scale-95"
          >
            {isPlaying ? (
              <Pause className="size-3" />
            ) : (
              <Play className="size-3 translate-x-[0.5px]" />
            )}
          </button>

          <div className="relative">
            {soundOn && !prefersReduced && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1 text-campfire-300 animate-mc-note"
              >
                <PixelMusicNote className="size-3" />
              </span>
            )}
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundOn ? "Mute calm music" : "Play calm music"}
              title={soundOn ? "Mute Campfire Music" : "Play Campfire Music"}
              className={cn(
                "flex h-7 items-center gap-1.5 px-2 backdrop-blur-md border font-silkscreen text-[8.5px] transition-all cursor-pointer active:scale-95",
                soundOn
                  ? "bg-emeraldmc-600/80 text-white border-emeraldmc-300/60"
                  : "bg-[#111218]/65 text-white/90 border-white/15 hover:bg-[#111218]/85 hover:border-white/30",
              )}
            >
              {soundOn ? (
                <>
                  <Volume2 className="size-3" />
                  {/* Tiny live pixel equalizer bars */}
                  <span aria-hidden="true" className="flex items-end gap-[2px] h-2.5">
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <span
                        key={i}
                        className="w-[2px] h-full bg-emeraldmc-300 origin-bottom"
                        style={{
                          animation: prefersReduced
                            ? undefined
                            : `mc-eq-bar 0.75s ease-in-out ${delay}s infinite`,
                        }}
                      />
                    ))}
                  </span>
                </>
              ) : (
                <>
                  <VolumeX className="size-3 text-white/75" />
                  <span className="hidden sm:inline">BGM</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Minimal Biome Tag centered along bottom edge (clear of avatar, campfire, kitten & blossoms) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2 bottom-2.5 z-20 bg-[#111218]/65 text-white/90 backdrop-blur-md border border-white/15 px-2.5 py-1 font-silkscreen text-[8px] opacity-0 group-hover/banner:opacity-100 transition-opacity duration-200 whitespace-nowrap"
        >
          {isDark ? (
            <>
              <PixelCampfire className="size-3" />
              <span className="text-campfire-300">Aurora Campfire</span>
            </>
          ) : (
            <>
              <PixelSakura className="size-3" />
              <span className="text-sakura-200">Cherry Grove</span>
            </>
          )}
        </div>
      </div>

      {/* Overhanging Pixel Cherry Blossom Branches (counter-parallax for depth!) */}
      <motion.div
        style={prefersReduced ? undefined : { x: canopyX, y: canopyY }}
        className="pointer-events-none absolute -top-2.5 -left-2 z-20 origin-top-left animate-mc-sway"
      >
        <BlossomCluster />
      </motion.div>
      <motion.div
        style={prefersReduced ? undefined : { x: canopyX, y: canopyY }}
        className="pointer-events-none absolute -top-2.5 -right-2 z-20 origin-top-right animate-mc-sway"
      >
        <BlossomCluster flip />
      </motion.div>
    </motion.div>
  );
}

export default HeroBanner;
