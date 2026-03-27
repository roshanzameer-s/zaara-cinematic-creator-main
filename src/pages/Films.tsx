import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import film1 from "@/assets/film-1.jpg";
import film2 from "@/assets/film-2.jpg";
import film3 from "@/assets/film-3.jpg";

const films = [
  {
    id: 1,
    title: "Badi Pilusthundi",
    year: "2024",
    role: "Lead Actress",
    duration: "40 min",
    description: "A powerful Telugu short film exploring the complexities of human relationships and societal expectations. This critically acclaimed work earned the Best Actor Award from the Telugu Short Film Association.",
    award: "Best Actor Award - Telugu Short Film Association",
    image: film3,
  },
  {
    id: 2,
    title: "Vikatakavi",
    year: "2025",
    role: "Lead Actress",
    duration: "5 min",
    description: "A celebration of tradition and devotion through the lens of contemporary cinema.",
    award: "Best Performer Award",
    image: film2,
  },
  {
    id: 3,
    title: "Kaasepu Telugu lo Matladkundam",
    year: "2025",
    role: "Lead Actress",
    duration: "5 min",
    description: "A film which says about the importance of the telugu language.",
    award: "Best Student Performer",
    image: film1,
  },
];

const Films = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in-up">
              Filmography
            </p>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Short Films
            </h1>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              A collection of award-winning short films that showcase powerful storytelling 
              and cinematic excellence.
            </p>
          </div>
        </section>

        {/* Films Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="space-y-16">
              {films.map((film, index) => (
                <div
                  key={film.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-fade-in-up ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="aspect-video rounded-lg overflow-hidden hover-lift">
                      <img
                        src={film.image}
                        alt={film.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-gold font-body text-sm tracking-widest">{film.year}</span>
                      <span className="w-8 h-px bg-border" />
                      <span className="text-muted-foreground font-body text-sm">{film.duration}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                      {film.title}
                    </h2>
                    <p className="text-gold font-body text-sm uppercase tracking-widest mb-4">
                      {film.role}
                    </p>
                    <p className="text-muted-foreground font-body leading-relaxed mb-6">
                      {film.description}
                    </p>
                    <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                      <div className="w-2 h-2 bg-gold rounded-full" />
                      <span className="text-sm font-body text-foreground">{film.award}</span>
                    </div>
                  </div>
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

export default Films;
