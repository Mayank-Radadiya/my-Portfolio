import { StopGlyph, type StopKind } from "./biome-art";
import styles from "./mini-blocks.module.css";

const ink = "#2a192f";
const cream = "#fff5d5";
const ginger = "#f59344";

function Ear() {
  return (
    <g className={styles.ear}>
      <path fill={ink} d="M12 18V4h2V2h4v2h3v2h3v2h2v6h-5v4z" />
      <path fill={ginger} d="M14 17V4h4v2h3v2h2v3h2v3h-6v3z" />
      <path fill="#ffd181" d="M14 4h2v11h-2zm2 0h2v2h-2zm2 2h2v2h-2z" />
      <path fill="#a54341" d="M16 15V7h2v2h2v2h2v3z" />
      <path fill="#ff9990" d="M17 15v-5h2v2h2v2z" />
      <path fill={cream} d="M15 14h2v-2h1v2h2v2h-5z" />
    </g>
  );
}

function Eye() {
  return (
    <g>
      <g className={styles.eye}>
        <path fill={ink} d="M19 20h1v-1h5v1h1v5h-1v1h-5v-1h-1z" />
        <path fill="#95534b" d="M21 24h3v1h-3z" />
        <path fill="#fff" d="M20 20h2v2h-2zm4 3h1v1h-1z" />
      </g>
      <path className={styles.happy} fill={ink} d="M19 24v-2h1v-1h1v-1h3v1h1v1h1v2h-2v-2h-3v2z" />
    </g>
  );
}

function Paw() {
  return (
    <>
      <path fill={ink} d="M16 41v-5h1v-2h2v-1h6v2h2v6h-2v2h-7v-2z" />
      <path fill="#e4b298" d="M18 40v-4h2v-1h4v1h1v5h-6v-1z" />
      <path fill={cream} d="M18 39v-3h2v-1h4v1h1v3h-2v-1h-1v2h-2v-2h-1v1z" />
    </>
  );
}

