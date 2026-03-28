import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Instagram, Youtube, ExternalLink } from "lucide-react";

const stats = [
  { number: "100K+", label: "Instagram Followers" },
  { number: "50+", label: "Brand Collaborations" },
  { number: "1M+", label: "Total Reach" },
  { number: "5%+", label: "Engagement Rate" },
];

const collaborations = [
  {
    category: "Fashion & Lifestyle",
    description: "Partnered with leading fashion brands for authentic lifestyle content that resonates with young audiences.",
  },
  {
    category: "Beauty & Cosmetics",
    description: "Created engaging beauty content showcasing traditional and contemporary looks.",
  },
  {
    category: "Tech & Digital",
    description: "Collaborated with tech brands to create relatable content for the digital-native generation.",
  },
  {
    category: "Entertainment",
    description: "Promoted films, web series, and entertainment platforms to engaged audiences.",
  },
];

const Influence = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in-up">
              Digital Presence
            </p>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Influence & Reach
            </h1>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Building an authentic community of cinema lovers, creators, and dreamers 
              through impactful digital storytelling.
            </p>
            
            <div className="flex items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Button asChild variant="gold" size="lg">
                <a href="https://www.instagram.com/zaara_officialpage/" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-5 h-5 mr-2" />
                  Follow on Instagram
                </a>
              </Button>
              <Button asChild variant="goldOutline" size="lg">
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                  <Youtube className="w-5 h-5 mr-2" />
                  Subscribe
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-background border-y border-border">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm font-body uppercase tracking-widest text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Influence */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
                More Than Numbers
              </h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                My digital presence is an extension of my artistic vision. Every post, story, and collaboration 
                is crafted to inspire creativity, celebrate culture, and connect with audiences on a deeper level.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                With 100K+ followers who trust my voice, I partner with brands that share my values of 
                authenticity, creativity, and cultural celebration. Together, we create content that 
                resonates and drives meaningful engagement.
              </p>
            </div>
          </div>
        </section>

        {/* Collaborations */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">
                Partnerships
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Brand Collaborations
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {collaborations.map((collab, index) => (
                <div
                  key={index}
                  className="p-8 bg-card rounded-lg border border-border hover:border-gold/50 transition-colors duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-xl font-display font-bold mb-4 text-gradient-gold">
                    {collab.category}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {collab.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Let's Collaborate
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto mb-8">
              Interested in working together? I'm always open to meaningful partnerships 
              that align with my creative vision.
            </p>
            <Button asChild variant="gold" size="xl">
              <a href="/contact">
                Get in Touch
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Influence;
