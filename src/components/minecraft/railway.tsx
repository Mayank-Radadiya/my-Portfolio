import { memo, useId } from "react";
import styles from "./railway.module.css";

function Mountains() {
  const pine = useId();
  return (
    <>
      <defs>
        <path id={pine} d="M0 0v-3h-6v-1h2v-2h1v-2h-2v-1h2v-2h1v-2h-2v-1h2v-3h1v-3h1v-4h1v4h1v4h1v2h1v1H3v2h1v2h2v1H4v2h1v2h2v1H1v3z" />
      </defs>
      <g className={styles.starfield}>
      <g className={styles.night} fill="#ffdfaf">
        <path opacity=".7" d="M4 14h1v1H4zM11 2h1v1h-1zM6 52h1v1H6zM82 4h1v1h-1zM130 20h1v1h-1zM151 12h1v1h-1zM176 29h1v1h-1zM160 7h1v1h-1zM199 56h1v1h-1zM102 11h1v1h-1zM121 7h1v1h-1z" />
        <path className={styles.stars} d="M113 18h1v5h-1zm-2 2h5v1h-5zM143 5h1v3h-1zm-1 1h3v1h-3zM173 15h1v3h-1zm-1 1h3v1h-3zM188 45h1v5h-1zm-2 2h5v1h-5z" />
      </g>

      </g>

      {/* A few thin, backlit clouds above the pass. */}
      <g className={styles.clouds}>
      <g fill="var(--under-cloud)">
        <path d="M0 68h3v-3h5v3h5v2h8v1H0zM66 79h8v-2h9v-1h13v2h8v2H66zM159 72h10v-2h9v-4h4v-2h13v2h6v3h13v2h12v2h-67z" />
        <path d="M87 71h12v1H87zm18 0h3v1h-3zM122 84h11v-2h12v-2h16v2h9v1h8v2h-56zM213 56h7v-2h10v-2h9v4h-26z" />
      </g>
      <path fill="var(--cloud)" d="M0 68h3v-3h5v1H4v3H0zm13 2h8v1h-8zm12 1h12v1H25zM74 77h9v-1h13v1H85v1H74zm30 2h7v1h-7zM135 82h10v-2h16v1h-12v2h-14zm25-12h18v-4h4v-2h13v2h6v1h-8v-2h-9v2h-4v4h-20zm42-1h12v1h-12zm23-16h7v1h-7z" />
      <path fill="var(--haze)" d="M0 76h29v1H0zM71 87h27v1H71zm30 0h5v1h-5zM149 89h29v1h-29zm-12 2h18v1h-18zm57-15h23v1h-23z" />

      </g>

      {/* The light catches the eastern edge of each ridge. */}
      <path fill="var(--peak)" d="M0 74h9v2h7v4h6v2h6v3h11v3h6v-2h6v-3h5v-2h5v-4h4v-2h5v-3h6v2h4v3h4v4h6v2h5v3h3v2h7v3h6v2h7v2h9v2h14v-2h12v-3h7v-2h6v-1h4v-3h5v-2h6v-3h5v-2h7v2h4v3h5v1h5v-3h6v-2h5v-4h5v-2h4v-3h7v2h5v3h6v3h9v4h5v3h7v3h42v23H0z" />
      <path fill="var(--crag)" d="M0 74h9v2h6v4h5v4h8v4h9v2h7v-2h6v-3h7v-3h5v-4h6v-2h4v-3h2v6h-3v3h-2v3h-4v3h7v3h4v2h5v2h12v2h16v2h13v2H0zM81 82h2v4h6v3h5v1h-9v-2h-4zM131 102h10v-3h9v-2h9v-3h7v-3h6v-3h6v-3h6v-2h4v4h-3v3h-4v5h8v1h7v-2h5v-4h6v-3h7v-2h4v-4h5v-3h5v-3h4v-3h2v7h-3v5h-2v2h-5v3h6v3h5v3h13v6h-14v5H131z" />
      <path fill="var(--snow)" d="M53 83h3v-2h5v-4h4v-2h5v-3h6v2h4v3h4v4h6v2h-7v-2h-3v-2h-2v1h-3v-3h-2v2h-3v-2h-2v2h-4v3h-3v-1h-2v3h-6zm24-2h2v3h-2zm15 4h3v1h-3zM169 89h3v-3h4v-2h5v-3h5v-2h7v2h4v3h5v2h-6v-1h-3v-2h-5v2h-2v-1h-3v2h-5v1h-4v2z" />

      <path fill="var(--hill)" d="M0 89h13v-1h6v-2h9v2h10v3h13v-1h5v-2h7v2h7v3h6v2h9v1h8v2h14v1h8v2h13v2h20v-2h9v-1h8v-2h8v-2h11v-2h5v-1h6v-2h6v2h12v-3h6v-1h14v1h20v19H0z" />
      <path fill="var(--woods)" d="M0 88h38v3h4v1h8v2h7v-1h7v2h8v2h6v1h6v2h7v2h7v1h9v1h11v2h38v-2h9v-2h9v-2h8v-1h12v-3h9v-1h11v-2h9v-3h16v22H0z" />
      <path fill="var(--window)" d="M92 104h2v1h-2zm7 0h1v1h-1zm7 1h3v1h-3zm9 1h1v1h-1zm46-1h2v1h-2zm6-2h2v1h-2zm4 1h1v1h-1zm10-3h2v1h-2zm5 1h3v1h-3zm11-3h2v1h-2z" />

      <path fill="var(--lake)" d="M0 107h308v47H0z" />
      <path fill="var(--ripple)" d="M54 107h58v1H54zm47 3h19v1h-19zm22 2h7v1h-7zm38-5h62v3h-62zm-5 4h12v1h-12zM0 123h87v3h12v1H87v2h8v2h13v2h-7v2H0zm186 1h91v16h-99v-2h12v-2h-21v-1h23v-2h-9v-2h17v-2h-25v-1h11z" />
      <path className={styles.glints} fill="var(--haze)" d="M124 107h29v1h-29zm-8 2h24v1h-24zm23 2h17v1h-17zm-12 2h16v1h-16zm19 1h5v1h-5zM106 129h14v1h-14zm27-3h19v1h-19zm-17 6h22v1h-22zm-9 4h9v1h-9zm37 0h18v1h-18zm21-5h7v1h-7z" />
      <g fill="var(--woods)">
        <use href={`#${pine}`} x="35" y="107" />
        <use href={`#${pine}`} x="48" y="111" />
        <use href={`#${pine}`} x="56" y="116" />
        <use href={`#${pine}`} x="210" y="108" />
        <use href={`#${pine}`} x="219" y="104" />
        <use href={`#${pine}`} x="227" y="109" />
      </g>
      <path fill="var(--pine)" d="M0 95h18v4h10v5h10v3h9v3h13v4h19v1H65v2h-7v3H0zm183 20h12v-3h12v-2h9v-4h8v-5h32v19h-47v-3h-26z" />
    </>
  );
}

