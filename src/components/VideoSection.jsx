"use client";
import { useEffect, useRef } from "react";

const details = [
  ["Rough sketch", "I start from your idea, sketch or low-quality image."],
  ["Clean paths", "I redraw the artwork with tidy, editable anchor points."],
  ["Color and export", "I add color and prepare files for print and web."],
];

export default function VideoSection() {
  const video = useRef(null);

  useEffect(() => {
    const el = video.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;

    const watch = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.4 }
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <section id="video" className="px-[6vw] py-12">
      <div className="flex w-full flex-col items-center gap-12 lg:flex-row lg:gap-28">
        <div className="w-full lg:flex-1">
          <h2 className="font-extrabold!">Watch me work</h2>
          <p>See how a rough sketch becomes a clean vector.</p>

          <ol className="mt-6 list-none space-y-5">
            {details.map(([name, text], i) => (
              <li key={name} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0057FF] font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold">{name}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 font-semibold">For more videos, visit my YouTube channel.</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <a href="#contact" className="btn">Start a project</a>
            <a
              href="https://www.youtube.com/@sahazadidesigns"
              target="_blank"
              rel="noreferrer"
              className="btn red"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#D9381E", borderColor: "#D9381E" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch on YouTube
            </a>
          </div>
        </div>

        <div className="order-first w-full overflow-hidden rounded-2xl border-2 border-[#141413] bg-black shadow-[12px_12px_0_#0057FF] lg:order-none lg:w-[55%] lg:shrink-0">
          <video
            ref={video}
            className="block aspect-video w-full object-contain"
            src="/video/process.mp4"
            poster="/video/poster.jpg"
            controls
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
      </div>
    </section>
  );
}