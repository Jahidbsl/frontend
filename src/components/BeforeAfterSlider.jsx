"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const slides = [1, 2, 3, 4, 5].map((n) => ({
  before: `/work/before${n}.jpg`,
  after: `/work/after${n}.jpg`,
}));

export default function BeforeAfterSlider({ autoPlay = true, interval = 35 }) {
  const [position, setPosition] = useState(50);
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const current = useRef(50);
  const direction = useRef(1);
  const resume = useRef(null);

  useEffect(() => () => clearTimeout(resume.current), []);

  useEffect(() => {
    if (!autoPlay || isPaused || hasInteracted) return;

    const timer = window.setInterval(() => {
      let next = current.current + direction.current * 0.45;

      if (next >= 85) {
        direction.current = -1;
        next = 85;
      } else if (next <= 15) {
        direction.current = 1;
        next = 15;
        setIndex((i) => (i + 1) % slides.length); // porer image
      }

      current.current = next;
      setPosition(next);
    }, interval);

    return () => window.clearInterval(timer);
  }, [autoPlay, interval, isPaused, hasInteracted]);

  const handleChange = (event) => {
    current.current = Number(event.target.value);
    setPosition(current.current);
    setHasInteracted(true);

    clearTimeout(resume.current);
    resume.current = setTimeout(() => {
      setHasInteracted(false);
      setIsPaused(false);
    }, 3000);
  };

  const { before, after } = slides[index];

  return (
    <section className="w-full px-[6vw] py-12">
       <h2 className="text-center py-4 font-extrabold!">Before and after</h2>
      <div
        className="relative mx-auto aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl bg-[#EFEFED] shadow-xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        
        {/* Images */}
        <div key={index} className="absolute inset-0 transition-opacity duration-700 starting:opacity-0">
          <Image
            src={after}
            alt={`Project ${index + 1} final vector artwork`}
            fill
            sizes="(max-width: 768px) 100vw, 900px"
            className="pointer-events-none select-none object-cover"
          />
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <Image
              src={before}
              alt={`Project ${index + 1} original artwork`}
              fill
              sizes="(max-width: 768px) 100vw, 900px"
              className="pointer-events-none select-none object-cover"
            />
          </div>
        </div>

        {/* Labels */}
        <span className="absolute left-4 top-4 z-20 rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white sm:left-6 sm:top-6">
          Before
        </span>
        <span className="absolute right-4 top-4 z-20 rounded-full bg-[#0057FF] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white sm:right-6 sm:top-6">
          After
        </span>

        {/* Divider */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.35)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0057FF] text-white shadow-lg">
            <span aria-hidden="true" className="text-lg leading-none">
              ↔
            </span>
          </div>
        </div>

        {/* Slider */}
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={position}
          onChange={handleChange}
          aria-label="Compare before and after artwork"
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <p className="mx-auto mt-3 text-center text-sm text-[#595955]">
        {hasInteracted
          ? "Drag the slider to compare the original and finished vector artwork."
          : "Watch the comparison, or drag the slider to explore it yourself."}
      </p>
    </section>
  );
}