function Viaduct() {
  const arch = useId();
  return (
    <>
      <defs>
        <pattern id={arch} width="38" height="28" x="16" y="120" patternUnits="userSpaceOnUse">
          <path fill="#272036" d="M0 0h38v28h-4V14h-2v-4h-3V8h-3V6H12v2H8v2H6v4H4v14H0z" />
          <path fill="#764355" d="M0 1h38v15h-2v-5h-2V8h-3V6h-4V4H11v2H7v2H4v3H2v7H0z" />
          <path fill="#aa5e52" d="M0 2h38v1H0zm5 2h4v1H5zm-4 3h3v1H1zm34-2h3v1h-3z" />
          <path fill="#42334e" d="M0 4h3v1H0zm36 4h2v3h-2zm-4-5h2v2h-2zM17 2h4v3h-4z" />
        </pattern>
      </defs>
      <path fill={`url(#${arch})`} d="M0 120h308v28H0z" />
      <path fill="#211b38" d="M0 117h308v4H0z" />
      <path fill="#dc8864" d="M0 118h308v1H0z" />
    </>
  );
}

function LocalTrain({ atStation }: { atStation: boolean }) {
  const coach = useId();
  return (
    <g transform="translate(0 95)">
      <defs>
        <g id={coach}>
          <path fill="#221b37" d="M0 21V6h1V4h2V2h7V0h8v2h10V1h5v1h5v2h2v2h1v15h-4v1h-6v-1H10v1H4v-1z" />
          <path fill="#6c6984" d="M4 3h33v2H4zM2 5h37v2H2z" />
          <path fill="#b3a4a6" d="M5 3h30v1H5zM11 1h6v1h-6z" />
          <path fill="#ac3041" d="M2 7h37v12H2z" />
          <path fill="#eb5145" d="M2 7h37v9H2z" />
          <path fill="#ffdd92" d="M2 8h37v7H2zm0 8h37v1H2z" />
          <path fill="#35263e" d="M2 8h5v6H2zm8 0h5v11h-5zm7 0h11v6H17zm13 0h8v6h-8z" />
          <path fill="var(--window)" d="M2 9h4v4H2zm9 0h3v4h-3zm7 0h9v4h-9zm13 0h6v4h-6z" />
          <path fill="var(--glass)" d="M4 9h2v4H5v-2H4zm7 0h3v1h-3zm8 2h2v2h-3v-1h1zm6-2h2v1h-1v3h-1zm7 0h2v1h-2zm3 3h2v1h-2z" />
          <path fill="#c34343" d="M11 14h3v4h-3z" />
          <path fill="#ff9d62" d="M17 6h11v1H17zm-5 9h1v1h-1zm19 3h5v1h-5z" />
          <path fill="#fff7b4" d="M2 15h3v2H2z" />
          <path fill="#4a3b5a" d="M5 20h4v1H5zm27 0h4v1h-4z" />
        </g>
      </defs>
      <g className={styles.train} data-at-station={atStation}>
        <path fill="#211b38" d="M38 16h9v3h-9z" />
        <use href={`#${coach}`} />
        <use href={`#${coach}`} transform="translate(84 0) scale(-1 1)" />
        {/* A familiar passenger has claimed the window seat. */}
        <g transform="translate(57 7)">
          <path fill="#32223b" d="M0 0h3v1h3V0h3v7H0z" />
          <path fill="#fff8e2" d="M1 1h1v1h1v1h3V2h1V1h1v5H1zM1 7h2v1H1zm5 0h2v1H6z" />
          <path fill="#332337" d="M2 4h1v1H2zm4 0h1v1H6z" />
          <path fill="#e9808a" d="M4 5h1v1H4z" />
        </g>
      </g>
    </g>
  );
}

