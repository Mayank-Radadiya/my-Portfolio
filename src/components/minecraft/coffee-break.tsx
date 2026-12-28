"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { HalftoneGlobe } from "@/components/halftone-globe";
import { useSound } from "@/components/sound-provider";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PixelHeart, PixelSakura, PixelSparkle } from "./pixel-icons";
import styles from "./coffee-break.module.css";

function CoffeeCat() {
  return (
    <svg viewBox="0 0 100 52" shapeRendering="crispEdges" aria-hidden="true">
      {/* A striped tail curls up behind the cat. */}
      <g className={styles.tail}>
        <path fill="#352034" d="M29 46H17v-2h-4v-3h-3v-5H8V25h2v-2h6v2h2v10h2v2h9z" />
        <path fill="#f59a51" d="M28 44H18v-2h-4v-3h-2v-4h-2v-9h1v-1h4v1h1v10h3v3h9z" />
        <path fill="#c05a37" d="M10 31h6v3h-6zm4 8h2v-3h3v2h-1v3h-4z" />
        <path fill="#fff1d6" d="M10 26h1v-1h4v1h1v3h-6z" />
      </g>
      {/* Cream coat, mint neckerchief and bell */}
      <path fill="#352034" d="M23 32h25v4h2v5h2v6H19v-8h2v-4h2z" />
      <path fill="#e6bca9" d="M25 34h21v3h2v5h2v4H21v-6h2v-4h2z" />
      <path fill="#fff7e2" d="M28 36h16v3h2v7H24v-6h4z" />
      <path fill="#215360" d="M24 33h23v4h-4v2h-5v2h-6v-2h-5v-2h-3z" />
      <path fill="#53dcc4" d="M25 33h20v3h-6v2h-7v-1h-5v-2h-2z" />
      <path fill="#995133" d="M35 37h4v1h1v3h-1v1h-4v-1h-1v-3h1z" />
      <path fill="#ffd861" d="M35 38h4v3h-4z" />
      <path fill="#fff7c2" d="M35 38h2v1h-2z" />
      <g className={styles.head}>
        <path fill="#352034" d="M18 26h1V11h2V9h5v2h3v2h3v2h10v-2h3v-2h3V9h5v2h1v15h1v5h-2v2h-3v2h-5v1H28v-1h-5v-2h-3v-2h-2z" />
        <path fill="#e8c0b1" d="M20 26h1V11h4v2h3v2h3v2h12v-2h3v-2h3v-2h3v15h1v4h-2v2h-3v1h-4v1H28v-1h-4v-2h-2v-1h-2z" />
        <path fill="#fff6df" d="M20 26h1V11h4v2h3v2h3v2h12v-2h3v-2h3v-2h2v16h1v2h-3v2h-4v1H27v-1h-4v-2h-3z" />
        <path fill="#f69c51" d="M21 11h4v2h3v2h3v2h3v3h-2v2h-5v2h-6zm19 6h3v-2h3v-2h3v-2h3v12h-4v-2h-5v-2h-3z" />
        <path fill="#ffdb9d" d="M21 11h4v2h-3v8h-1zm6 4h3v1h-3zm17 0h2v1h-2zm3-2h2v1h-2z" />
        <path fill="#c96145" d="M23 14h2v2h2v2h2v1h-6zm22 4h2v-2h2v-2h1v6h-5z" />
        <path fill="#ff9c99" d="M23 16h1v1h2v2h-3zm24 2h2v2h-2zM23 27h5v2h-5zm22 0h5v2h-5z" />
        <g className={styles.eyes}>
          <path fill="#352034" d="M28 23h3v4h-3zm14 0h3v4h-3z" />
          <path fill="#fff" d="M28 23h1v1h-1zm14 0h1v1h-1z" />
        </g>
        <path fill="#442438" d="M33 27h1v1h2v-1h1v1h2v-1h1v2h-3v-1h-1v1h-3z" />
        <path fill="#d66b65" d="M35 26h3v1h-3z" />
        <path fill="#946569" d="M15 26h6v1h-6zm1 4h4v1h-4zm36-4h6v1h-6zm1 4h4v1h-4z" />
      </g>
      <g className={styles.paw}>
        <path fill="#352034" d="M22 42h2v-2h6v2h2v5H22z" />
        <path fill="#fff5dc" d="M24 42h6v4h-6z" />
        <path fill="#efaba3" d="M25 42h1v1h-1zm3 0h1v1h-1zm-2 2h2v2h-2z" />
      </g>
      <path fill="#352034" d="M41 42h2v-2h6v2h2v5H41z" />
      <path fill="#fff5dc" d="M43 42h6v4h-6z" />

      {/* Enamel mug and two strands of steam */}
      <g className={styles.steam}>
        <path d="M61 25h-2v-4h2v-4h-2v-3h2v3h2v4h-2z" />
        <path d="M69 24h-2v-3h2v-3h-2v-5h2v-3h2v3h-2v5h2v3h-2z" />
      </g>
      <path fill="#302036" d="M54 27h22v3h6v2h2v9h-3v2h-6v2h-2v2H57v-2h-2v-3h-1zM76 35v4h3v-4z" fillRule="evenodd" />
      <path fill="#28848a" d="M56 29h18v3h7v1h1v7h-2v1h-6v2h-2v2H58v-2h-2zM75 34v6h5v-6z" fillRule="evenodd" />
      <path fill="#7ce7ce" d="M56 30h17v11h-2v2H58v-2h-2zm20 2h5v1h-5zm5 1h1v4h-1z" />
      <path fill="#ddfff0" d="M55 28h20v3H55zm2 4h2v6h-2zm2 8h2v1h-2z" />
      <path fill="#673143" d="M57 29h16v1H57z" />
      <path fill="#db4257" d="M62 34h2v1h2v-1h2v1h1v2h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-2h1z" />
      <path fill="#ffd6cd" d="M62 35h2v1h-2z" />

      {/* A flowering patch at the crest of the globe */}
      <path fill="#274338" d="M3 48h8v-2h6v-4h2v4h62v-2h5v-5h2v5h2v-3h3v2h-2v3h4v2h3v2h-8v1h-6v-1h-9v2h-4v-2H33v2h-6v-2H17v1H9v-1H3z" />
      <path fill="#599c48" d="M5 48h8v-1h11v1h32v-1h19v1h10v-3h2v2h6v1h3v1h-8v1h-3v-1H73v2h-2v-1H32v1h-3v-2H15v1h-4v-1H5z" />
      <path fill="#b0e36b" d="M8 48h6v1H8zm7-1h6v1h-6zm12 1h4v1h-4zm15 0h8v1h-8zm12-1h5v1h-5zm11 1h4v1h-4zm13 0h5v1h-5zm11-1h4v1h-4z" />
      <path fill="#ef7e9b" d="M5 42h3v2h2v2H8v1H5v-1H3v-2h2zm81-6h3v2h2v2h-2v1h-3v-1h-2v-2h2z" />
      <path fill="#ffdf7c" d="M6 44h2v2H6zm81-6h2v2h-2zm-7 5h3v2h-3z" />
    </svg>
  );
}

