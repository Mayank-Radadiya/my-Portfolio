import styles from "./mini-blocks.module.css";

interface SpawnSignProps {
  complete: boolean;
  rings: number;
  onRing: () => void;
}

function Signboard() {
  return (
    <svg viewBox="0 0 102 30" aria-hidden="true" shapeRendering="crispEdges">
      {/* The ropes extend above the frame to stay attached during the swing. */}
      {[9, 69].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path fill="#291c34" d="M-2-8h5v18h-5z" />
          <path fill="#bc7050" d="M-1-8h3v18h-3z" />
          <path fill="#ffcd7b" d="M-1-4h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2z" />
        </g>
      ))}

      <path fill="#281930" d="M77 6h18v2h2v4H84v2h-2v2h-5z" />
      <path fill="#996055" d="M78 8h16v2H83v2h-2v2h-3z" />
      <path fill="#f5a657" d="M82 7h12v1H82z" />

      <path fill="#28182c" d="M0 8h2V6h75v1h4v10h-2v2h2v8h-3v2H3v-2H0v-8h2v-2H0z" />
      <path fill="#673040" d="M2 8h73v1h4v7h-3v4h3v5h-3v2H4v-2H2v-5h3v-4H2z" />
      <path fill="#a44e34" d="M2 8h73v1h4v6h-4v2H5v-2H2zM2 19h77v5h-4v1H4v-1H2z" />
      <path fill="#bf6941" d="M3 10h73v2H44v1H28v-1H3zM7 19h27v1H7zm45 0h25v1H52z" />
      <path fill="#fdb564" d="M2 8h73v1H2zm73 1h3v1h-3zM2 19h6v1H2zm12 0h9v1h-9zM26 9h11v1H26z" />
      <path fill="#80363a" d="M4 13h3v1H4zm13-2h9v1h-9zm23 0h5v1h-5zm24 0h6v1h-6zm11 3h3v1h-3zM4 22h5v1H4zm13 1h6v1h-6zm21 1h11v1H38zm30-2h9v1h-9z" />
      <path fill="#d77d46" d="M9 24h7v1H9zm20-2h4v1h-4zm31 2h7v1h-7zm12-3h3v1h-3z" />
      <path fill="#432139" d="M7 6h5v6H7zm60 0h5v6h-5zM74 14h3v3h-3zM5 22h2v2H5zm68 0h2v2h-2z" />
      <path fill="#ffcf74" d="M8 7h3v2H8zm60 0h3v2h-3zm6 7h2v2h-2zM5 22h1v1H5zm68 0h1v1h-1z" />

      {/* A blossom tucked under the left nail. */}
      <path fill="#39243a" d="M4 14h4v-3h3v-1h3v3h4v5h-2v4h-4v-1h-2v2H7v-4H4z" />
      <path fill="#e54b7e" d="M5 15h4v-3h4v2h4v3h-3v4h-2v-2H9v3H8v-4H5z" />
      <path fill="#ffa8ba" d="M9 12h4v3H9zm-4 3h3v2H5zm9-1h3v2h-3zm-2 4h3v2h-3zm-5 1h3v2H7z" />
      <path fill="#fff2b3" d="M10 15h3v3h-3zm0-3h2v1h-2zm-5 3h2v1H5z" />

      <g transform="translate(91 9)">
        <g className={styles.bell}>
          <g className={styles.clapper}>
            <path fill="#341c33" d="M-2 11h4v8h-4z" />
            <path fill="#ed6343" d="M-1 14h2v4h-2z" />
            <path fill="#ffcf64" d="M-1 15h2v1h-2z" />
          </g>
          <path fill="#29182f" d="M-2 0h4v4h2v2h2v5h2v4H-8v-4h2V6h2V4h2z" />
          <path fill="#be572c" d="M-1 1h2v4h2v2h2v5h2v2H-7v-2h2V7h2V5h2z" />
          <path fill="#ffb638" d="M-3 5h5v2h1v4h-7V7h1zM-7 12H6v1H-7z" />
          <path fill="#fff4a7" d="M-3 7h2v3h-2zm1-2h3v1h-3zm-4 7h4v1h-4z" />
          <path fill="#f24c41" d="M-2 2h4v2h-4z" />
        </g>
        <path className={styles.chime} fill="#ffce60" d="M7 5V3h2V1h2v3H9v1zm3 3h4v2h-4zm0 5h2v1h2v2h-2v-1h-2z" />
      </g>
    </svg>
  );
}

export function SpawnSign({ complete, rings, onRing }: SpawnSignProps) {
  const action = complete ? "Replay the fireworks and send the train" : "Ring the bell to send the train";

  return (
    <div className={styles.intro}>
      <button
        type="button"
        className={styles.sign}
        onClick={onRing}
        title={action}
        aria-label={`Spawn Sign. ${action}`}
      >
        <span key={rings} className={rings ? styles.ring : styles.drop}>
          <Signboard />
          <span className={styles.board}>Spawn Sign</span>
        </span>
      </button>
      <blockquote>
        “build things you&apos;d genuinely want to use yourself — then polish the details nobody asked for.”
      </blockquote>
    </div>
  );
}
