"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// art = small ring image, center = big image shown in the middle
const designs = [
  { name: "Energy saving", art: "/work/T-shirt.png", center: "/model-beige.jpg" },
  { name: "Keep climbing", art: "/work/climb-art.jpg", center: "/work/Keep Climbing Invisible Streetwear Outfit.png" },
];

// Repeat the designs so the ring has at least 6 cards
const ring = Array.from({ length: Math.max(6, designs.length) }, (_, i) => designs[i % designs.length]);

export default function MockupSection() {
  const [design, setDesign] = useState(designs[0]);
  const stage = useRef(null);
  const cards = useRef([]);
  const hovered = useRef(false);

  useEffect(() => {
    const box = stage.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = box.clientWidth;
    let height = box.clientHeight;
    let frame = 0;
    let last = 0;
    let turn = 0;
    let speed = 1;

    const place = () => {
      cards.current.forEach((card, i) => {
        if (!card) return;
        const a = (i / ring.length) * Math.PI * 2 + turn;
        const depth = (Math.sin(a) + 1) / 2;
        const x = width * (0.5 + Math.cos(a) * 0.39);
        const y = height * (0.55 + Math.sin(a) * 0.3);
        card.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${0.65 + depth * 0.35})`;
        const layer = depth > 0.5 ? "20" : "5";
        if (card.style.zIndex !== layer) card.style.zIndex = layer;
      });
    };

    const draw = (time) => {
      const step = last ? Math.min(time - last, 50) : 0; // no sudden jumps
      last = time;
      // slow down and speed up gently on hover
      speed += ((hovered.current ? 0 : 1) - speed) * Math.min(1, step / 250);
      turn += (step / 7000) * speed;
      place();
      frame = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      place();
    });
    // run only while the section is on screen
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(draw);
    });
    resize.observe(box);
    view.observe(box);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  return (
    <section id="mockups" aria-label="Design mockups" className="relative z-10 overflow-hidden px-[6vw] py-12">
      <div ref={stage} className="relative mx-auto h-[clamp(34rem,80vh,52rem)] max-w-6xl">
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[90%] w-[75%] max-w-xl -translate-x-1/2 -translate-y-1/2">
          {designs.map((d) => (
            <Image key={d.name} src={d.center} alt={`${d.name} mockup`} fill
              sizes="(min-width: 768px) 576px, 75vw"
              aria-hidden={d !== design}
              className={`object-contain transition-opacity duration-500 ${d === design ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>

        {ring.map((d, i) => (
          <button key={i} type="button" ref={(el) => { cards.current[i] = el; }}
            onClick={() => setDesign(d)} aria-label={`Show ${d.name}`}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") hovered.current = true; }}
            onPointerLeave={() => { hovered.current = false; }}
            className="absolute left-0 top-0 h-20 w-20 cursor-pointer overflow-hidden rounded-xl border border-current/20 will-change-transform sm:h-24 sm:w-24">
            <Image src={d.art} alt="" fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}