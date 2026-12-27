"use client";
import { useEffect, useRef } from "react";

export default function ScrollLine({ children }) {
  const box = useRef(null);
  const svg = useRef(null);
  const line = useRef(null);
  const glow = useRef(null);
  const head = useRef(null);

  useEffect(() => {
    let points = [];
    let len = 0;
    let frame = 0;
    let shown = -1;

    const move = () => {
      frame = 0;
      if (!points.length) return;
      const target = window.innerHeight * 0.7 - box.current.getBoundingClientRect().top;
      let lo = 0, hi = points.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (points[mid].y <= target) lo = mid;
        else hi = mid - 1;
      }
      if (lo === shown) return;
      shown = lo;
      const pt = points[lo];
      for (const p of [line.current, glow.current]) p.style.strokeDashoffset = len - pt.at;
      head.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(move);
    };

    const build = () => {
      const w = box.current.clientWidth;
      const h = box.current.clientHeight;
      const steps = Math.max(3, Math.round(h / 420));
      const s = h / steps;
      let x = w * 0.5;
      let d = `M ${x} 0`;
      for (let i = 1; i <= steps; i++) {
        const next = w * (i % 2 ? 0.94 : 0.06);
        d += ` C ${x} ${s * (i - 0.3)}, ${next} ${s * (i - 0.6)}, ${next} ${s * i}`;
        x = next;
      }
      svg.current.setAttribute("viewBox", `0 0 ${w} ${h}`);
      line.current.setAttribute("d", d);
      glow.current.setAttribute("d", d);
      len = line.current.getTotalLength();
      for (const p of [line.current, glow.current]) p.style.strokeDasharray = `${len} ${len}`;

      // measure the path once, then only look values up while scrolling
      const count = Math.ceil(len / 12);
      points = Array.from({ length: count + 1 }, (_, i) => {
        const at = (len * i) / count;
        const p = line.current.getPointAtLength(at);
        return { at, x: p.x, y: p.y };
      });
      shown = -1;
      move();
    };

    let timer;
    const watch = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(build, 200);
    });
    watch.observe(box.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={box} style={{ position: "relative", isolation: "isolate" }}>
      <style>{`
  #services { background: transparent; }
  #services h2 { font-weight: 800; }
  #services .face:not(.back) {
    background: #fff;
    border: 2px solid #141413;
    box-shadow: 8px 8px 0 #0057FF;
  }
`}</style>
      <svg
        ref={svg}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="ink" x1="0" y1="0" x2="0" y2="100%" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0057FF" />
            <stop offset="1" stopColor="#D9381E" />
          </linearGradient>
        </defs>
        <path ref={glow} fill="none" stroke="url(#ink)" strokeWidth="18" opacity="0.14" strokeLinecap="round" />
        <path ref={line} fill="none" stroke="url(#ink)" strokeWidth="4" strokeLinecap="round" />
        <g ref={head}>
          <circle r="16" fill="#0057FF" opacity="0.18" />
          <rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#0057FF" strokeWidth="3" />
        </g>
      </svg>
      {children}
    </div>
  );
}