function Conductor({ pin }: { pin?: StopKind }) {
  return (
    <g className={styles.rider}>
      <path fill={ink} d="M14 40v-6h3v-4h4v-4h22v4h4v4h3v6z" />
      <path fill={cream} d="M16 39v-4h3v-3h4v-2h18v2h4v3h3v4z" />
      <path fill="#136068" d="M19 30h26v4h-5v2h-5v3h-6v-3h-6v-2h-4z" />
      <path fill="#4be2c1" d="M21 31h22v2h-5v2H28v-1h-5v-1h-2z" />
      <g className={styles.head}>
        <Ear />
        <g transform="translate(64 0) scale(-1 1)"><Ear /></g>
        {/* Cheeks, white blaze, and the three tabby stripes. */}
        <path fill={ink} d="M11 16h2v-2h3v-2h4v-2h4V8h16v2h4v2h4v2h3v2h2v5h2v6h-2v2h-3v2h-5v2h-7v1H26v-1h-7v-2h-5v-2h-3v-2H9v-6h2z" />
        <path fill="#e3ae90" d="M13 16h3v-2h4v-2h4v-2h16v2h4v2h4v2h3v6h2v4h-2v2h-3v2h-5v1h-6v1H27v-1h-6v-1h-5v-2h-3v-2h-2v-4h2z" />
        <path fill={cream} d="M13 17h4v-2h30v2h4v5h2v3h-3v2h-4v2h-5v1H23v-1h-5v-2h-4v-2h-3v-3h2z" />
        <path fill={ginger} d="M13 23v-7h2v-2h4v-2h4v-2h18v2h4v2h4v2h2v7h-5v-5h-6v-1h-4v-2h-2v-2h-4v2h-2v2h-4v1h-6v5z" />
        <path fill="#c85a32" d="M13 18h4v2h-4zm34 0h4v2h-4zM22 12h3v3h-3zm17 0h3v3h-3zm-10-2h6v2h-6z" />
        <path fill="#ffc370" d="M15 16h4v-2h3v2h-2v1h-5zm29-2h3v2h2v1h-5z" />
        <path fill="#ff9b91" d="M14 24h5v2h-5zm31 0h5v2h-5z" />
        <path fill="#523043" d="M7 23h7v1H7zm-1 5h5v-1h4v1h-4v1H6zm44-5h7v1h-7zm-1 4h4v1h5v1h-5v-1h-4z" />
        <Eye />
        <g transform="translate(64 0) scale(-1 1)"><Eye /></g>
        <path fill="#e5746d" d="M30 23h4v1h-1v1h-2v-1h-1z" />
        <path fill={ink} d="M31 25h2v1h2v-1h1v2h-3v-1h-2v1h-3v-2h1v1h2z" />
        {/* A midnight-blue conductor's cap with a brass badge. */}
        <g className={styles.cap}>
          <path fill={ink} d="M21 4h2V2h4V1h10v1h4v2h2v5h-2v3h-2v1H25v-1h-2V9h-2z" />
          <path fill="#384571" d="M23 5h2V4h3V3h8v1h4v1h1v3H23z" />
          <path fill="#6878a0" d="M24 5h2V4h4v1h-3v1h-3z" />
          <path fill="#ffbb54" d="M24 8h16v1H24zm6-3h4v4h-4z" />
          <path fill="#fff6b9" d="M31 5h2v2h-2z" />
          <path fill="#575274" d="M25 10h14v1H25z" />
          {pin && (
            <g transform="translate(18 1) scale(.5)">
              <g className={styles.pin}>
                <StopGlyph kind={pin} />
              </g>
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 53)`}>
      <path fill={ink} d="M-5-3h2v-2h6v2h2v6H3v2h-6V3h-2z" />
      <path fill="#8386a4" d="M-3-2h1v-1h4v1h1v4H2v1h-4V2h-1z" />
      <g className={styles.wheel}>
        <path fill="#434262" d="M-3-1h6v2h-6zM-1-3h2v6h-2z" />
        <path fill="#ffda8d" d="M-1-1h2v2h-2z" />
        <path fill="#fff7d7" d="M-3-2h2v1h-2z" />
      </g>
    </g>
  );
}

export function MinecartCat({ pin }: { pin?: StopKind }) {
  return (
    <svg viewBox="0 0 64 58" className={styles.cat} shapeRendering="crispEdges" aria-hidden="true">
      <g className={styles.tail}>
        <path fill={ink} d="M20 44H9v-2H5v-3H2v-4H0v-9h2v-3h5v2h2v8h2v2h9z" />
        <path fill={ginger} d="M18 42h-8v-2H6v-2H4v-4H2v-8h1v-1h3v1h1v8h2v3h9z" />
        <path fill="#c55631" d="M2 30h5v2H2zm2 6h3v-2h2v3H7v1H4z" />
        <path fill={cream} d="M2 28v-2h1v-1h3v1h1v3H5v-1z" />
      </g>
      <Conductor pin={pin} />
      <path fill={ink} d="M6 36h52v7h-3v6h-2v4H11v-4H9v-6H6z" />
      <path fill="#903643" d="M11 41h42v7h-2v3H13v-3h-2z" />
      <path fill="#db5541" d="M12 42h40v5H12z" />
      <path fill="#ff8852" d="M13 43h12v1H13zm26 0h12v1H39z" />
      <path fill="#ffbe5b" d="M8 38h48v3H8zm5 5h2v6h-2zm36 0h2v6h-2z" />
      <path fill="#fff0a8" d="M8 38h48v1H8zm5 5h2v2h-2zm36 0h2v2h-2z" />
      <path fill="#541f36" d="M17 45h8v1h-8zm22 0h8v1h-8zm-22 3h8v1h-8zm22 0h8v1h-8z" />
      <path fill={ink} d="M26 42h2v-2h8v2h2v7h-2v2h-8v-2h-2z" />
      <path fill="#92613f" d="M27 43h2v-2h6v2h2v5h-2v2h-6v-2h-2z" />
      <path fill="currentColor" d="M28 43h3v1h2v-1h3v3h-2v2h-4v-2h-2z" />
      <path fill="#fffac1" d="M29 43h2v1h-2z" />
      <Wheel x={17} />
      <Wheel x={47} />
      <g className={styles.paw}>
        <Paw />
      </g>
      <g transform="translate(64 0) scale(-1 1)"><Paw /></g>
    </svg>
  );
}
