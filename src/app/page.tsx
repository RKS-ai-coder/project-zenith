import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Domains from "@/components/sections/Domains";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Events from "@/components/sections/Events";
import Team from "@/components/sections/Team";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Domains />
        <Projects />
        <Achievements />
        <Events />
        <Team />
        <Contact />
      </main>

      <Footer />
    </>
  );
}