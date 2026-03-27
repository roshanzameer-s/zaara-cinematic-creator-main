import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import film1 from "@/assets/film-1.jpg";
import film2 from "@/assets/film-2.jpg";
import film3 from "@/assets/film-3.jpg";

const featuredFilms = [
  {
    id: 1,
    title: "Badi Pilusthundi",
    role: "Lead Actress",
    award: "Best Actor Award - Telugu Short Film Association",
    image: film3,
  },
  {
    id: 2,
    title: "Vikatakavi",
    role: "Lead Actress",
    award: "Best short film award",
    image: film2,
  },
  {
    id: 3,
    title: "Kasepu Telugu lo Matladkundam",
    role: "Lead Actor",
    award: "Best Actor Award",
    image: film1,
  },
];

const FeaturedFilms = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">
            Featured Work
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Award-Winning Films
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            A selection of short films that have earned recognition at prestigious festivals and associations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredFilms.map((film, index) => (
            <div
              key={film.id}
              className="group relative overflow-hidden rounded-lg hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={film.image}
                  alt={film.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-gold text-xs font-body uppercase tracking-widest mb-2">
                  {film.role}
                </p>
                <h3 className="text-xl font-display font-bold mb-2">{film.title}</h3>
                <p className="text-sm text-muted-foreground font-body opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {film.award}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="goldOutline" size="lg">
            <Link to="/films">
              View All Films
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedFilms;
