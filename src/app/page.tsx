import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PcbSectionDivider from "@/components/ui/PcbSectionDivider";
import {
  About,
  Contact,
  Domains,
  Hero,
  Projects,
  Team,
} from "@/components/sections";
import Events from "@/components/sections/events/Events";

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
        <Contact />
      </main>

      <Footer />
    </>
  );
}
