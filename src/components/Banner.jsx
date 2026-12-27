"use client";
import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const titles = {
  about: "About",
  services: "Services",
  mocup: "Mockups",
  video: "Video",
  process: "Process",
  whyme: "Why me",
  faq: "FAQ",
  contact: "Contact",
};

export default function Banner() {
  const stage = useRef(null);
  const pathname = usePathname();

  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.transform = `rotateX(${18 - y * 24}deg) rotateY(${-22 + x * 34}deg)`;
  };
  const reset = () => (stage.current.style.transform = "");

  // short banner on every page except home
  if (pathname !== "/") {
    const title = titles[pathname?.split("/")[1]] ?? "Sahazadi Designs";
    return (
      <div className="px-[6vw] pb-6 pt-24">
        <p className="font-['Bricolage_Grotesque'] text-3xl font-extrabold">{title}</p>
        <Link href="/" className="underline">Back to home</Link>
      </div>
    );
  }

  return (
    <section id="top" className="banner">
      <div>
        <h1>Rough artwork in. Clean vectors out.</h1>
        <p>I’m Sahazadi, a brand identity, logo and vector designer. I build and rebuild artwork that stays sharp on a business card or a billboard.</p>
        <div className="actions">
          <Link className="btn" href="/contact">Start a project</Link>
          <a className="btn ghost" href="https://www.behance.net/suraeasahazad" target="_blank" rel="noreferrer">View my work</a>
        </div>
      </div>

      <div className="scene" style={{ minHeight: 560 }} onPointerMove={tilt} onPointerLeave={reset} aria-hidden="true">
        <div className="stage" style={{ width: "min(460px, 72vw)" }} ref={stage}>
          {["sketch", "path", "color"].map((layer) => (
            <svg key={layer} className={`layer ${layer}`} viewBox="0 0 300 300">
              <path d="M150 40C230 40 265 105 250 165S185 265 150 260 65 225 50 165 70 40 150 40Z" />
              {layer === "path" && (
                <g className="anchors">
                  <line x1="70" y1="40" x2="230" y2="40" />
                  {[[150, 40], [250, 165], [150, 260], [50, 165], [70, 40], [230, 40]].map(([x, y]) => (
                    <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" />
                  ))}
                </g>
              )}
              {layer === "color" && <text x="150" y="182">S</text>}
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}