"use client";

import { useEffect } from "react";

interface OnekoController {
  mount: () => void;
  unmount: () => void;
}

declare global {
  interface Window {
    __ONEKO__?: OnekoController;
    __ONEKO_SCRIPT_LOADING__?: boolean;
  }
}

export function Oneko() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;

    const mount = () => {
      if (!cancelled) window.__ONEKO__?.mount();
    };

    if (window.__ONEKO__) {
      mount();
      return () => {
        cancelled = true;
        window.__ONEKO__?.unmount();
      };
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-oneko="true"]',
    );

    if (existingScript) {
      existingScript.addEventListener("load", mount, { once: true });
      return () => {
        cancelled = true;
        existingScript.removeEventListener("load", mount);
        window.__ONEKO__?.unmount();
      };
    }

    if (window.__ONEKO_SCRIPT_LOADING__) return;
    window.__ONEKO_SCRIPT_LOADING__ = true;

    const script = document.createElement("script");
    script.src = "/oneko/oneko.js";
    script.defer = true;
    script.dataset.oneko = "true";
    script.addEventListener(
      "load",
      () => {
        window.__ONEKO_SCRIPT_LOADING__ = false;
        mount();
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => {
        window.__ONEKO_SCRIPT_LOADING__ = false;
      },
      { once: true },
    );
    document.body.prepend(script);

    return () => {
      cancelled = true;
      window.__ONEKO__?.unmount();
    };
  }, []);

  return null;
}

export default Oneko;
