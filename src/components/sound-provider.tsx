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
  // Show the default immediately, but wait for the saved preference before starting audio.
  const [preference, setPreference] = useState<boolean | null>(null);
  const enabled = preference ?? true;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      setPreference(stored !== "false");
    } catch {
      setPreference(true);
    }
  }, []);

  useEffect(() => {
    if (preference) return soundEngine.observeReady(setReady);
  }, [preference]);

  useEffect(() => {
    if (!preference || ready) return;

    // Keep listening until audio is running. Touch may only unlock on release.
    const unlock = () => soundEngine.unlock();
    const events = ["pointerdown", "pointerup", "keydown", "click"];
    events.forEach((event) => window.addEventListener(event, unlock, true));

    return () => {
      events.forEach((event) => window.removeEventListener(event, unlock, true));
    };
  }, [preference, ready]);

  const setEnabled = useCallback((value: boolean) => {
    setPreference(value);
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
