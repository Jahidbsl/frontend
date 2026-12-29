import Image from "next/image";

const services = [
  { title: "Logo and brand identity", text: "Minimal marks, brand guidelines and visual systems.", image: "/work/logo-meltrova.jpg" },
  { title: "Vector cleanup and redraw", text: "Low-res, rough or AI-generated art redrawn as clean vectors.", image: "/work/vector-meltrova.jpg" },
  { title: "T-shirt and apparel graphics", text: "Print-ready typography, illustrations and separations.", image: "/work/tshirt.png" },
  { title: "Production and web files", text: "AI, EPS, SVG, PDF and high-resolution PNG.", image: "/work/files.jpg" },
];

function ServiceCard({ title, text, image }) {
  return (
    <li tabIndex={0} className="group h-96 perspective-[900px]">
      <div className="relative h-full transform-3d transition-transform duration-700 group-hover:rotate-y-180 group-focus-within:rotate-y-180 motion-reduce:transition-none">
        <div className="absolute inset-0 overflow-hidden rounded-lg border-2 border-[#141413] shadow-[8px_8px_0_#0057FF] backface-hidden">
          <Image
            src={image}
            alt={`${title} sample`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-end bg-linear-to-b from-transparent from-45% to-[#141413]/90 p-6">
            <h3 className="font-['Bricolage_Grotesque'] text-2xl font-extrabold text-white">{title}</h3>
          </div>
        </div>

        <div className="absolute inset-0 flex flex-col items-start justify-end gap-5 rounded-lg border-2 border-[#0057FF] bg-[#22221f] p-6 shadow-[8px_8px_0_#0057FF] rotate-y-180 backface-hidden">
          <p className="font-['DM_Sans'] text-lg text-white!">{text}</p>
          <a href="#contact" className="rounded-md bg-[#0057FF] px-4 py-2 font-semibold text-white!">
            Start a project
          </a>
        </div>
      </div>
    </li>
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="px-[6vw] py-12">
      <h2 id="services-title" className="font-['Bricolage_Grotesque'] text-[clamp(2rem,4vw,3rem)] font-extrabold!">
        Services
      </h2>
      <ul className="mt-8 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </ul>
    </section>
    
  );
}