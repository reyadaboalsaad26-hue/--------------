import HeroSection from "@/components/hero/HeroSection";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import AboutSection from "@/components/about/AboutSection";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <HeroSection />
      <PortfolioGrid />
      <AboutSection />
      <Footer />
    </main>
  );
}
