import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import Contact from "@/sections/Contact";
import Focus from "@/sections/Focus";
import Hero from "@/sections/Hero";
import Intent from "@/sections/Intent";
import Journey from "@/sections/Journey";
import Tech from "@/sections/Tech";

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-black overflow-hidden selection:bg-primary selection:text-black">
      <NavBar />
      <main>
        <Hero />
        <Focus />
        <Intent />
        <Tech />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
