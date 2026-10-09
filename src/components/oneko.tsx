"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __ONEKO_LOADED__?: boolean;
  }
}

export function Oneko() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.__ONEKO_LOADED__) return;
    window.__ONEKO_LOADED__ = true;

    const script = document.createElement("script");
    script.src = "/oneko/oneko.js";
    script.defer = true;
    document.body.prepend(script);
  }, []);

  return null;
}

export default Oneko;
