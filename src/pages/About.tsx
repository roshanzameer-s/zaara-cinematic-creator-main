import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import heroImage from "../assets/hero-image.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 animate-fade-in-up">
                <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">
                  About Zaara
                </p>
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
                  The Journey Behind the Lens
                </h1>
                <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                  <p>
                    Born with an innate passion for storytelling, I discovered the magic of cinema at a young age. 
                    Growing up in India, surrounded by rich cultural narratives and diverse art forms, I knew 
                    my calling was to bring stories to life.
                  </p>
                  <p>
                    My journey began on stage, where I learned the power of performance and emotional expression. 
                    This foundation in classical arts, combined with modern filmmaking techniques, shapes my 
                    unique approach to cinema.
                  </p>
                  <p>
                    Today, I'm proud to have created over 15 short films, won multiple awards including the 
                    prestigious Best Actor Award from the Telugu Short Film Association, and built a community 
                    of over 100,000 followers who share my love for authentic storytelling.
                  </p>
                </div>
              </div>
              
              <div className="order-1 lg:order-2 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <div className="relative">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-gold">
                    <img
                      src={heroImage}
                      alt="Zaara"
                      className="max-w-full h-auto object-contain"
                    />
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-card border border-border p-6 rounded-lg">
                    <div className="text-3xl font-display font-bold text-gradient-gold">3+</div>
                    <div className="text-sm text-muted-foreground font-body">Years in Acting</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">
                My Philosophy
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
                Stories That Resonate
              </h2>
              <blockquote className="text-2xl md:text-3xl font-display italic text-foreground/80 mb-8 leading-relaxed">
                "Every frame is an opportunity to touch someone's soul. I believe in creating cinema 
                that doesn't just entertain, but transforms."
              </blockquote>
              <div className="w-20 h-0.5 bg-gradient-gold mx-auto" />
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">
                What I Do
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Areas of Expertise
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Acting",
                  description: "Bringing characters to life with emotional depth and authenticity. Trained in both classical and contemporary performance techniques.",
                },
                {
                  title: "Filmmaking",
                  description: "From concept to screen, crafting short films that tell compelling stories with cinematic excellence.",
                },
                {
                  title: "Content Creation",
                  description: "Engaging 100K+ followers with authentic content that inspires and connects through the power of digital storytelling.",
                },
              ].map((skill, index) => (
                <div
                  key={index}
                  className="p-8 bg-background rounded-lg border border-border hover:border-gold/50 transition-colors duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-xl font-display font-bold mb-4 text-gradient-gold">
                    {skill.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
