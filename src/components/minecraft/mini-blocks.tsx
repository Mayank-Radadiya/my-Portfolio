"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PixelSakura,
  PixelDiamond,
  PixelEmerald,
  PixelGrassBlock,
  PixelCampfire,
} from "@/components/minecraft/pixel-icons";
import { useMinecraft, type BurstKind } from "@/components/minecraft/minecraft-provider";
import { useSound } from "@/components/sound-provider";
import { cn } from "@/lib/utils";

interface BiomeBlock {
  id: string;
  label: string;
  xpGain: number;
  burst: BurstKind;
  bgClass: string;
  renderIcon: () => React.ReactNode;
}

const BIOME_BLOCKS: readonly BiomeBlock[] = [
  {
    id: "sakura",
    label: "Cherry Blossom",
    xpGain: 2,
    burst: "sakura",
    bgClass: "from-sakura-100 to-sakura-200/80 dark:from-sakura-900/60 dark:to-sakura-900/30",
    renderIcon: () => <PixelSakura className="size-6" />,
  },
  {
    id: "grass",
    label: "Grass Block",
    xpGain: 1,
    burst: "moss",
    bgClass: "from-emerald-100 to-lime-100/70 dark:from-emerald-950/60 dark:to-lime-950/40",
    renderIcon: () => <PixelGrassBlock className="size-6" />,
  },
  {
    id: "emerald",
    label: "Emerald Ore",
    xpGain: 3,
    burst: "xp",
    bgClass: "from-emerald-100 to-teal-100/80 dark:from-emerald-950/70 dark:to-teal-950/40",
    renderIcon: () => <PixelEmerald className="size-6" />,
  },
  {
    id: "diamond",
    label: "Diamond Ore",
    xpGain: 4,
    burst: "diamond",
    bgClass: "from-cyan-100 to-sky-100/80 dark:from-cyan-950/70 dark:to-sky-950/40",
    renderIcon: () => <PixelDiamond className="size-6" />,
  },
  {
    id: "campfire",
    label: "Cozy Campfire",
    xpGain: 2,
    burst: "ember",
    bgClass: "from-amber-100 to-orange-100/80 dark:from-amber-950/70 dark:to-orange-950/40",
    renderIcon: () => <PixelCampfire className="size-6" />,
  },
];

interface FloatingPop {
  id: number;
  blockId: string;
  text: string;
}

export function MiniBlocks() {
  const { addXp, level, xpProgress } = useMinecraft();
  const { play } = useSound();
  const [hits, setHits] = useState<Record<string, number>>({});
  const [pops, setPops] = useState<FloatingPop[]>([]);

  const handleMine = (
    e: React.MouseEvent<HTMLButtonElement>,
    block: BiomeBlock,
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    play(block.id === "diamond" || block.id === "emerald" ? "xp" : "mine");
    addXp(block.xpGain, cx, cy, block.burst);

    setHits((prev) => ({ ...prev, [block.id]: (prev[block.id] || 0) + 1 }));

    const popId = Date.now() + Math.random();
    setPops((prev) => [...prev.slice(-6), { id: popId, blockId: block.id, text: `+${block.xpGain} XP` }]);
    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 800);
  };

  return (
    <div className="mc-panel p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-silkscreen text-[10px] uppercase tracking-wider text-sakura-600 dark:text-campfire-300">
            Mini Biome
          </span>
          <span className="text-[11px] text-muted-foreground">
            Tap any block to collect XP
          </span>
        </div>
        <span className="font-silkscreen text-[11px] text-emeraldmc-600 dark:text-emeraldmc-300 tabular-nums">
          Lv. {level}
        </span>
      </div>

      {/* Interactive 5-Slot Hotbar Blocks */}
      <div className="grid grid-cols-5 gap-2">
        {BIOME_BLOCKS.map((block) => {
          const hitCount = hits[block.id] || 0;
          const blockPops = pops.filter((p) => p.blockId === block.id);
          return (
            <button
              key={block.id}
              type="button"
              onMouseEnter={() => play("tick")}
              onClick={(e) => handleMine(e, block)}
              aria-label={`Mine ${block.label} for ${block.xpGain} XP`}
              title={`${block.label} (+${block.xpGain} XP)`}
              className={cn(
                "mc-slot group relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 cursor-pointer active:translate-y-0.5 select-none",
                "bg-gradient-to-b",
                block.bgClass,
              )}
            >
              <AnimatePresence>
                {blockPops.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ opacity: 1, y: 0, scale: 0.9 }}
                    animate={{ opacity: 0, y: -26, scale: 1.08 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-silkscreen text-[9px] font-bold text-emeraldmc-600 dark:text-emeraldmc-300 drop-shadow-[0_1px_0_rgba(0,0,0,0.4)] z-20"
                  >
                    {p.text}
                  </motion.span>
                ))}
              </AnimatePresence>

              <span className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:scale-110 group-active:scale-90">
                {block.renderIcon()}
              </span>
              <span className="hidden sm:block font-silkscreen text-[8px] text-foreground/75 truncate max-w-full">
                {block.id}
              </span>
              {hitCount > 0 && (
                <span className="absolute right-1 bottom-0.5 font-silkscreen text-[8px] font-bold text-foreground/90 tabular-nums">
                  {hitCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Segmented Minecraft XP Bar */}
      <div className="space-y-1">
        <div className="mc-xp-track h-2.5 w-full overflow-hidden">
          <div className="mc-xp-fill h-full" style={{ width: `${xpProgress}%` }} />
        </div>
      </div>
    </div>
  );
}

export default MiniBlocks;
