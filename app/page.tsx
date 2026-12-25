import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Chapters from "@/components/sections/chapters";
import Membership from "@/components/sections/membership";
import Governance from "@/components/sections/governance";
import Activities from "@/components/sections/activities";
import Protocol from "@/components/sections/protocol";
import FAQ from "@/components/sections/faq";
import Close from "@/components/sections/close";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <About />
        <Chapters />
        <Membership />
        <Governance />
        <Activities />
        <Protocol />
        <FAQ />
        <Close />
      </main>
      <Footer />
    </div>
  );
}
