import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Activities from "@/components/sections/activities";
import Membership from "@/components/sections/membership";
import Governance from "@/components/sections/governance";
import FAQ from "@/components/sections/faq";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Activities />
        <Membership />
        <Governance />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
