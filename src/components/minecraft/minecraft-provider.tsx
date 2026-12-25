"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type BurstKind = "sakura" | "xp" | "heart" | "diamond" | "ember" | "moss";

export type BurstHandler = (
  x: number,
  y: number,
  kind: BurstKind,
  count?: number,
) => void;

interface MinecraftContextValue {
  particlesEnabled: boolean;
  toggleParticles: () => void;
  xp: number;
  level: number;
  xpProgress: number; // 0 to 100
  addXp: (amount?: number, x?: number, y?: number, kind?: BurstKind) => void;
  spawnBurst: BurstHandler;
  registerBurstHandler: (handler: BurstHandler | null) => void;
}

const PARTICLES_KEY = "mc-sakura-particles";
const XP_KEY = "mc-portfolio-xp";
const BASE_XP = 260; // Starts at Lv. 26 (B.Tech 2022–2026)

const MinecraftContext = createContext<MinecraftContextValue>({
  particlesEnabled: true,
  toggleParticles: () => {},
  xp: BASE_XP,
  level: 26,
  xpProgress: 0,
  addXp: () => {},
  spawnBurst: () => {},
  registerBurstHandler: () => {},
});

export function MinecraftProvider({ children }: { children: React.ReactNode }) {
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [xp, setXp] = useState(BASE_XP);
  const burstHandlerRef = useRef<BurstHandler | null>(null);

  useEffect(() => {
    try {
      const storedParticles = window.localStorage.getItem(PARTICLES_KEY);
      if (storedParticles !== null) {
        setParticlesEnabled(storedParticles === "true");
      }
      const storedXp = window.localStorage.getItem(XP_KEY);
      if (storedXp !== null) {
        const parsed = parseInt(storedXp, 10);
        if (!Number.isNaN(parsed) && parsed >= BASE_XP) {
          setXp(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleParticles = useCallback(() => {
    setParticlesEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(PARTICLES_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const registerBurstHandler = useCallback((handler: BurstHandler | null) => {
    burstHandlerRef.current = handler;
  }, []);

  const spawnBurst = useCallback<BurstHandler>((x, y, kind, count = 12) => {
    burstHandlerRef.current?.(x, y, kind, count);
  }, []);

  const addXp = useCallback(
    (amount = 2, x?: number, y?: number, kind: BurstKind = "xp") => {
      setXp((prev) => {
        const next = prev + amount;
        try {
          window.localStorage.setItem(XP_KEY, String(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
      if (typeof x === "number" && typeof y === "number") {
        burstHandlerRef.current?.(x, y, kind, 14);
      }
    },
    [],
  );

  const level = Math.floor(xp / 10);
  const xpProgress = (xp % 10) * 10;

  return (
    <MinecraftContext.Provider
      value={{
        particlesEnabled,
        toggleParticles,
        xp,
        level,
        xpProgress,
        addXp,
        spawnBurst,
        registerBurstHandler,
      }}
    >
      {children}
    </MinecraftContext.Provider>
  );
}

export function useMinecraft() {
  return useContext(MinecraftContext);
}
