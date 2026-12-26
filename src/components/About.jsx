"use client";

import Image from "next/image";

const tools = [
  ["Adobe Illustrator", "Vector craft, cleanup and typography"],
  ["Adobe Photoshop", "Mockups, prepress checks and color proofing"],
  ["Print and web standards", "Accurate CMYK/RGB, bleed and export setup"],
];

export default function About() {
  const tilt = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 18}deg`);
    el.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`);
  };

  const reset = (e) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };

  return (
    <section id="about" className="section split" style={{ paddingTop: "1rem", }}>
      <div
        onPointerMove={tilt}
        onPointerLeave={reset}
        className="w-full max-w-[420px] justify-self-center pb-4 perspective-[1000px]"
      >
        <div className="relative aspect-square transform-3d transition-transform duration-200 [transform:rotateX(var(--rx,4deg))_rotateY(var(--ry,-10deg))] motion-reduce:[transform:none]">
          <div className="absolute inset-x-0 bottom-0 top-[8%] rounded-xl bg-[#0057FF] shadow-[18px_18px_0_#141413]" />
          <Image
            src="/sahazadi.png"
            alt="Sahazadi, graphic designer specializing in logo, brand identity and vector design"
            fill
            sizes="(max-width: 768px) 90vw, 500px"
            className="rounded-b-xl object-contain translate-z-[45px] scale-[.96]"
          />
          <a
            href="https://www.fiverr.com/kaziaklima"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-3.5 -left-2.5 rounded-md border-2 border-[#141413] bg-[#F9F9F8] px-4 py-2 font-semibold translate-z-[90px]"
          >
            Sahazadi, Graphic Designer
          </a>
        </div>
      </div>

      <div>
        <h2 className="font-extrabold">About me</h2>
        <p>
          I design logos, brand identities and T-shirt graphics, and convert images into vectors.
          Whether you need a new brand mark or a clean rebuild of an AI-generated or rough draft,
          you get scalable, production-ready files, clear communication and on-time delivery.
        </p>
        <ul className="mt-6">
          {tools.map(([name, use]) => (
            <li key={name} className="grid border-b border-[#d5d5d1] py-4">
              <strong>{name}</strong>
              <span className="text-[#595955]">{use}</span>
            </li>
          ))}
        </ul>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Sahazadi",
            jobTitle: "Graphic Designer",
            sameAs: ["https://www.fiverr.com/kaziaklima"],
          }),
        }}
      />
    </section>
  );
}