import { useEffect, useMemo, useRef, useState } from "react";
import "./Network.css";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

function useScrollProgress() {
  const ref = useRef(null);
  const [p, setP] = useState(() => (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0
  ));

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;

      const next = clamp((vh * 0.8 - r.top) / (r.height - vh * 0.1));
      setP((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, p };
}

const COUNT = 26;
const STEP = 0.7 / COUNT;
const DUR = 0.3;

export default function Network({ people = [] }) {
  const { ref, p } = useScrollProgress();

  const { nodes, edges } = useMemo(() => {
    let seed = 11;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const nodes = [{ x: 280, y: 215, r: 9 }];
    for (let i = 0; i < COUNT; i += 1) {
      const angle = random() * 6.283;
      const distance = 60 + random() * 160;
      nodes.push({
        x: 280 + Math.cos(angle) * distance * 1.45,
        y: 215 + Math.sin(angle) * distance,
        r: 3 + random() * 4,
      });
    }
    const edges = nodes.slice(1).map((point, i) => {
      let nearest = 0;
      let best = 1e9;
      for (let j = 0; j <= i; j += 1) {
        const d = (nodes[j].x - point.x) ** 2 + (nodes[j].y - point.y) ** 2;
        if (d < best) { best = d; nearest = j; }
      }
      return [nearest, i + 1];
    });
    return { nodes, edges };
  }, []);

  const gap = Math.max(1, Math.floor(COUNT / Math.max(people.length, 1)));
  const names = new Map(people.map((name, index) => [2 + index * gap, name]));

  const edgeT = (i) => ease(clamp((p - i * STEP) / DUR));
  const nodeT = (index) =>
    index === 0 ? 1 : ease(clamp((p - (index - 1) * STEP - DUR * 0.6) / (DUR * 0.4)));

  return (
    <div className="net-scroll" ref={ref}>
      <div className="net-sticky">
        <svg className="net" viewBox="0 0 560 430" role="img" aria-label="Network of people">
          {edges.map(([from, to], i) => (
            <line
              key={i}
              pathLength="1"
              x1={nodes[from].x} y1={nodes[from].y}
              x2={nodes[to].x} y2={nodes[to].y}
              style={{ strokeDasharray: 1, strokeDashoffset: 1 - edgeT(i) }}
            />
          ))}

          <circle className="halo" cx="280" cy="215" r="30" style={{ opacity: clamp(p * 12) }} />

          {nodes.map((point, i) => {
            const t = nodeT(i);
            const named = names.has(i);
            const left = point.x < 280;
            return (
              <g key={i} className={named ? "lab" : i === 0 ? "hub" : ""}>
                <circle
                  cx={point.x} cy={point.y}
                  r={named ? 9 : point.r}
                  style={{ transform: `scale(${t})`, opacity: t }}
                />
                {named && (
                  <text
                    x={point.x + (left ? -14 : 14)}
                    y={point.y + 5}
                    textAnchor={left ? "end" : "start"}
                    style={{ opacity: t }}
                  >
                    {names.get(i)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
