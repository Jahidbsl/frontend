
import { FAQ, Process, WhyMe } from "@/components/MoreSections";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Services from "@/components/Services";

import { pageMeta } from "./seo";

export const metadata = pageMeta({
  title: "Graphic Designer in Bangladesh | Logo & Branding",
  description: "logos, branding, image to vector, T-shirt and packaging design by Sahazadi, a graphic designer in Bangladesh. Hire me on Fiverr.",
  path: "/",
});

export default function HomePage() {
  return (
    <>

      <main>
        <Services />
        <BeforeAfterSlider />
        <Process />
        <WhyMe />
        <FAQ />
      </main>

    </>
  );
}