import { useEffect, useId, useRef, useState } from "react";
import { GoMute, GoUnmute } from "react-icons/go";

const rich = (value) => {
  if (value === null || value === undefined || value === false) return null;
  if (typeof value !== "string") return String(value);
  return value ? value.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part)) : null;
};

export const T = ({ as: E = "span", v, ph, className }) => (
  <E className={className} data-ph={ph}>{rich(v)}</E>
);

export function Media({ src, alt = "", ph = "Image or video", className = "", muted: controlledMuted, onToggleMute, eager = false, defer = false }) {
  const [localMuted, setLocalMuted] = useState(true);
  const [visible, setVisible] = useState(!defer);
  const ref = useRef(null);
  const muted = controlledMuted ?? localMuted;
  const toggleMute = onToggleMute || (() => setLocalMuted((value) => !value));
  const isVideo = /\.(mp4|webm|ogg)(\?|$)/i.test(src || "");

  useEffect(() => {
    if (!defer || !isVideo || visible) return undefined;
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [defer, isVideo, visible]);

  if (!src) return <div className={`media ph ${className}`} data-ph={ph} />;
  if (isVideo && !visible) return <div ref={ref} className={`media ph ${className}`} data-ph={ph} />;
  let inner;
  if (isVideo) inner = <>
    <video src={src} autoPlay loop muted={muted} playsInline preload="metadata" aria-label={alt || "Video"} />
    <button type="button" className="mute" aria-label={muted ? "Unmute video" : "Mute video"} onClick={toggleMute}>{!muted ? <GoUnmute /> : <GoMute />}</button></>;
  else inner = <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />;
  return <div ref={ref} className={`media ${className}`}>{inner}</div>;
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
