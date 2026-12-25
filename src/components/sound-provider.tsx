"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { soundEngine, type SoundEffect } from "@/lib/sound-engine";

interface SoundContextValue {
  enabled: boolean;
  play: (effect: SoundEffect) => void;
  playNote: (step?: number) => void;
  toggle: () => void;
  setEnabled: (value: boolean) => void;
}

const STORAGE_KEY = "precision-studio-sound";

const SoundContext = createContext<SoundContextValue>({
  enabled: true,
  play: () => {},
  playNote: () => {},
  toggle: () => {},
  setEnabled: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabledState] = useState(true);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        setEnabledState(stored === "true");
      }
    } catch {
      // ignore storage errors
    }

    // Unlock audio context on first user gesture
    const unlock = () => {
      soundEngine.unlock();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  const setEnabled = useCallback((value: boolean) => {
    setEnabledState(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // ignore storage errors
    }
  }, []);

  const play = useCallback(
    (effect: SoundEffect) => {
      if (!enabled) return;
      soundEngine.play(effect);
    },
    [enabled],
  );

  const playNote = useCallback(
    (step = 0) => {
      if (!enabled) return;
      soundEngine.playNote(step);
    },
    [enabled],
  );

  const toggle = useCallback(() => {
    const next = !enabled;
    setEnabled(next);
    // Always give audible feedback when turning sound ON, and soft off-click before muting
    soundEngine.play(next ? "toggleOn" : "toggleOff");
  }, [enabled, setEnabled]);

  return (
    <SoundContext.Provider value={{ enabled, play, playNote, toggle, setEnabled }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
