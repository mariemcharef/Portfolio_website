import { useId, useState } from "react";
import { GoMute, GoUnmute } from "react-icons/go";

const rich = (value) => {
  if (value === null || value === undefined || value === false) return null;
  if (typeof value !== "string") return String(value);
  return value ? value.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part)) : null;
};

export const T = ({ as: E = "span", v, ph, className }) => (
  <E className={className} data-ph={ph}>{rich(v)}</E>
);

export function Media({ src, alt = "", ph = "Image or video", className = "", muted: controlledMuted, onToggleMute }) {
  const [localMuted, setLocalMuted] = useState(true);
  const muted = controlledMuted ?? localMuted;
  const toggleMute = onToggleMute || (() => setLocalMuted((value) => !value));
  if (!src) return <div className={`media ph ${className}`} data-ph={ph} />;
  let inner;
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(src)) inner = <>
    <video src={src} autoPlay loop muted={muted} playsInline preload="metadata" aria-label={alt || "Video"} />
    <button type="button" className="mute" aria-label={muted ? "Unmute video" : "Mute video"} onClick={toggleMute}>{!muted ? <GoUnmute /> : <GoMute />}</button></>;
  else inner = <img src={src} alt={alt} loading="lazy" decoding="async" />;
  return <div className={`media ${className}`}>{inner}</div>;
}

export const Logo = ({ src }) => (src ? <img className="logo" src={src} alt="" /> : <span className="logo ph" data-ph="Logo" />);

export const Bullets = ({ items = [] }) => (
  <ul className="bl">
    {items.map((x, i) => (
      <li key={i}>
        <T as="mark" v={x.lead} ph="Lead." />
        {x.text ? <> <T v={x.text} ph="Supporting text" /></> : null}
      </li>
    ))}
  </ul>
);

export const LogoCard = ({ data, navy, className = "" }) => (
  <>
    <span className={`lc ${navy ? "navy" : ""} ${className}`} style={{ "--logo-h": data.logoH ? `${data.logoH}px` : undefined, "--logo-filter": data.logoFilter }}>
      <Logo src={data.logo} />
    </span>
    <p className="cap"><T as="b" v={data.dates} ph="2021 – 2023" /><T v={data.caption} ph="Caption" /></p>
  </>
);

export function Seal({ ring, small, big }) {
  const id = "ring" + useId().replace(/:/g, "");
  return <div className="seal">
    <svg viewBox="0 0 240 240" aria-hidden>
      <defs><path id={id} d="M20 120a100 100 0 1 1 200 0a100 100 0 1 1-200 0" />
      </defs>
      <text>
        <textPath href={`#${id}`} textLength="620" lengthAdjust="spacing">{ring}
        </textPath>
      </text>
    </svg>
    <div className="disc"><T as="small" v={small} ph="LABEL" /><T as="b" v={big} ph="Big" />
    </div>
  </div>;
}
