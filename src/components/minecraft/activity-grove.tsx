import { memo, useId } from "react";
import styles from "./activity-grove.module.css";

// The horizon stays anchored to the tree when the view narrows.
const Landscape = memo(function Landscape() {
  const id = useId();
  return (
    <svg viewBox="0 0 308 66" preserveAspectRatio="xMaxYMax slice" shapeRendering="crispEdges" className={styles.landscape}>
      <defs>
        <g id={id + "pine"}>
          <path d="M-1 0v-3h-5v-2h2v-2h2v-1h-3v-1h2v-3h-1v-1h2v-3h1v-3h2v3h1v3h2v1H3v3h2v1H2v1h2v2h2v2H1v3z" />
        </g>
        <g id={id + "leaves"}>
          <path fill="#873559" d="M0 4h4V1h13v2h6v7h-3v4h-6v-2H8v2H5v-3H0z" />
          <path fill="#cf5180" d="M0 2h4V0h13v1h6v7h-4v3h-6V9H7v2H3V8H0z" />
          <path fill="#f487aa" d="M0 2h4V0h13v1h4v4h-5v2h-5V5H6v2H1z" />
          <path fill="#ffbbce" d="M1 2h5V0h9v2h-4v1H7v1H4V3H1zm13 2h3v1h-3zM8 7h2v2H8z" />
          <path fill="#ffe2df" d="M4 2h2v1H4zm5-2h3v1H9zm9 2h2v2h-2z" />
          <path fill="#a33866" d="M3 7h2v2H3zm8 1h2v2h-2zm8-2h3v1h-3z" />
        </g>
        <g id={id + "grass"}>
          <path fill="#225545" d="M0 0v-3h2v2h1v-4h1v4h2v-2h2v3z" />
          <path fill="#88bd60" d="M0-4h1v2H0zm3-2h1v2H3zm4 2h1v2H7z" />
        </g>
        <g id={id + "flower"}>
          <path fill="#509755" d="M0 0v-5h1v3h2v1H1v1z" />
          <path fill="currentColor" d="M-1-6h3v2h-3z" />
          <path fill="#fff6c6" d="M0-6h1v1H0z" />
        </g>
        <pattern id={id + "turf"} width="17" height="7" patternUnits="userSpaceOnUse" y="59">
          <path fill="#4e8540" d="M0 0h17v7H0z" />
          <path fill="#93c85c" d="M0 0h17v1H0zM3 1h3v1H3zm8 0h5v1h-5z" />
          <path fill="#325d39" d="M1 2h2v1H1zm7-1h2v2H8zm6 2h2v1h-2z" />
          <path fill="#714235" d="M0 3h4v1h3V3h5V2h2v2h3v3H0z" />
          <path fill="#a36143" d="M0 4h2v1H0zm5 1h3v2H5zm6-1h2v1h-2z" />
          <path fill="#452938" d="M2 5h2v2H2zm7-1h1v1H9zm4 1h4v1h-4z" />
        </pattern>
      </defs>

      {/* Sunlit clouds or a clear starry night */}
      <g className="dark:hidden">
        <path fill="#fff" opacity=".65" d="M79 19h8v-4h7v-3h16v3h5v3h10v3H79zm63-9h15V8h10v2h8v2h-33zM9 32h22v2H9zM235 8h13v2h-13z" />
        <path fill="#fff8c5" opacity=".3" d="M191 3h29v28h-29z" />
        <path fill="#fff5ac" d="M196 8h19v18h-19z" />
        <path fill="#fffdeb" d="M198 10h15v14h-15z" />
      </g>
      <g className="hidden dark:block">
        <path
          fill="#fff5cd"
          d="M8 7h1v1H8zm57 6h1v1h-1zm26-7h1v1h-1zm-8 16h1v1h-1zm20 8h1v1h-1zm15-16h1v1h-1zm16 7h1v1h-1zm15-15h1v1h-1zm6 10h1v1h-1zm21-9h1v1h-1zm9 18h1v1h-1zm38-19h1v1h-1zm6 12h1v1h-1zm12-9h1v1h-1zm-74 20h1v1h-1z"
        />
        <path fill="#ffdba2" d="M104 9h1v5h-1zm-2 2h5v1h-5zm69 6h1v5h-1zm-2 2h5v1h-5zm-39-14h1v3h-1zm-1 1h3v1h-3zm95 19h1v3h-1zm-1 1h3v1h-3z" />
        <path fill="#ffecce" opacity=".05" d="M188 0h35v35h-35z" />
        <path fill="#ffecce" opacity=".12" d="M193 5h25v25h-25z" />
        <path fill="#fff1c9" d="M197 9h17v17h-17z" />
        <path fill="#fff9e4" d="M198 10h15v15h-15z" />
        <path fill="#f9dfb5" d="M199 12h3v3h-3zm2 3h4v2h-4zm8 5h3v3h-3zm-4 3h2v1h-2z" />
      </g>
      <path fill="#ffe4d1" opacity=".35" d="M85 33h21v-2h14v2h16v1H85zm55-8h7v-2h11v2h6v1h-24zm47 4h16v1h-16zm22 2h23v-2h8v4h-31z" />

      {/* Layered mountains, pines and a lake reflecting the square moon */}
      <path
        fill="var(--ridge)"
        d="M0 39h24v-3h12v-3h17v4h15v6h46v-4h12v-3h8v-3h6v-3h6v3h4v3h6v3h7v-5h6v-3h7v3h6v3h6v3h7v3h20v-3h6v-3h5v-4h8v-4h8v3h9v3h57v22H0z"
      />
      <path fill="var(--ridge-shade)" d="M142 30h4v3h4v3h6v3h7v4h-12v-3h-5v-5h-4zm31 1h3v3h6v3h6v3h7v4h-9v-3h-6v-4h-4v-3h-3z" />
      <path fill="var(--water)" d="M0 46h308v13H0z" />
      <path
        fill="var(--reflection)"
        d="M197 46h17v1h-17zm-5 2h17v1h-17zm20 0h6v1h-6zm-13 2h16v1h-16zm-8 2h13v1h-13zm15 0h5v1h-5zm-8 2h22v1h-22zm-4 2h13v1h-13z"
      />
      <path fill="var(--ridge)" d="M178 48h10v1h-10zm-6 3h18v1h-18zm49-2h10v1h-10zm-45 5h9v1h-9zm51-1h17v1h-17z" />
      <g fill="var(--forest)">
        <path d="M0 38h65v4h24v-3h16v2h17v-2h11v3h13v3h26v1h11v2h-17v2H0zm217 8h11v-2h13v-4h20v-7h47v19h-64v-3h-15v-1h-12z" />
        <use href={"#" + id + "pine"} transform="translate(113 46) scale(.85)" />
        <use href={"#" + id + "pine"} transform="translate(124 43) scale(.55)" />
        <use href={"#" + id + "pine"} transform="translate(137 46) scale(.75)" />
        <use href={"#" + id + "pine"} transform="translate(152 46) scale(.6)" />
        <use href={"#" + id + "pine"} transform="translate(160 46) scale(.45)" />
        <use href={"#" + id + "pine"} transform="translate(236 46) scale(.75)" />
      </g>
      <g fill="var(--bank)">
        <path d="M0 48h109v-2h12v-1h22v3h11v2h9v2h10v2h-13v1h-8v2h14v2H0zm222 11v-2h17v-2h-10v-2h16v-2h13v-4h50v12z" />
        <use href={"#" + id + "pine"} transform="translate(94 53) scale(1.35)" />
        <use href={"#" + id + "pine"} x="103" y="50" />
        <use href={"#" + id + "pine"} transform="translate(128 50) scale(1.15)" />
        <use href={"#" + id + "pine"} x="144" y="52" />
        <use href={"#" + id + "pine"} transform="translate(250 54) scale(.9)" />
        <use href={"#" + id + "pine"} transform="translate(258 54) scale(1.4)" />
      </g>

      {/* A lantern hanging from the cherry tree */}
      <path fill="#391f35" d="M265 59v-4h4V39h-6v-5h-7v-5h-8v-7h13v5h7v5h5V17h10v13h6v-5h12v6h-8v5h-7v4h-6v14h4v3h4v2z" />
      <path fill="#75394a" d="M268 58v-2h4V37h-7v-5h-7v-5h-6v-2h8v4h7v5h7V20h5v16h6v-4h6v3h-5v3h-8v17h4v3z" />
      <path fill="#b75955" d="M269 56h3V42h1v14h-2v2h-2zm-6-25h3v3h-3zm5 3h4v2h-4zm6-6h2v9h-2z" />
      <path fill="#3f2636" d="M254 26h1v11h2v2h1v6h-7v-6h1v-2h2z" />
      <path fill="#ff9644" d="M252 39h5v5h-5z" />
      <path fill="#fff688" d="M253 39h3v4h-3z" />
      <path fill="#ffaa30" opacity=".14" d="M248 35h13v13h-13z" />
      <use href={"#" + id + "leaves"} x="246" y="19" />
      <use href={"#" + id + "leaves"} x="286" y="19" />
      <use href={"#" + id + "leaves"} x="235" y="16" />
      <use href={"#" + id + "leaves"} x="257" y="13" />
      <use href={"#" + id + "leaves"} x="271" y="16" />
      <use href={"#" + id + "leaves"} x="298" y="21" />
      <use href={"#" + id + "leaves"} x="288" y="8" />
      <use href={"#" + id + "leaves"} x="244" y="9" />
      <use href={"#" + id + "leaves"} x="260" y="5" />
      <use href={"#" + id + "leaves"} x="276" y="3" />
      <path fill="#f497b8" d="M238 28h2v3h-2zm5 2h1v3h-1zm-12 6h2v1h-2zm35-9h2v3h-2zm23 4h2v3h-2zm12 7h2v1h-2zm-11 8h1v2h-1zm-29 2h2v1h-2zm-19-6h2v1h-2z" />

      <path fill={`url(#${id}turf)`} d="M0 59h308v7H0z" />
      <use href={"#" + id + "grass"} x="4" y="59" />
      <use href={"#" + id + "grass"} x="38" y="59" />
      <use href={"#" + id + "flower"} x="36" y="59" color="#f8a3c2" />
      <use href={"#" + id + "flower"} x="78" y="59" color="#ffd27a" />
      <use href={"#" + id + "grass"} x="108" y="59" />
      <use href={"#" + id + "grass"} x="134" y="59" />
      <use href={"#" + id + "flower"} x="144" y="59" color="#f8a3c2" />
      <use href={"#" + id + "grass"} x="175" y="59" />
      <use href={"#" + id + "flower"} x="186" y="59" color="#ffd27a" />
      <use href={"#" + id + "grass"} x="236" y="59" />
      <use href={"#" + id + "flower"} x="246" y="59" color="#f8a3c2" />
      <use href={"#" + id + "grass"} x="259" y="59" />
      <use href={"#" + id + "flower"} x="292" y="59" color="#ffd27a" />
      <use href={"#" + id + "grass"} x="297" y="59" />
    </svg>
  );
});

