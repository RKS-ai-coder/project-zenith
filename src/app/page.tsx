import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PcbSectionDivider from "@/components/ui/PcbSectionDivider";
import {
  About,
  Contact,
  Domains,
  Events,
  Gallery,
  Hero,
  Projects,
  Team,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <PcbSectionDivider />
        <About />
        <PcbSectionDivider />
        <Domains />
        <PcbSectionDivider />
        <Projects />
        <PcbSectionDivider />
        <Events />
        <PcbSectionDivider />
        <Team />
        <PcbSectionDivider />
        <Gallery />
        <PcbSectionDivider />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
