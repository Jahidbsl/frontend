import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services } from "../../services-data";

export const instant = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const title = `${service.metaTitle} - Sahazadi`;
  const { description, image } = service;
  const url = `/services/${slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [image], type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const heading = "font-['Bricolage_Grotesque'] font-extrabold!";

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
    <Navbar />
    <main className="mx-auto max-w-5xl px-[6vw] py-12 font-['DM_Sans'] text-lg">
      <Link href="/#services" className="underline">Back to all services</Link>

      <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className={`${heading} text-[clamp(2rem,5vw,3.5rem)] leading-tight`}>{service.title}</h1>
          <p className="mt-4">{service.intro}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/#contact" className="rounded-md bg-[#0057FF] px-4 py-2 font-semibold text-white!">
              Start a project
            </Link>
            <a href="https://www.fiverr.com/kaziaklima" target="_blank" rel="noopener noreferrer" className="rounded-md border-2 border-current px-4 py-2 font-semibold">
              Hire me on Fiverr
            </a>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-lg border-2 border-[#141413] shadow-[8px_8px_0_#0057FF]">
          <Image src={service.image} alt={`${service.title} sample by Sahazadi`} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>

      <h2 className={`${heading} mt-16 text-3xl`}>What you get</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6">
        {service.includes.map((item) => <li key={item}>{item}</li>)}
      </ul>

      <h2 className={`${heading} mt-12 text-3xl`}>{service.faq[0]}</h2>
      <p className="mt-4">{service.faq[1]}</p>
    </main>
    <Footer />
    </>
  );
}