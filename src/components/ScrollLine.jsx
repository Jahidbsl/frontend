"use client";
import { useEffect, useRef } from "react";

export default function ScrollLine({ children }) {
  const box = useRef(null);
  const svg = useRef(null);
  const line = useRef(null);
  const glow = useRef(null);
  const head = useRef(null);

  useEffect(() => {
    let len = 0;

    const move = () => {
      const target = window.innerHeight * 0.7 - box.current.getBoundingClientRect().top;
      let lo = 0, hi = len;
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if (line.current.getPointAtLength(mid).y < target) lo = mid;
        else hi = mid;
      }
      for (const p of [line.current, glow.current]) {
        p.style.strokeDasharray = `${len} ${len}`;
        p.style.strokeDashoffset = len - lo;
      }
      const pt = line.current.getPointAtLength(lo);
      head.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    };

    const build = () => {
      const w = box.current.clientWidth;
      const h = box.current.clientHeight;
      const buttons = box.current.querySelector(".actions");
      const top = box.current.querySelector("#about").offsetTop;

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
      move();
    };

    const watch = new ResizeObserver(build);
    watch.observe(box.current);
    window.addEventListener("scroll", move, { passive: true });
    return () => {
      watch.disconnect();
      window.removeEventListener("scroll", move);
    };
  }, []);

  return (
    <main ref={box} style={{ position: "relative", isolation: "isolate" }}>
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
    </main>
  );
}