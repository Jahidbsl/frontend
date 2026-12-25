const steps = [
  ["Brief", "You share your idea, files, sizes and deadline."],
  ["Sketch", "I explore concepts and agree on a direction with you."],
  ["Vectorize", "I build clean, scalable artwork in Illustrator."],
  ["Deliver", "You get print and web files, ready to use."],
];

const reasons = [
  ["Clean paths", "Tidy anchor points that stay easy to edit."],
  ["Print ready", "Correct color mode, bleed and export setup."],
  ["Clear updates", "You know where your project stands."],
];

const faqs = [
  ["What do you need to get started?", "Your idea or existing artwork, the sizes you need, where you will use it and your deadline."],
  ["Which files will I receive?", "AI, EPS, SVG, PDF and high-resolution PNG, depending on your project."],
  ["Can you fix AI-generated artwork?", "Yes. I redraw it as a clean, editable vector file."],
  ["Can you work from a low-quality image?", "In most cases, yes. Send it first so I can check which details can be recovered."],
];
const icons = [
  "M5 19C5 9 19 15 19 5M3 17h4v4H3zM17 3h4v4h-4z",
  "M7 9V3h10v6M7 18H4v-8h16v8h-3M7 14h10v7H7z",
  "M4 5h16v11H9l-5 4zM8 10l3 3 5-5",
];

const title = "text-center font-extrabold!";

export function Process() {
  return (
    <section id="process" className="px-[6vw] py-12">
      <h2 className={title}>How I work</h2>
      <ol className="mt-8 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([name, text], i) => (
          <li key={name} className="rounded-xl border-2 border-[#141413] bg-white p-6 shadow-[8px_8px_0_#0057FF] transition hover:-translate-y-2">
            <span className="text-4xl font-extrabold text-[#0057FF]">{i + 1}</span>
            <h3 className="mt-3 text-xl font-extrabold">{name}</h3>
            <p className="mt-2">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}



export function WhyMe() {
  return (
    <section id="why" className="relative overflow-hidden bg-[#141413] px-[6vw] py-20 text-white">
      <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#0057FF]/30 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D9381E]/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <h2 className={title}>Why work with me</h2>
        <p className="mx-auto text-center text-[#bdbdb8]!">
          Careful files and clear communication, from the first message to final delivery.
        </p>

        <ul className="mt-12 flex list-none flex-col gap-6 md:flex-row">
          {reasons.map(([name, text], i) => (
            <li
              key={name}
              className="group relative flex-1 overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-8 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-[#0057FF] hover:shadow-[0_20px_50px_-15px_rgba(0,87,255,.6)]"
            >
              <span className="absolute right-5 top-2 text-7xl font-extrabold text-white/5">0{i + 1}</span>
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0057FF] transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                  <path d={icons[i]} />
                </svg>
              </span>
              <h3 className="mt-6 text-2xl font-extrabold">{name}</h3>
              <p className="mt-2 text-[#d5d5d1]!">{text}</p>
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-[#0057FF] to-[#D9381E] transition-all duration-500 group-hover:w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="px-[6vw] py-12">
      <h2 className={title}>Common questions</h2>
      <div className="mx-auto mt-8 max-w-3xl space-y-4">
        {faqs.map(([question, answer]) => (
          <details key={question} name="faq" className="group rounded-xl border-2 border-[#141413] bg-white p-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 font-semibold">
              {question}
              <span className="text-2xl leading-none text-[#0057FF] transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}