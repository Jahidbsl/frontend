
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const blankMockup = "/work/Mockup/Girldami.png";

const designs = [
  {
    name: "Introvert Cat",
    art: "/work/mocup-logo/Introvertcat.png",
    center: "/work/Mockup/intovart.png",
  },
  {
    name: "Lazy",
    art: "/work/mocup-logo/lazy.png",
    center: "/work/Mockup/lazy.png",
  },
  {
    name: "Keep Climbing",
    art: "/work/mocup-logo/Keepclaimbing.png",
    center: "/work/Mockup/Keepclimbing.png",
  },
  {
    name: "Avenza",
    art: "/work/mocup-logo/Avenza.png",
    center: "/work/Mockup/avenza.png",
  },
];

export default function MockupSection() {
  const [activeImage, setActiveImage] = useState(blankMockup);

  const stage = useRef(null);
  const cards = useRef([]);
  const hovered = useRef(false);

  useEffect(() => {
    const box = stage.current;
    if (!box) return;

    const still = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = box.clientWidth;
    let height = box.clientHeight;
    let frame = 0;
    let last = 0;
    let turn = 0;
    let speed = 1;

    const place = () => {
      cards.current.forEach((card, i) => {
        if (!card) return;

        const a = (i / designs.length) * Math.PI * 2 + turn;
        const depth = (Math.sin(a) + 1) / 2;

        const x = width * (0.5 + Math.cos(a) * 0.39);
        const y = height * (0.55 + Math.sin(a) * 0.3);

        card.style.transform =
          `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${0.65 + depth * 0.35})`;

        card.style.zIndex = depth > 0.5 ? "20" : "5";
      });
    };

    const draw = (time) => {
      const step = last ? Math.min(time - last, 50) : 0;
      last = time;

      speed +=
        ((hovered.current ? 0 : 1) - speed) *
        Math.min(1, step / 250);

      turn += (step / 7000) * speed;

      place();
      frame = requestAnimationFrame(draw);
    };

    place();

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      place();
    });

    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;

      if (entry.isIntersecting && !still) {
        frame = requestAnimationFrame(draw);
      }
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
    <section
      id="mockups"
      aria-label="Design mockups"
      className="relative z-10 overflow-hidden px-[4vw] py-16"
    >
      <div
        ref={stage}
        className="relative mx-auto h-[clamp(38rem,85vh,58rem)] max-w-7xl"
      >
        {/* CENTER MOCKUP */}

        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[90%] w-[85%] max-w-4xl -translate-x-1/2 -translate-y-1/2">

          <Image
            key={activeImage}
            src={activeImage}
            alt="Minimalist brand identity logo design and mockup by Sahazadi"
            fill
            priority
            sizes="(min-width: 1024px) 850px, 85vw"
            className="object-contain transition-opacity duration-500"
          />

        </div>

        {/* FOUR UNIQUE ROTATING LOGOS */}

        {designs.map((d, i) => (
          <button
            key={d.name}
            type="button"
            ref={(el) => {
              cards.current[i] = el;
            }}
            onClick={() => setActiveImage(d.center)}
            aria-label={`Show ${d.name}`}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                hovered.current = true;
              }
            }}
            onPointerLeave={() => {
              hovered.current = false;
            }}
            className="absolute left-0 top-0 h-24 w-24 cursor-pointer overflow-hidden rounded-xl border border-white/20 bg-red-900/60 shadow-xl will-change-transform transition-shadow hover:shadow-2xl sm:h-28 sm:w-28 md:h-32 md:w-32"
          >
            <Image
              src={d.art}
              alt={`${d.name} logo`}
              fill
              sizes="128px"
              className="object-contain p-2"
            />
          </button>
        ))}

      </div>
    </section>
  );
}
