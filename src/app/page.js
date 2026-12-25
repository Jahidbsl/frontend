import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollLine from "@/components/ScrollLine";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { Process, WhyMe, FAQ } from "@/components/MoreSections";
import VideoSection from "@/components/VideoSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main >
 <ScrollLine>
  <Banner />
  <About />
  <Services />
    <BeforeAfterSlider
        beforeImage="/work/before.jpg"
        afterImage="/work/after.jpg"
      />
      <VideoSection />
      <Process />
      <WhyMe />
      <FAQ />

  <Contact />
</ScrollLine>
      </main>
      <Footer />
    </>
  );
}
