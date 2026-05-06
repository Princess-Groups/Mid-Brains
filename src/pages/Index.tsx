import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Classes } from "@/components/Classes";
import { WhyUs } from "@/components/WhyUs";
import { Highlights } from "@/components/Highlights";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { WelcomePopup } from "@/components/WelcomePopup";

const Index = () => (
  <div className="min-h-screen relative overflow-hidden">
    <Navbar />
    <main>
      <Hero />
      <Classes />
      <Highlights />
      <WhyUs />
      <Reviews />
      <Contact />
    </main>
    <Footer />
    <FloatingWhatsApp />
    <WelcomePopup />
  </div>
);

export default Index;
