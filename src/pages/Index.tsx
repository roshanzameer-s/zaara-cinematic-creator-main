import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturedFilms from "@/components/home/FeaturedFilms";
import AboutPreview from "@/components/home/AboutPreview";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturedFilms />
        <AboutPreview />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
