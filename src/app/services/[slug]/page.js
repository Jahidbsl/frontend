import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { services } from "../../services-data";
import { siteUrl } from "../../site";

export const instant = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

const absolute = (path) => new URL(path, siteUrl).toString();

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  const title = `${service.metaTitle} - Sahazadi`;
  const { description } = service;
  const url = `/services/${slug}`;
  const images = [{ url: service.image.src ?? service.image, alt: `${service.title} by Sahazadi` }];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Sahazadi Designs", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const heading = "font-['Bricolage_Grotesque'] font-extrabold! tracking-tight";
const button = "rounded-full border-2 px-6 py-3 font-semibold transition-transform hover:-translate-y-1 motion-reduce:transform-none";
const handles = ["-left-2 -top-2", "-right-2 -top-2", "-left-2 -bottom-2", "-right-2 -bottom-2"];

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const url = absolute(`/services/${slug}`);
  const [question, answer] = service.faq;
  const others = services.filter((s) => s.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url,
        image: absolute(service.image.src ?? service.image),
        provider: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Services", item: absolute("/services") },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="font-['DM_Sans'] text-lg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="bg-[#0057FF] text-white">
        <div className="mx-auto max-w-6xl px-[6vw] py-12">
          <Link href="/services" className="text-white! underline">All services</Link>
          <div className="mt-10 grid items-center gap-14 md:grid-cols-2">
            <div>
              <h1 className={`${heading} text-[clamp(2.75rem,7vw,5rem)] leading-none text-white!`}>{service.title}</h1>
              <p className="mt-6 text-xl leading-relaxed">{service.intro}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="https://www.fiverr.com/kaziaklima" target="_blank" rel="noopener noreferrer" className={`${button} border-white bg-white text-[#141413]!`}>
                  Hire me on Fiverr
                </a>
                <Link href="/contact" className={`${button} border-white text-white!`}>Start a project</Link>
              </div>
            </div>

            {/* image shown like a selected object in a vector editor */}
            <div className="relative border-2 border-white p-3">
              {handles.map((pos) => (
                <span key={pos} aria-hidden="true" className={`absolute ${pos} z-10 size-4 border-2 border-[#141413] bg-white`} />
              ))}
              <div className="relative aspect-square overflow-hidden">
                <Image src={service.image} alt={`${service.title} sample by Sahazadi`} fill loading="eager" fetchPriority="high" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-[6vw] py-16">
        <h2 className={`${heading} text-4xl`}>What you get</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {service.includes.map((item) => (
            <li key={item} className="border-2 border-current p-5 shadow-[6px_6px_0_#0057FF]">{item}</li>
          ))}
        </ul>

        <section className="mt-20 grid gap-6 border-y-2 border-current py-10 md:grid-cols-2">
          <h2 className={`${heading} text-3xl`}>{question}</h2>
          <p className="leading-relaxed">{answer}</p>
        </section>

        <h2 className={`${heading} mt-16 text-3xl`}>Other services</h2>
        <ul className="mt-6 flex flex-wrap gap-4">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className={`${button} inline-block border-current`}>{s.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
