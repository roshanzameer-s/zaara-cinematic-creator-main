import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Award, Trophy, Star, Medal } from "lucide-react";

const awards = [
  {
    title: "Best Actor Award",
    organization: "Telugu Short Film Association",
    year: "2024",
    project: "Badi Pilusthundi",
    description: "Recognized for exceptional performance and emotional depth in portraying complex characters.",
    icon: Trophy,
  },
  {
    title: "Best Student Performer",
    organization: "Regional Film Academy",
    year: "2023",
    project: "Echoes of Silence",
    description: "Awarded for outstanding contribution to student cinema and exceptional talent.",
    icon: Star,
  },
  {
    title: "Best Content Creator Award",
    organization: "Digital Media Awards",
    year: "2023",
    project: "Digital Content",
    description: "Honored for creating impactful and engaging content that resonates with audiences.",
    icon: Award,
  },
  {
    title: "Best Dancer Award",
    organization: "Navaratri Utsav Committee",
    year: "2023",
    project: "Navaratri Utsav",
    description: "Celebrated for extraordinary dance performance blending classical and contemporary styles.",
    icon: Medal,
  },
];

const recognition = [
  "Official Selection at 5+ Regional Film Festivals",
  "Featured in Emerging Filmmakers Showcase 2023",
  "Guest Speaker at College Film Workshops",
  "Influencer Partnership with Major Brands",
  "100K+ Social Media Following",
];

const Awards = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in-up">
              Recognition
            </p>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Awards & Honors
            </h1>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              A testament to dedication, passion, and the pursuit of excellence in cinema and digital content creation.
            </p>
          </div>
        </section>

        {/* Major Awards */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Major Awards
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {awards.map((award, index) => (
                <div
                  key={index}
                  className="p-8 bg-card rounded-lg border border-border hover:border-gold/50 transition-all duration-300 hover-lift animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-lg bg-gradient-gold flex items-center justify-center flex-shrink-0">
                      <award.icon className="w-8 h-8 text-background" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-gold font-body text-sm tracking-widest">{award.year}</span>
                        <span className="w-4 h-px bg-border" />
                        <span className="text-muted-foreground font-body text-sm">{award.project}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold mb-2">{award.title}</h3>
                      <p className="text-gold font-body text-sm uppercase tracking-widest mb-3">
                        {award.organization}
                      </p>
                      <p className="text-muted-foreground font-body text-sm leading-relaxed">
                        {award.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Recognition */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold">
                  Other Recognition
                </h2>
              </div>
              
              <div className="space-y-4">
                {recognition.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                    <span className="font-body text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Awards;
