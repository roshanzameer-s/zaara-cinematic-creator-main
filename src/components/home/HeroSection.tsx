import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, Award } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden film-grain">
      {/* Background Image */}
      <div className="absolute inset-0">
  <img
    src={heroImage}
    alt="Zaara - Filmmaker"
    className="w-full h-full object-cover object-top"
  />
  
  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
</div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-black font-body text-sm uppercase tracking-[0.3em] mb-6 animate-fade-in-up">
            Award-Winning Filmmaker & Digital Creator
          </p>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            ZAARA
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/80 font-body font-light max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Crafting cinematic stories that move hearts and minds. 
            From award-winning short films to inspiring 100K+ followers.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild variant="gold" size="xl">
              <Link to="/films">
                <Play className="w-5 h-5 mr-2" />
                Watch Films
              </Link>
            </Button>
            <Button asChild variant="hero" size="xl">
              <Link to="/awards">
                <Award className="w-4 h-4 mr-2" />
                View Awards
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-gold rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