export function ActivityGrove({ position }: { position: number }) {
  return (
    <div className={styles.grove} aria-hidden="true">
      <Landscape />
      <div className={styles.track}>
        <div className="ml-7">
          <svg
            viewBox="0 0 18 15"
            shapeRendering="crispEdges"
            className="relative block w-[30px] -translate-x-1/2 motion-safe:transition-[left] motion-safe:duration-200 sm:w-9"
            style={{ left: `${position * 100}%` }}
          >
            {/* The little white cat tracks the selected week. */}
            <path fill="#302034" d="M3 0h2v1h1v1h4V1h1V0h2v4h1v5h-1v2h2V8h1V7h2v6h-1v1h-4v1H3v-2h1V9H2V4h1z" />
            <path fill="#fff8e9" d="M4 1h1v2h6V1h1v4h1v3h-1v1H4V8H3V5h1zm1 9h6v1h1v3H9v-2H8v2H6v-2H5v2H4v-1h1zm8 2h3V9h1v4h-4z" />
            <path fill="#d4b6bf" d="M4 8h1v1H4zm6 0h2v1h-2zm0 3h2v3h-1v-2h-1zm5 1h1v1h-1z" />
            <path fill="#ee8695" d="M4 3h1v1H4zm7 0h1v1h-1zM7 7h1v1H7zM5 9h6v1H5z" />
            <path fill="#302034" d="M5 5h1v2H5zm4 0h1v2H9z" />
            <path fill="#ffd27a" d="M7 10h1v1H7z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
