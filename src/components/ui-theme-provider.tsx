"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type UiTheme = "clean" | "minecraft";

export const UI_THEME_STORAGE_KEY = "portfolio-ui-theme";
export const DEFAULT_UI_THEME: UiTheme = "minecraft";

interface UiThemeContextValue {
  uiTheme: UiTheme;
  isClean: boolean;
  isMinecraft: boolean;
  mounted: boolean;
  setUiTheme: (next: UiTheme, origin?: { x: number; y: number }) => void;
  toggleUiTheme: (origin?: { x: number; y: number }) => void;
}

const UiThemeContext = createContext<UiThemeContextValue>({
  uiTheme: DEFAULT_UI_THEME,
  isClean: false,
  isMinecraft: true,
  mounted: false,
  setUiTheme: () => {},
  toggleUiTheme: () => {},
});

function parseUiTheme(value: string | null | undefined): UiTheme | null {
  if (value === "clean" || value === "minecraft") return value;
  return null;
}

function applyUiThemeAttr(theme: UiTheme) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-ui-theme", theme);
  }
}

export function UiThemeProvider({ children }: { children: React.ReactNode }) {
  const [uiTheme, setUiThemeState] = useState<UiTheme>(DEFAULT_UI_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let resolved: UiTheme = DEFAULT_UI_THEME;

    try {
      const params = new URLSearchParams(window.location.search);
      const queryTheme = parseUiTheme(params.get("theme"));
      const attrTheme = parseUiTheme(
        document.documentElement.getAttribute("data-ui-theme"),
      );
      const storedTheme = parseUiTheme(
        window.localStorage.getItem(UI_THEME_STORAGE_KEY),
      );

      resolved = queryTheme ?? attrTheme ?? storedTheme ?? DEFAULT_UI_THEME;

      if (queryTheme) {
        window.localStorage.setItem(UI_THEME_STORAGE_KEY, queryTheme);
      }
    } catch {
      // ignore storage/query errors
    }

    applyUiThemeAttr(resolved);
    setUiThemeState(resolved);
    setMounted(true);
  }, []);

  const setUiTheme = useCallback(
    (next: UiTheme, origin?: { x: number; y: number }) => {
      if (next === uiTheme) return;

      const commit = () => {
        applyUiThemeAttr(next);
        setUiThemeState(next);
        try {
          window.localStorage.setItem(UI_THEME_STORAGE_KEY, next);
          const url = new URL(window.location.href);
          if (url.searchParams.has("theme")) {
            url.searchParams.delete("theme");
            window.history.replaceState(
              window.history.state,
              "",
              `${url.pathname}${url.search}${url.hash}`,
            );
          }
        } catch {
          // ignore storage/history errors
        }
      };

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!origin || !doc.startViewTransition || prefersReduced) {
        commit();
        return;
      }

      const endRadius = Math.hypot(
        Math.max(origin.x, window.innerWidth - origin.x),
        Math.max(origin.y, window.innerHeight - origin.y),
      );

      const transition = doc.startViewTransition(commit);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${origin.x}px ${origin.y}px)`,
                `circle(${endRadius}px at ${origin.x}px ${origin.y}px)`,
              ],
            },
            {
              duration: 460,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [uiTheme],
  );

  const toggleUiTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      setUiTheme(uiTheme === "minecraft" ? "clean" : "minecraft", origin);
    },
    [uiTheme, setUiTheme],
  );

  return (
    <UiThemeContext.Provider
      value={{
        uiTheme,
        isClean: uiTheme === "clean",
        isMinecraft: uiTheme === "minecraft",
        mounted,
        setUiTheme,
        toggleUiTheme,
      }}
    >
      {children}
    </UiThemeContext.Provider>
  );
}

export function useUiTheme() {
  return useContext(UiThemeContext);
}
