import styles from "./mini-blocks.module.css";

function Blossom() {
  return (
    <>
      <path fill="#471e44" d="M8 0h6v2h2v4h4v2h2v6h-2v2h-3v4h-2v2h-4v-2H9v-1H8v2H3v-2H1v-5h1v-1H0V7h2V5h4V2h2z" />
      <path fill="#e84d88" d="M8 3h1V2h4v1h1v5h5v2h1v3h-2v1h-4v2h1v3h-4v-2H9v-2H7v4H4v-1H3v-4h3v-2H2V8h2V7h4z" />
      <path fill="#ff96b4" d="M8 6V3h5v4h-1v2h-2V7H9V6zM3 8h4v1h2v2H3zm10 2h2V8h4v3h-2v1h-4zm-1 4h2v3h-2zm-8 1h2v-2h3v3H6v1H4z" />
      <path fill="#ffd9dc" d="M9 3h2v3H9zM3 8h2v2H3zm13 0h2v1h-2zM4 15h2v1H4z" />
      <path fill="#ffc351" d="M9 9h4v1h1v3h-1v1H9v-1H8v-3h1z" />
      <path fill="#fffba5" d="M9 10h3v2H9z" />
    </>
  );
}

function Grass() {
  return (
    <>
      <path fill="#231e2c" d="M1 6h3V4h3V2h10v2h3v2h1v12h-3v2H6v-1H3v-2H1z" />
      <path fill="#8e4b36" d="M3 10h16v7h-2v1H6v-1H3z" />
      <path fill="#c07744" d="M4 12h3v2H4zm4 3h4v2H8zm6-2h2v2h-2z" />
      <path fill="#663445" d="M3 15h3v2H3zm7-2h3v2h-3zm6-3h3v7h-3z" />
      <path fill="#448441" d="M3 7h16v5h-2v1h-2v-2h-4v2H8v-2H6v1H3z" />
      <path fill="#90d548" d="M3 7h2V5h3V4h8v1h2v2h1v2h-6v1h-3V9H7v1H3z" />
      <path fill="#d0f476" d="M3 7h2V5h3V4h5v1h-3v1H7v2H3zm9 0h3v1h-3z" />
    </>
  );
}

function Emerald() {
  return (
    <>
      <path fill="#103243" d="M8 0h6v2h2v2h2v2h2v10h-2v2h-2v2h-2v2H8v-2H6v-2H4v-2H2V6h2V4h2V2h2z" />
      <path fill="#049877" d="M8 3h6v2h2v2h2v8h-2v2h-2v2H8v-2H6v-2H4V7h2V5h2z" />
      <path fill="#30e893" d="M8 3h6v3h2v8h-2v3H8v-2H6V6h2z" />
      <path fill="#087963" d="M9 15h5V7h2v8h-2v2H9z" />
      <path fill="#90ffbd" d="M8 3h6v2h-4v2H8v6H6V7h1V5h1zm3 5h2v2h-2z" />
      <path fill="#ecffda" d="M8 4h2v2H8zM6 7h2v3H6z" />
    </>
  );
}

function Diamond() {
  return (
    <>
      <path fill="#20274e" d="M5 2h12v2h2v2h2v2h1v3h-2v2h-2v2h-2v2h-2v2h-2v2h-2v-2H8v-2H6v-2H4v-2H2v-2H0V8h1V6h2V4h2z" />
      <path fill="#3182d4" d="M5 5h2V4h8v1h2v2h2v2h1v1h-2v2h-2v2h-2v2h-2v2h-2v-2H8v-2H6v-2H4v-2H2V8h1V7h2z" />
      <path fill="#32dcf9" d="M3 8h2V6h2V4h8v2h2v2h2v2H9v2h1v3H8v-2H6v-2H4v-1H3z" />
      <path fill="#adffff" d="M3 8h4V6h2v2h5V6h2v2h3v2h-6v3h-1v3h-2v-3H9v-3H3z" />
      <path fill="#fff" d="M6 5h2V4h4v1h-2v1H8v2H6zm4 3h3v2h-3z" />
    </>
  );
}

function Campfire() {
  return (
    <>
      <path fill="#372036" d="M2 14h3V8h2V6h2V3h2V0h3v3h2v5h2v6h2v5h-3v2H5v-2H2z" />
      <path fill="#a9512d" d="M3 16h16v2h-4v2H6v-2H3z" />
      <path fill="#f49b47" d="M4 16h3v2H4zm5 1h3v1H9zm6-1h3v2h-3z" />
      <g className={styles.flame}>
        <path fill="#ff6431" d="M5 14V9h2V7h1v3h1V6h2V3h1V1h1v3h2v5h2v5h-2v2H7v-2z" />
        <path fill="#ffb531" d="M7 14v-3h3V7h2V5h1v5h2v4h-2v2H9v-2z" />
        <path fill="#fffd9b" d="M9 13h1v-2h1V9h1v3h1v3H9z" />
      </g>
    </>
  );
}

const markers = { sakura: Blossom, grass: Grass, emerald: Emerald, diamond: Diamond, campfire: Campfire };
export type StopKind = keyof typeof markers;

export function StopGlyph({ kind }: { kind: StopKind }) {
  const Marker = markers[kind];
  return <Marker />;
}

export function StopIcon({ kind }: { kind: StopKind }) {
  return (
    <svg viewBox="0 0 22 22" shapeRendering="crispEdges" aria-hidden="true" className={styles.icon}>
      <StopGlyph kind={kind} />
    </svg>
  );
}
