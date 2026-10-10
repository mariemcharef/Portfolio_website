import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./Timeline.css";

const NODE_GAP = 0;
const TRIGGER = 0.63;
const END_LIFT = 44;

function route(a, b, rx) {
  const space = b.y - a.y;
  const out = a.rail ? 0 : Math.min(a.start ? 170 : 140, space * 0.45);
  const into = b.end ? 0 : Math.min(150, space * 0.35);
  const yOut = a.y + out;

  let d = `M${a.x} ${a.y}`;
  if (a.start) {
    d += ` C${a.x} ${a.y + out * 0.26} ${rx} ${a.y + out * 0.57} ${rx} ${yOut}`;
  } else if (!a.rail) {
    d += ` C${a.x - (a.x - rx) * 0.52} ${a.y + out * 0.42} ${rx} ${a.y + out * 0.5} ${rx} ${yOut}`;
  }
  if (b.end) return `${d} V${b.y}`;

  const yIn = b.y - into;
  return `${d} V${yIn} C${rx} ${yIn + into * 0.45} ${rx + (b.x - rx) * 0.34} ${yIn + into * 0.73} ${b.x} ${b.y}`;
}

function lengthAtY(path, total, y) {
  let lo = 0;
  let hi = total;
  for (let i = 0; i < 16; i += 1) {
    const mid = (lo + hi) / 2;
    if (path.getPointAtLength(mid).y < y) lo = mid;
    else hi = mid;
  }
  return hi;
}

export function Waypoint({ start, end, children }) {
  const kind = start ? " wp--start" : end ? " wp--end" : "";
  return (
    <div className={`wp${kind}`} data-wp>
      <div className="wp__node">{children}</div>
    </div>
  );
}

export default function Timeline({ children }) {
  const root = useRef(null);
  const anchor = useRef(null);
  const svg = useRef(null);
  const dot = useRef(null);
  const geo = useRef([]);
  const frame = useRef(0);
  const [shape, setShape] = useState({ key: "", paths: [], start: null, end: null });

  const measure = useCallback(() => {
    const tl = root.current;
    const box = tl.getBoundingClientRect();
    const rx = anchor.current.getBoundingClientRect().left - box.left + 1;

    const nodes = [...tl.querySelectorAll("[data-wp]")].map((wp) => {
      const r = wp.querySelector(".wp__node").getBoundingClientRect();
      return {
        start: wp.classList.contains("wp--start"),
        end: wp.classList.contains("wp--end"),
        x: r.left - box.left + r.width / 2,
        y: r.top - box.top + r.height / 2,
        hw: r.width / 2,
        hh: r.height / 2,
        top: r.top - box.top,
        bottom: r.bottom - box.top,
      };
    });
    if (!nodes.length) return;

    const hasStart = nodes[0].start;
    const origin = hasStart
      ? { start: true, x: nodes[0].x, y: nodes[0].bottom + 16 }
      : { rail: true, x: rx, y: 0 };

    const paths = [];
    let from = origin;
    let endPoint = null;
    nodes.slice(hasStart ? 1 : 0).forEach((n) => {
      if (!from) return;
      if (n.end) {
        endPoint = { x: n.x, y: n.top - END_LIFT };
        paths.push(route(from, endPoint, rx));
        from = null;
        return;
      }
      paths.push(route(from, { x: n.x - n.hw - NODE_GAP, y: n.y - n.hh * 0.4 }, rx));
      from = { x: n.x + n.hw + NODE_GAP, y: n.y + n.hh * 0.4 };
    });
    if (from) paths.push(route(from, { end: true, y: box.height }, rx));

    const key = paths.join("|") + (endPoint ? `|${endPoint.x},${endPoint.y}` : "");
    setShape((prev) => (prev.key === key ? prev : { key, paths, start: hasStart ? origin : null, end: endPoint }));
  }, []);

  const update = useCallback(() => {
    frame.current = 0;
    const tl = root.current;
    if (!tl) return;

    const box = tl.getBoundingClientRect();
    const y = window.innerHeight * TRIGGER;
    const local = y - box.top;
    let head = null;

    geo.current.forEach((g) => {
      let len = 0;
      if (local >= g.y1) len = g.total;
      else if (local > g.y0) len = lengthAtY(g.el, g.total, local);

      g.el.style.strokeDasharray = `${g.total} ${g.total}`;
      g.el.style.strokeDashoffset = g.total - len;
      if (local >= g.y0) head = { el: g.el, len };
    });

    if (dot.current) {
      if (head && local <= box.height) {
        const p = head.el.getPointAtLength(head.len);
        dot.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        dot.current.style.opacity = 1;
      } else {
        dot.current.style.opacity = 0;
      }
    }

    tl.querySelectorAll("[data-wp]").forEach((wp) =>
      wp.classList.toggle("done", wp.getBoundingClientRect().top + 250 < y)
    );
    tl.dataset.dark = [...tl.querySelectorAll(".dark")].some((section) => {
      const b = section.getBoundingClientRect();
      return b.top < y && b.bottom > y;
    }) ? 1 : 0;

    const last = geo.current[geo.current.length - 1];
    tl.classList.toggle("is-complete", Boolean(shape.end && last && local >= last.y1));
  }, [shape.end]);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(update);
  }, [update]);

  useLayoutEffect(() => {
    geo.current = [...svg.current.querySelectorAll(".tl__fill")].map((el) => {
      const total = el.getTotalLength();
      return { el, total, y0: el.getPointAtLength(0).y, y1: el.getPointAtLength(total).y };
    });
    update();
  }, [shape.key, update]);

  useEffect(() => {
    measure();
    const onResize = () => { measure(); schedule(); };
    const observer = new ResizeObserver(onResize);
    observer.observe(root.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [measure, schedule]);

  return (
    <main className="tl" ref={root}>
      <div className="tl__anchor" ref={anchor} aria-hidden="true" />

      <svg className="tl__svg" ref={svg} aria-hidden="true">
        {shape.paths.map((d, i) => (
          <g key={i}>
            <path className="tl__track" d={d} />
            <path className="tl__fill" d={d} />
          </g>
        ))}
        {shape.start && (
          <>
            <circle className="tl__start-halo" cx={shape.start.x} cy={shape.start.y} r="11" />
            <circle className="tl__start-dot" cx={shape.start.x} cy={shape.start.y} r="5" />
          </>
        )}
        {shape.end && (
          <>
            <circle className="tl__end-halo" cx={shape.end.x} cy={shape.end.y} r="16" />
            <circle className="tl__end-dot" cx={shape.end.x} cy={shape.end.y} r="8" />
          </>
        )}
      </svg>

      <span className="tl__dot" ref={dot} aria-hidden="true" />
      {children}
    </main>
  );
}