function Station() {
  const id = useId();
  return (
    <>
      <defs>
        <pattern id={id + "tiles"} width="9" height="5" patternUnits="userSpaceOnUse">
          <rect width="9" height="5" fill="#2a3655" />
          <path fill="#475781" d="M0 0h7v2h2v2H2V3H0z" />
          <path fill="#7292a6" d="M1 0h2v1H1zm2 1h2v1H3zm3 1h2v1H6z" />
        </pattern>
        <pattern id={id + "glass"} width="6" height="7" patternUnits="userSpaceOnUse">
          <rect width="6" height="7" fill="#733643" />
          <path fill="var(--glass)" d="M0 0h5v6H0z" />
          <path fill="var(--window)" d="M0 1h4v5H0z" />
          <path fill="#fff8bd" d="M0 4h3v2H0z" />
        </pattern>
        <g id={id + "post"}>
          <path fill="#261c35" d="M0 0h8v3H6v16h1v5H0v-5h1V5h-2V3h-2V0z" />
          <path fill="#814049" d="M-1 1h7v1H4v18H2V3H1V2h-2z" />
          <path fill="#ee9e58" d="M0 1h4v1H0zm2 3h1v14H2z" />
          <path fill="#635371" d="M1 20h5v1H1z" />
        </g>
      </defs>

      {/* Timber waiting room and the long, tiled platform awning. */}
      <path fill="#211b38" d="M226 78h82v39h-82z" />
      <path fill="#96474a" d="M228 80h77v34h-77z" />
      <path fill={`url(#${id}glass)`} d="M230 93h16v16h-16zm22-1h13v22h-13zm18 1h22v16h-22z" />
      <path fill="#4c2840" d="M229 109h18v2h-18zm19-16h3v22h-3zm17 0h4v22h-4zm4 16h24v2h-24z" />

      <path fill="#231c39" d="M215 70h7v1h10v2h54v-2h15v-2h4v5h-3v4h-4v7h-4v4h-68v-4h-4v-6h-3v-5h-4z" />
      <path fill={`url(#${id}tiles)`} d="M218 72h5v1h8v2h60v-2h8v-1h3v1h-2v4h-4v7h-70v-3h-2v-4h-3v-3h-3z" />
      <path fill="#9e9bb3" d="M216 70h5v1h8v1h10v1h-11v-1h-8v-1h-4zm52 3h18v-1h8v-1h8v1h-6v1h-8v1h-20z" />
      <path fill="#281d36" d="M224 79h8v1h56v-1h12v4h4v3h4v6h-97v-2h-3v-4h6v-2h5v-2h5z" />
      <path fill={`url(#${id}tiles)`} d="M225 81h67v1h5v2h5v2h4v2h-94v-1h4v-2h5v-2h4z" />
      <path fill="#be6246" d="M211 88h11v1h77v-1h9v2h-10v1h-77v-1h-10z" />
      <path fill="#ffbc69" d="M212 88h10v1h17v1h-18v-1h-9zm60 1h21v1h-21z" />

      {/* The clock housing sits in front of the roof, with an overhanging ridge. */}
      <path fill="#281b35" d="M225 81h5v-4h5v-4h4v-5h4v-4h4v-4h4v-5h6v5h4v4h4v4h4v5h4v4h5v4h5v5h-7v2h-44v-2h-7z" />
      <path fill="#6a3542" d="M235 83v-3h5v-4h4v-4h4v-4h4v-4h4v4h4v4h4v4h4v4h5v4h-4v4h-30v-4z" />
      <path fill="#cd704a" d="M239 83v-2h3v-4h4v-4h5v-5h7v6h4v4h4v3h3v2zm3 2h24v1h-24z" />
      <path fill="#773448" d="M243 78h2v5h-2zm4-4h1v8h-1zm16 4h2v6h-2z" />
      <path fill="#435176" d="M227 82h5v-4h5v-4h4v-5h4v-4h4v-4h3v-4h4v4h3v4h4v4h4v5h4v4h5v4h5v2h-7v-2h-4v-3h-5v-4h-4v-4h-4v-4h-6v4h-4v4h-4v4h-5v3h-4v2h-7z" />
      <path fill="#92a6b2" d="M227 82h5v-4h5v-4h4v-5h4v-4h4v-4h3v-4h2v5h-4v4h-4v4h-4v5h-4v4h-5v4h-6z" />
      <path fill="#ffb25b" d="M251 56v-3h2v-4h2v4h2v3zm-18 28h4v-3h4v-3h4v2h-3v3h-4v2h-5zm33-5h3v3h4v2h-3v-1h-4z" />

      <g transform="translate(254 78)">
        <path fill="#2e2036" d="M-5-9H5v2h2v2h2V5H7v2H5v2H-5V7h-2V5h-2V-5h2v-2h2z" />
        <path fill="#b35342" d="M-4-8h8v2h2v2h2v8H6v2H4v2h-8V6h-2V4h-2v-8h2v-2h2z" />
        <path fill="#fff0ae" d="M-3-7h6v1h2v2h1v1h1v6H6v1H5v2H3v1h-6V6h-2V4h-1V3h-1v-6h1v-1h1v-2h2z" />
        <path fill="#c28053" d="M0-6h1v1H0zm5 6h1v1H5zM0 5h1v1H0zm-6-5h1v1h-1z" />
        <path fill="#35243e" d="M-1-4h2v5h-3V0h-2v-2h2v1h1z" />
      </g>
      <use href={`#${id}post`} x="218" y="92" />
      <use href={`#${id}post`} x="243" y="92" />
      <use href={`#${id}post`} x="282" y="92" />
      <path fill="#35203b" d="M209 114h99v9h-99z" />
      <path fill="#c07151" d="M210 115h98v1h-98zm9-5h6v-1h10v1h5v1h-21z" />
      <path fill="#ffb960" d="M211 115h46v1h-46zm17-20h2v2h-2zm3 0h2v2h-2z" />
    </>
  );
}