export function CoffeeBreak() {
  const scene = useRef<HTMLDivElement>(null);
  const entered = useInView(scene, { once: true, amount: 0.5 });
  const [brews, setBrews] = useState(0);
  const { play } = useSound();

  function brew() {
    setBrews((count) => count + 1);
  }

  return (
    <div
      ref={scene}
      className={`-mx-4 sm:-mx-5 ${styles.scene}`}
      data-brewing={entered || brews > 0}
    >
      <p className={styles.credit}>
        <span><span className="font-sans">©</span> 2026 Crafted with</span>
        <span className={styles.heart} onPointerEnter={brew}>
          <span className="sr-only">love</span>
          <PixelHeart className="w-full opacity-30" />
          <span key={brews} className={styles.delivery}>
            <PixelHeart className="w-full" />
            <PixelSparkle className={styles.spark} />
            <PixelSparkle className={styles.spark} />
          </span>
        </span>
        <span>by {PORTFOLIO_DATA.identity.name}</span>
      </p>

      <button
        type="button"
        aria-label="Pet the coffee cat"
        title="Pet the cat"
        className={styles.pet}
        onClick={() => {
          play("pop");
          brew();
        }}
      >
        <CoffeeCat key={brews} />
      </button>

      <HalftoneGlobe onPlant={brew} />

      <div className={styles.meta}>
        <div className={styles.spawn}>
          <PixelSakura />
          <span className="hidden sm:inline">Spawn:</span>
          Bengaluru, IN
        </div>
        <a
          className={styles.invite}
          href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Coffee%20chat`}
          onMouseEnter={() => {
            play("tick");
            brew();
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) brew();
          }}
          onClick={() => play("click")}
        >
          Say hi over coffee
          <svg viewBox="0 0 16 12" width="20" height="15" shapeRendering="crispEdges" aria-hidden="true">
            <path fill="#582535" d="M0 0h16v12H0z" />
            <path fill="#ffb4ae" d="M1 1h14v10H1z" />
            <path fill="#fff5cf" d="M1 1h14v1h-2v2h-2v1H9v2H7V5H5V4H3V2H1z" />
            <path fill="#b84258" d="M1 2h2v1h2v1h2v1h2V4h2V3h2V2h2v1h-2v1h-2v1H9v2H7V5H5V4H3V3H1z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
