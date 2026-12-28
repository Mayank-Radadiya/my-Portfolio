"use client";

import { useId } from "react";
import { useSound } from "@/components/sound-provider";
import styles from "./book-a-call.module.css";

const ink = "#2a192f";

function RotaryPhone() {
  return (
    <svg className={styles.phone} viewBox="0 0 48 40" shapeRendering="crispEdges" aria-hidden="true">
      {/* Feet and the coiled lead behind the left side of the phone. */}
      <path fill={ink} opacity=".24" d="M6 37h39v2H6z" />
      <path fill={ink} d="M12 36h6v2h-6zm22 0h6v2h-6zM7 12h4v4H7v2H5v2h2v2H5v1h2v2H5v1h2v2H5v2h2v1h5v4H6v-1H4v-2H2v-4H1v-2h1v-1H1v-2h1v-1H1v-2h1v-3h2v-2h3z" />
      <path fill="#ab5265" d="M4 18h1v2H4zm-2 2h4v1H2zm0 3h4v1H2zm0 3h4v1H2zm1 5v-2h1v2h2v1H4v-1zm4 1h4v1H7z" />
      <path fill="#f89485" d="M3 20h1v1H3zm0 3h1v1H3zm0 3h1v1H3z" />

      {/* Enamel case and plinth. */}
      <path fill={ink} d="M9 29h1v-4h1v-4h2v-4h2v-7h5v2h12v-2h5v7h2v4h2v4h1v4h1v6h-2v2H11v-2H9z" />
      <path fill="#9b2548" d="M11 29h1v-4h1v-4h2v-4h2v-5h1v2h16v-2h1v5h2v4h2v4h1v4h1v5h-2v1H13v-1h-2z" />
      <path fill="#ef4353" d="M11 29h1v-4h1v-4h2v-3h3v-3h16v3h3v4h1v4h1v4h-2v2H13v-1h-2z" />
      <path fill="#ff8678" d="M12 26h1v-4h2v-3h3v2h-2v4h-1v4h-3zm1 5h22v1H13zm22-11h2v4h-1v-2h-1z" />
      <path fill="#fff1c1" d="M14 22h1v3h-1zm-2 5h2v2h-2zm2 4h4v1h-4z" />
      <path fill="#691c3d" d="M11 32h2v1h26v-1h2v2h-2v1H13v-1h-2z" />

      {/* Ivory finger wheel, with the portfolio heart on the centre cap. */}
      <path fill="#651b39" d="M16 21h1v-3h2v-2h3v-1h8v1h3v2h2v3h1v6h-1v3h-2v2h-3v1h-8v-1h-3v-2h-2v-3h-1z" />
      <path fill="#e58d58" d="M17 21h1v-3h2v-1h2v-1h8v1h2v1h2v3h1v5h-1v3h-2v2h-3v1h-6v-1h-3v-2h-2v-3h-1z" />
      <path fill="#ffe4a2" d="M17 21h1v-3h2v-1h2v-1h8v1h2v1h2v3h1v4h-1v2h-2v2h-3v1h-6v-1h-3v-2h-2v-2h-1z" />
      <path fill="#fff8d8" d="M18 21v-3h2v-1h2v-1h8v1h-7v1h-2v1h-2v2z" />
      <path fill="#6b2d41" d="M23 17h2v2h-2zM27 17h2v2h-2zM31 19h2v2h-2zM32 23h2v2h-2zM30 26h2v2h-2zM27 28h2v2h-2zM23 28h2v2h-2zM20 26h2v2h-2zM18 23h2v2h-2zM19 19h2v2h-2z" />
      <path fill="#cb3652" d="M22 21h1v-1h2v1h2v-1h2v1h1v3h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1z" />
      <path fill="#ff7777" d="M23 21h2v1h2v-1h2v2h-2v2h-2v-1h-2z" />
      <path fill="#fff5d5" d="M23 21h2v1h-2z" />

      <g className={styles.receiver}>
        <path fill={ink} d="M6 10h1V8h2V6h3V5h4V4h20v1h4v1h3v2h2v2h1v6h-2v2h-9v-2h-2v-5H19v5h-2v2H8v-2H6z" />
        <path fill="#a6274c" d="M8 10h1V8h3V7h4V6h20v1h4v1h3v2h1v5h-2v1h-6v-2h-1V9H17v5h-1v2h-6v-1H8z" />
        <path fill="#ef4353" d="M8 10h1V8h3V7h4V6h20v1h4v1h2v2h1v2h-7V9h-3V8H19v1h-3v3H8zm1 4h6v1H9zm27 0h6v1h-6z" />
        <path fill="#ff8b81" d="M9 10V8h3V7h4V6h20v1H18v1h-4v1h-3v2H9zm29-2h2v1h2v2h-2V9h-2zM8 13h8v1H8zm28 0h7v1h-7z" />
        <path fill="#fff4c7" d="M11 8h3v1h-3zm5-2h8v1h-8zm10 0h2v1h-2zM9 13h3v1H9zm27 0h2v1h-2z" />
        <path fill="#641d3d" d="M8 12h9v1H8zm27 0h9v1h-9z" />
      </g>
      <path className={styles.ring} d="M2 3h2v2h2v2H4V5H2zM10-1h2v4h-2zM38-6h2v4h-2zm7 3h2v2h-2v2h-2v-2h2z" />
    </svg>
  );
}

function DialogueBubble() {
  return (
    <svg className={styles.bubble} viewBox="0 0 84 34" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
      <path fill={ink} d="M12 0h67v2h3v2h2v25h-2v3h-3v2H12v-2H9v-3H7v-8H4v-2H2v-2H0v-3h7V4h2V2h3z" />
      <path fill="#d98062" d="M13 1h65v2h3v2h2v23h-2v2h-3v2H13v-2h-3v-2H8V5h2V3h3z" />
      <path fill="#ffcf93" d="M13 1h65v2h3v2h2v21h-2v2h-3v2H13v-2h-3v-2H8v-6H5v-2H3v-2H2v-1h6V5h2V3h3z" />
      <path fill="currentColor" d="M13 1h65v2h3v2h1v20h-2v2h-2v1H13v-1h-2v-2H9v-6H6v-2H4v-1H2v-1h6V5h2V3h3z" />
      <path fill="#fffdf0" d="M13 1h65v2H14v1h-3v2H9v7H8V5h2V3h3z" />
    </svg>
  );
}

export function BookACall() {
  const { play } = useSound();
  const hoursId = useId();

  return (
    <a
      href="#contact"
      aria-label="Book a call"
      aria-describedby={hoursId}
      className={styles.call}
      onPointerEnter={() => play("tick")}
      onClick={(event) => {
        play("click");
        const contact = document.getElementById("contact");
        if (!contact || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        contact.scrollIntoView();
        if (event.detail === 0) contact.querySelector("input")?.focus({ preventScroll: true });
      }}
    >
      <RotaryPhone />
      <span className={styles.dialogue}>
        <DialogueBubble />
        Book a call
        <span id={hoursId} className={styles.hours}>
          9&nbsp;am – 8&nbsp;pm IST
          <svg className={styles.prompt} viewBox="0 0 7 4" shapeRendering="crispEdges" aria-hidden="true">
            <path fill="currentColor" d="M0 0h7v1H6v1H5v1H4v1H3V3H2V2H1V1H0z" />
          </svg>
        </span>
      </span>
    </a>
  );
}