function Signal({ rings }: { rings: number }) {
  return (
    <g transform="translate(205 93)">
      <path fill="#271d36" d="M0 2h2V0h5v2h2v12H6v8h2v4H1v-4h2v-8H0z" />
      <path fill="#635775" d="M1 2h7v11H1zm3 12h1v9H4z" />
      <path fill="#211b38" d="M2 3h5v4H2zm0 5h5v4H2z" />
      <g key={rings} className={rings ? styles.cleared : undefined}>
        <path fill="#ff524c" d="M3 3h3v4H3z" />
        <path fill="#ffd980" d="M3 4h2v1H3z" />
        <path className={styles.green} fill="#52f9a3" d="M3 8h3v4H3z" />
      </g>
      <path fill="#ffd376" d="M4 15h1v2H4zm0 4h1v2H4z" />
    </g>
  );
}

function Meadow() {
  const id = useId();
  return (
    <>
      <defs>
        <g id={id + "fir"}>
          <path fill="var(--bank)" d="M-1 0v-6h-10v-2h2v-2h2v-3h2v-3h-4v-2h2v-2h2v-3h2v-2h-4v-1h2v-3h2v-4h2v-4h1v-6h1v7h1v4h2v4h1v2h2v2H4v3h2v3h2v1h2v2H6v3h2v2h2v2h2v2H2v6z" />
          <path fill="var(--leaf)" d="M0-39h1v7h2v4h1v2H2v-1H0zm0 11h1v4h2v2h2v3h2v2H5v-1H2v-2H0zm1 10h2v3h2v3h2v2h2v2H6v-1H4v-2H1z" />
          <path fill="var(--grass)" d="M1-33h1v3H1zm2 5h2v1H3zm2 7h1v2H5zm-7 5h2v2h-2zm9 4h2v1H7z" />
        </g>
        <g id={id + "fern"}>
          <path fill="var(--bank)" d="M0 0v-5h-2v-3h4v1h2v-6h3v3h1v3h2v-2h5v3h-2v3h3v3z" />
          <path fill="var(--leaf)" d="M2 0v-4H0v-2h3v2h2v-7h1v4h1v4h2v-2h2v-2h2v2h-1v2h-2v2h4v1z" />
          <path fill="var(--grass)" d="M-1-8h2v2h-2zm5-5h2v3H4zm6 4h4v2h-4z" />
        </g>
        <g id={id + "bloom"}>
          <path fill="var(--sunlit)" d="M0 0v-8h1v4h2v-2h2v2H3v1H1v3z" />
          <path fill="currentColor" d="M-3-8v-2h2v-2h3v2h2v2H2v2h-3v-2z" />
          <path fill="#fff3bc" d="M-1-10h2v2h-2z" />
        </g>
      </defs>
      <use href={`#${id}fir`} x="27" y="130" />
      <use href={`#${id}fir`} x="12" y="123" />
      <use href={`#${id}fir`} x="298" y="116" />
      <path fill="var(--bank)" d="M0 110h7v3h8v5h12v1h7v3h8v3h6v3h10v3h10v2h7v3h11v4h18v3h19v2h53v-2h13v-2h13v-2h14v-4h10v-3h9v-4h7v-3h4v-2h13v-3h15v-2h9v-5h8v-3h17v44H0z" />
      <path fill="var(--leaf)" d="M0 110h8v3h9v5h15v3h10v4h-8v2h-4v-2h-7v-2H9v-2H0zm31 19h16v-2h11v3h7v2h-7v2h-6v-2H40v2h-9zm35 4h9v2h13v4h-9v-2H66zm155 3h8v-4h7v-4h6v-4h15v3h-8v3h-6v5h-13v3h-9zm43-13h8v-4h9v-2h8v-4h11v-4h8v15h-14v3h-18v-2h-12z" />
      <path fill="var(--grass)" d="M0 109h8v3h9v3h-6v-1H4v-2H0zm18 8h9v1h7v3h-9v-2h-7zm25 8h5v2h9v1H46v-1h-3zm14 5h9v1h-9zm15 4h5v1h-5zm159 0h4v-5h6v-4h7v2h-5v4h-6v3zm27-11h8v-3h9v2h-7v3h-10zm29-11h6v-3h9v-2h6v4h-7v2h-7v2h-7z" />

      {/* Irregular mats of grass, with a little worn earth under the near rail. */}
      <path fill="var(--leaf)" d="M0 132h30v4h9v-2h8v4h29v2h13v-1h8v3h12v1h12v2h58v-2h11v-2h12v-2h25v-2h9v-2h15v-3h20v-4h17v-3h20v29H0z" />
      <path fill="var(--grass)" d="M0 140h16v-3h9v4h16v-2h11v3h17v1h13v3h30v-2h6v2h10v1h58v-2h13v-2h9v1h14v-2h21v-2h17v-4h12v2h12v-3h10v-2h14v15H0z" />
      <path fill="var(--sunlit)" d="M25 142h9v1h-9zm13 0h4v1h-4zm25 3h7v1h-7zm10 1h3v1h-3zm22-4h6v1h-6zm8 1h4v1h-4zm14 4h9v1h-9zm70-2h7v1h-7zm17-1h10v1h-10zm23-2h5v1h-5zm12 0h10v1h-10zm18-3h7v1h-7zm29-4h9v1h-9z" />
      <path fill="#68404a" d="M0 149h20v-2h18v2h21v-1h8v2h21v-1h15v-2h11v2h29v-1h20v2h16v-1h16v-2h9v2h11v-1h19v-2h12v2h18v-1h27v-2h17v9H0z" />
      <path fill="#b86a4e" d="M27 149h13v2H27zm21 1h8v2h-8zm29 2h8v1h-8zm15-2h12v2H92zm11-2h10v1h-10zm10 2h12v1h-12zm69 0h14v1h-14zm19 2h8v1h-8zm25-3h12v2h-12zm18 1h6v1h-6zm20-2h18v2h-18z" />

      <use href={`#${id}fern`} x="2" y="139" />
      <use href={`#${id}fern`} x="30" y="151" />
      <use href={`#${id}fern`} x="47" y="143" />
      <use href={`#${id}fern`} x="88" y="148" />
      <use href={`#${id}fern`} x="223" y="146" />
      <use href={`#${id}fern`} x="253" y="140" />
      <use href={`#${id}fern`} x="288" y="143" />
      <use href={`#${id}bloom`} x="16" y="137" color="#ffc86d" />
      <use href={`#${id}bloom`} x="23" y="142" color="#ff819c" />
      <use href={`#${id}bloom`} x="77" y="144" color="#ff91b3" />
      <use href={`#${id}bloom`} x="217" y="143" color="#ffbe61" />
      <use href={`#${id}bloom`} x="241" y="142" color="#eb82a3" />
      <use href={`#${id}bloom`} x="249" y="140" color="#ffadb8" />
      <use href={`#${id}bloom`} x="301" y="132" color="#ffbd81" />
      <path fill="var(--bank)" d="M0 146h3v2h7v-3h6v3h3v2h3v4H0zm49 8v-4h9v-4h8v6h4v2zm215 0v-3h7v-5h5v2h3v-5h2v6h9v-3h7v-3h8v-2h3v13z" />
    </>
  );
}

