"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const slides = [
  ["Bear", "bear-before.jpg", "bear-after.png"],
  ["Coffee logo", "coffee-before.png", "coffee-after.png"],
  ["Dog", "dog-before.png", "dog-after.png"],
  ["T-shirt design", "tshirt-before.jpeg", "tshirt-after.png"],
  ["Octopus", "OctopusBefore.jpg", "OctopusAfter.jpg"],
];

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [held, setHeld] = useState(false);
  const current = useRef(50);
  const direction = useRef(1);
  const resume = useRef(null);

  useEffect(() => () => clearTimeout(resume.current), []);

  useEffect(() => {
    if (hover || held) return;
    const timer = setInterval(() => {
      let next = current.current + direction.current * 0.45;
      if (next >= 85) {
        direction.current = -1;
        next = 85;
      } else if (next <= 15) {
        direction.current = 1;
        next = 15;
        setIndex((i) => (i + 1) % slides.length);
      }
      current.current = next;
      setPosition(next);
    }, 35);
    return () => clearInterval(timer);
  }, [hover, held]);

  const change = (e) => {
    current.current = Number(e.target.value);
    setPosition(current.current);
    setHeld(true);
    clearTimeout(resume.current);
    resume.current = setTimeout(() => {
      setHeld(false);
      setHover(false);
    }, 3000);
  };
  const moveLeft = () => {
  const next = Math.max(0, position - 5);
  current.current = next;
  setPosition(next);
  setHeld(true);
  clearTimeout(resume.current);
  resume.current = setTimeout(() => setHeld(false), 3000);
};

const moveRight = () => {
  const next = Math.min(100, position + 5);
  current.current = next;
  setPosition(next);
  setHeld(true);
  clearTimeout(resume.current);
  resume.current = setTimeout(() => setHeld(false), 3000);
};

  const [name, before, after] = slides[index];
  const sizes = "(max-width: 900px) 90vw, 800px";

  return (
    <section className="w-full px-[6vw] py-16">
      
      <h2 className="py-4 text-center font-extrabold!">Before and after</h2>

      <div
        className="relative mx-auto aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div key={index} className="absolute inset-0 transition-opacity duration-700 starting:opacity-0">
          <Image src={`/work/compare/${after}`} alt={`${name} final vector artwork`} fill sizes={sizes} className="object-contain" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)`, background: "#fff" }}>
            <Image src={`/work/compare/${before}`} alt={`${name} original artwork`} fill sizes={sizes} className="object-contain" />
          </div>
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">Before</span>
        <span className="absolute right-4 top-4 rounded-full bg-[#0057FF] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">After</span>

        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#0057FF]" style={{ left: `${position}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0057FF] text-white shadow-lg">
            ↔
          </span>
        </div>
{/* Previous Slide */}
<button
  onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
  aria-label="Previous image"
  className="absolute left-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-black shadow-lg transition hover:bg-[#0057FF] hover:text-white"
>
  ←
</button>

{/* Next Slide */}
<button
  onClick={() => setIndex((i) => (i + 1) % slides.length)}
  aria-label="Next image"
  className="absolute right-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-black shadow-lg transition hover:bg-[#0057FF] hover:text-white"
>
  →
</button>
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={position}
          onChange={change}
          aria-label="Compare before and after artwork"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
        
      </div>

      <p className="mx-auto mt-3 text-center text-sm">{name}: drag the slider to compare.</p>
    </section>
  );
}