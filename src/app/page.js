
import { FAQ, Process, WhyMe } from "@/components/MoreSections";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Services from "@/components/Services";

export const metadata = {
  title: "About - Sahazadi",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      
      <main>
        <Services/>
       <BeforeAfterSlider/>
        <Process/>
        <WhyMe/>
        <FAQ/>
        </main>
     
    </>
  );
}