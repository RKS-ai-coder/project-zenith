import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PcbSectionDivider from "@/components/ui/PcbSectionDivider";
import {
  About,
  Achievements,
  Contact,
  Domains,
  Events,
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
        <Achievements />
        <PcbSectionDivider />
        <Events />
        <PcbSectionDivider />
        <Team />
        <PcbSectionDivider />
        <Contact />
      </main>

      <Footer />
    </>
  );
}