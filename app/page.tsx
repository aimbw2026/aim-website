import NeuralCanvas from "@/components/NeuralCanvas";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import Services from "@/components/Services";
import AISolutions from "@/components/AISolutions";
import About from "@/components/About";
import DigitalProducts from "@/components/DigitalProducts";
import Consulting from "@/components/Consulting";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      {/* Animated neural network background — fixed behind everything */}
      <NeuralCanvas />

      <Hero />
      <StatsStrip />

      <div className="glow-divider" />
      <Services />

      <div className="glow-divider" />
      <AISolutions />

      <div className="glow-divider" />
      <About />

      <div className="glow-divider" />
      <DigitalProducts />

      <div className="glow-divider" />
      <Consulting />

      <div className="glow-divider" />
      <Testimonials />

      <CTABanner />

      <div className="glow-divider" />
      <Contact />

      <Footer />
    </>
  );
}
