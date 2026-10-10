import { useEffect, useRef } from "react";
import { subscribeScroll } from "./scrollScheduler.js";

const D = Math.PI / 180;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

const LAND = [
  [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-80, 69], [-62, 60], [-56, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-84, 30], [-90, 29], [-97, 26], [-97, 20], [-91, 18], [-87, 21], [-88, 16], [-83, 10], [-78, 8], [-80, 8], [-86, 12], [-92, 15], [-105, 20], [-110, 24], [-113, 31], [-117, 32], [-124, 40], [-124, 48], [-135, 58], [-150, 60], [-165, 60]],
  [[-55, 60], [-45, 60], [-20, 70], [-20, 82], [-60, 82], [-70, 76]],
  [[-77, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-44, -2], [-35, -6], [-39, -14], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -52], [-72, -54], [-74, -45], [-72, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0]],
  [[-17, 21], [-13, 28], [-9, 33], [-6, 36], [10, 37], [11, 33], [20, 31], [32, 31], [35, 28], [43, 12], [51, 12], [48, 5], [40, -3], [40, -15], [35, -24], [32, -29], [27, -34], [18, -34], [14, -22], [12, -8], [9, 4], [5, 6], [-8, 4], [-13, 8], [-17, 14]],
  [[-10, 36], [-9, 43], [-2, 43.5], [-1, 47], [-5, 48], [2, 51], [8, 54], [8, 57], [12, 56], [11, 59], [5, 59], [5, 62], [14, 67], [20, 70], [30, 71], [41, 67], [44, 68], [60, 69], [70, 73], [80, 73], [100, 77], [113, 74], [140, 72], [160, 70], [180, 69], [180, 65], [170, 60], [163, 58], [156, 51], [142, 54], [140, 48], [132, 43], [129, 35], [125, 38], [121, 40], [122, 37], [119, 35], [122, 30], [120, 24], [110, 20], [108, 15], [109, 11], [105, 9], [100, 13], [100, 7], [103, 1], [98, 8], [98, 16], [94, 17], [92, 22], [88, 22], [87, 21], [80, 15], [78, 8], [73, 16], [72, 21], [67, 24], [62, 25], [57, 26], [56, 27], [52, 28], [48, 30], [48, 29], [50, 26], [56, 25], [59, 22], [52, 16], [43, 13], [39, 21], [35, 28], [34, 31], [35, 36], [27, 37], [26, 40], [29, 41], [28, 42], [23, 40], [22, 37], [19, 41], [14, 45], [13, 44], [16, 41], [16, 38], [12, 38], [8, 44], [3, 43], [-2, 37]],
  [[-5, 50], [1, 51], [2, 53], [-2, 57], [-5, 58], [-6, 56], [-3, 54], [-5, 52]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [135, -34], [130, -32], [115, -34]],
  [[130, 31], [135, 34], [140, 36], [142, 40], [141, 45], [140, 42], [137, 37], [131, 34]],
];

const HUB = [8.7, 50.1];
const PLANTS = [[10, 35], [9.5, 53], [80, 13], [121, 31.4], [117, 39], [128.6, 35.9], [-100.3, 20.6]];

function inside(pt, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const DOTS = (() => {
  const out = [];
  const step = 1.8;
  for (let lat = -78; lat <= 82; lat += step) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * D)) / step));
    for (let k = 0; k < n; k += 1) {
      const lon = -180 + (360 * k) / n;
      if (LAND.some((poly) => inside([lon, lat], poly))) out.push([lon, lat]);
    }
  }
  return out;
})();

const toVec = (lon, lat) => [Math.cos(lat * D) * Math.cos(lon * D), Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D)];
const toLL = (v) => [Math.atan2(v[1], v[0]) / D, Math.asin(clamp(v[2], -1, 1)) / D];

function project(lon, lat, lon0, lat0, lift = 1) {
  const l = (lon - lon0) * D;
  const p = lat * D;
  const p0 = lat0 * D;
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
  const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  return [x * lift, y * lift, z];
}

export default function Globe({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let size = 0;
    let frame = 0;
    let active = false;
    let unsubscribe;

    function draw() {
      frame = 0;
      if (!active || !size) return;
      const rect = canvas.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.85 - rect.top) / (vh * 0.85 + rect.height * 0.35));
      const arcP = clamp((p - 0.3) / 0.5);
      const lon0 = 70 - 50 * p;
      const lat0 = 24;
      const c = size / 2;
      const R = size * 0.47;

      ctx.clearRect(0, 0, size, size);

      const g = ctx.createRadialGradient(c - R * 0.25, c - R * 0.3, R * 0.1, c, c, R);
      g.addColorStop(0, "rgba(70,110,200,.40)");
      g.addColorStop(1, "rgba(40,75,160,.22)");
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "rgba(150,180,255,.22)";
      ctx.lineWidth = 1;
      ctx.stroke();

      for (const [lon, lat] of DOTS) {
        const [x, y, z] = project(lon, lat, lon0, lat0);
        if (z <= 0.02) continue;
        ctx.fillStyle = `rgba(150,185,255,${0.14 + 0.5 * z})`;
        ctx.fillRect(c + x * R - 0.9, c - y * R - 0.9, 1.8, 1.8);
      }

      const a = toVec(HUB[0], HUB[1]);
      PLANTS.forEach((plant, k) => {
        const reach = clamp(arcP * 1.4 - k * 0.06);
        if (reach <= 0) return;
        const b = toVec(plant[0], plant[1]);
        const omega = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
        const sinO = Math.sin(omega) || 1;
        const at = (t) => {
          const s1 = Math.sin((1 - t) * omega) / sinO;
          const s2 = Math.sin(t * omega) / sinO;
          const [lo, la] = toLL([a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2]);
          return project(lo, la, lon0, lat0, 1 + 0.16 * Math.sin(Math.PI * t));
        };
        const N = 40;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= N * reach; i += 1) {
          const [x, y, z] = at(i / N);
          if (z < 0) { started = false; continue; }
          if (!started) { ctx.moveTo(c + x * R, c - y * R); started = true; } else ctx.lineTo(c + x * R, c - y * R);
        }
        ctx.strokeStyle = "rgba(190,215,255,.85)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        const [ex, ey, ez] = at(reach);
        if (ez > 0) {
          ctx.beginPath();
          ctx.arc(c + ex * R, c - ey * R, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.fill();
        }
      });

      const [hx, hy, hz] = project(HUB[0], HUB[1], lon0, lat0);
      if (hz > 0) {
        ctx.beginPath();
        ctx.arc(c + hx * R, c - hy * R, 9, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,.55)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(c + hx * R, c - hy * R, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
      }
    }

    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const start = () => {
      if (unsubscribe) return;
      active = true;
      fit();
      unsubscribe = subscribeScroll(schedule);
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      }, { rootMargin: "300px 0px" })
      : null;

    if (observer) observer.observe(canvas);
    else start();

    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(canvas);
    return () => {
      observer?.disconnect();
      resizeObserver.disconnect();
      unsubscribe?.();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className={`globe ${className}`} role="img" aria-label="Globe with connections from Europe to AVOCarbon plants worldwide" />;
}