/* Framed separately so the moon and the end of the bough survive a narrow crop. */
function CherryBough({ particles }: { particles: boolean }) {
  const flowers = useId();
  return (
    <svg className={styles.bough} viewBox="0 0 128 70" shapeRendering="crispEdges">
      <defs>
        <g id={flowers}>
          <path fill="var(--shade)" d="M0 5h3V2h5V0h8v2h4v4h4v5h-2v3h-4v-1h-3v3h-2v3h-3v-4H7v-3H5v2H2v-4H0z" />
          <path fill="var(--rose)" d="M0 5h3V2h5V0h8v2h4v4h4v4h-4v2h-3v-2h-3v3h-2v3h-2v-3H8v-2H6V9H3v3H1V8H0z" />
          <path fill="var(--petal)" d="M0 5h3V2h5V0h8v2h4v3h-3v2h-4v2h-2V7H9v3H6V7H4v1H0zm18 3h4v2h-4zm-8 3h2v2h-2z" />
          <path fill="var(--petal-light)" d="M2 5h3V3h4V1h4v2h-3v1H7v2H2zm10 0h2v1h-2zm4-2h2v2h-2zM6 8h1v1H6z" />
        </g>
      </defs>

      <g transform="translate(26 28)">
        <path opacity=".08" fill="#fff5c2" d="M-9-24H9v2h5v3h4v3h3v5h2v5h2V6h-2v5h-2v5h-3v3h-4v3H9v2H-9v-2h-5v-3h-4v-3h-3v-5h-2V6h-2V-6h2v-5h2v-5h3v-3h4v-3h5z" />
        <path opacity=".14" fill="#fff8be" d="M-6-19H6v1h4v2h3v3h3v3h2v4h1V6h-1v4h-2v3h-3v3h-3v2H6v1H-6v-1h-4v-2h-3v-3h-3v-3h-2V6h-1V-6h1v-4h2v-3h3v-3h3v-2h4z" />
        <path fill="#ffdb84" d="M-5-15H5v1h3v2h2v2h2v2h2v3h1V5h-1v3h-2v2h-2v2H8v2H5v1H-5v-1h-3v-2h-2v-2h-2V8h-2V5h-1V-5h1v-3h2v-2h2v-2h2v-2h3z" />
        <path fill="#fff5c3" d="M-5-15H5v1h3v2h2v2h2v2h2v3h1V3h-2v3h-2v2H9v2H6v1H3v1h-9v-1h-3v-2h-2V7h-2V5h-1V1h-1V-5h1v-3h2v-2h2v-2h2v-2h3z" />
        <path className={styles.night} fill="#f9dd9b" d="M-11-5h2v-2h4v4h-1v2h-4v-2h-1zm7-5h3v2h-3zm9 6h3v3H5zM0 5h3V3h4v3H5v2H0zm-9-2h3v2h-3z" />
      </g>
      <g className={styles.wisp}>
        <path fill="var(--under-cloud)" d="M5 40h9v-3h4v-2h9v2h7v2h5v2H5zm28 4h13v1H33zM36 19h17v1H36z" />
        <path fill="var(--cloud)" d="M6 39h8v-2h4v-2h9v2h7v2h-9v-2h-5v1h-4v2H6zM37 18h8v-2h5v2h7v1H37z" />
      </g>

      <use href={`#${flowers}`} x="94" y="18" />
      <use href={`#${flowers}`} x="116" y="33" />
      <path fill="#301d37" d="M128 58h-3V41h-4v-8h-7v-6h-6v-5H97v4H84v4H68v-3h9v-4h11v-3h7v-4H83v-4H71V8h16v3h13v4h10v4h7v3h4v-9h7z" />
      <path fill="#804052" d="M128 43h-2v-9h-4v-4h-6v-5h-6v-4h-8v-2h-6v4H84v3H74v1h7v-3h10v-3h7v-5h6v2h7v4h7v4h5v3h5z" />
      <path fill="#bb5759" d="M113 23h4v2h-4zm8 6h3v3h-3zm-24-9h6v1h-6z" />
      <use href={`#${flowers}`} x="41" y="-8" />
      <use href={`#${flowers}`} x="62" y="1" />
      <use href={`#${flowers}`} x="84" y="4" />
      <use href={`#${flowers}`} x="106" y="9" />
      <use href={`#${flowers}`} x="118" y="19" />
      <use href={`#${flowers}`} x="107" y="-5" />
      <use href={`#${flowers}`} x="93" y="-9" />
      <use href={`#${flowers}`} x="75" y="-8" />
      <use href={`#${flowers}`} x="52" y="-5" />
      <use href={`#${flowers}`} x="65" y="17" />
      <use href={`#${flowers}`} x="50" y="22" />
      <path fill="var(--rose)" d="M48 8h4v3h-4zm6 3h2v4h-2zm8 1h4v2h-4zm-6 5h2v2h-2zM46 28h3v3h-3zm7 8h2v3h-2zm13 0h2v2h-2zm35-4h2v3h-2zm9 6h4v4h-4zm7 7h4v5h-4z" />
      <path fill="var(--petal-light)" d="M44 9h2v1h-2zm4 14h3v2h-3zm18-4h2v2h-2zm-9 15h2v1h-2zm11-4h2v2h-2zm14-15h3v2h-3zm4 16h2v1h-2zm31 7h2v2h-2z" />
      <g transform="translate(63 29)">
        <g className={styles.lantern}>
          <path className={styles.night} fill="#ffa749" opacity=".13" d="M-8 8H8v2h2v12H8v2H-8v-2h-2V10h2z" />
          <path fill="#291c36" d="M-1 0h2v8h3v3h2v10H4v3H1v5h-2v-5h-3v-3h-2V11h2V8h3z" />
          <path fill="#c74140" d="M-3 10h6v1h2v9H3v2h-6v-2h-2v-9h2zM-1 24h2v4h-2z" />
          <path fill="#ff8743" d="M-3 11h6v10h-6zm-2 2H5v1H-5zm0 5H5v1H-5z" />
          <path fill="#ffdf70" d="M-2 12h4v8h-4zm-1-3h6v1h-6zm0 13h6v1h-6z" />
          <path fill="#fff9b9" d="M-2 13h2v5h-2z" />
        </g>
      </g>
      {particles && (
        <g fill="var(--petal)">
          <path className={styles.petal} d="M62 33h3v2h-3z" />
          <path className={styles.petal} d="M99 29h2v3h-2z" />
          <path className={styles.petal} d="M114 43h2v2h-2z" />
        </g>
      )}
    </svg>
  );
}

export const Railway = memo(function Railway({ rings, particles }: { rings: number; particles: boolean }) {
  return (
    <div className={styles.railway} aria-hidden="true">
      <svg className={styles.panorama} viewBox="0 0 308 154" shapeRendering="crispEdges">
        <Mountains />
        <Viaduct />
        <Station />
        <LocalTrain atStation={rings % 2 === 1} />
        <Signal rings={rings} />
        <Meadow />
      </svg>
      <CherryBough particles={particles} />
    </div>
  );
});
