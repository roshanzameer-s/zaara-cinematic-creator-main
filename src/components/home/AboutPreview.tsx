import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const AboutPreview = () => {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">
              About Me
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Storyteller at Heart
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                I'm Zaara, an award-winning short film creator, actress, and digital influencer from India. 
                My journey in cinema began with a passion for storytelling that transcends the ordinary.
              </p>
              <p>
                From winning the Best Actor Award at the Telugu Short Film Association for "Badi Pilusthundi" 
                to being recognized as the Best Student Performer, my work reflects a commitment to 
                authentic, impactful narratives.
              </p>
              <p>
                Beyond the screen, I connect with over 100,000 followers on Instagram, sharing my creative 
                journey and collaborating with brands that align with my vision.
              </p>
            </div>
            <Button asChild variant="goldOutline" size="lg" className="mt-8">
              <Link to="/about">
                Read Full Story
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
          
          <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="aspect-square bg-gradient-to-br from-gold/20 to-transparent rounded-lg p-8">
              <div className="w-full h-full bg-secondary rounded-lg flex items-center justify-center border border-border">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-gold flex items-center justify-center">
                    <span className="text-3xl font-display font-bold text-background">Z</span>
                  </div>
                  <blockquote className="text-lg font-display italic text-foreground mb-4">
                    "Cinema is not just about telling stories—it's about making people feel alive."
                  </blockquote>
                  <p className="text-gold text-sm font-body tracking-widest">— ZAARA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
