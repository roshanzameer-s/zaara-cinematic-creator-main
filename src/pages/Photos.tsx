import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import film1 from "@/assets/film-1.jpg";
import film2 from "@/assets/film-2.jpg";
import film3 from "@/assets/film-3.jpg";
import heroImage from "@/assets/hero-image.jpg";
import pic1 from "@/assets/pic1.jpg";
import pic2 from "@/assets/pic2.jpg";
import pic3 from "@/assets/pic3.jpg";
import pic4 from "@/assets/pic4.jpg";
import pic5 from "@/assets/pic5.jpg";
import pic6 from "@/assets/pic6.jpg";
import pic7 from "@/assets/pic7.jpg";
import pic8 from "@/assets/pic8.jpg";
import pic9 from "@/assets/pic9.jpg";
import pic10 from "@/assets/pic10.jpg";
import pic11 from "@/assets/pic11.jpg";
import pic12 from "@/assets/pic12.jpg";
import pic13 from "@/assets/pic13.jpg";
import pic14 from "@/assets/pic14.jpg";
import pic15 from "@/assets/pic15.jpg";
import pic16 from "@/assets/pic16.jpg";
import pic17 from "@/assets/pic17.jpg";
import pic18 from "@/assets/pic18.jpg";



const photos = [
  { id: 1, src: heroImage, alt: "Zaara - Portrait"},
  { id: 2, src: pic1, alt: "Zaara - Film Still"},
  { id: 3, src: pic2, alt: "Zaara - Performance" },
  { id: 4, src: pic3, alt: "Zaara - Behind the Scenes" },
  { id: 5, src: pic4, alt: "Zaara - Award Ceremony"},
  { id: 6, src: pic5, alt: "Zaara - Dance Performance"},
  { id: 7, src: pic6, alt: "Zaara - Film Set"},
  { id: 8, src: pic7, alt: "Zaara - Photoshoot"},
  { id: 9, src: pic8, alt: "Zaara - Movie Premiere" },
  { id: 10, src:pic9, alt: "Zaara - Cultural Event"},
  { id: 11, src: pic10, alt: "Zaara - Interview" },
  { id: 12, src: pic11, alt: "Zaara - Editorial"},
    { id: 13, src: pic12, alt: "Zaara - Film Still"},
  { id: 14, src: pic13, alt: "Zaara - Film Still"},
  { id: 15, src: pic14, alt: "Zaara - Film Still"},
  { id: 16, src: pic15, alt: "Zaara - Film Still"},
  { id: 17, src: pic16, alt: "Zaara - Film Still"},
  { id: 18, src: pic17, alt: "Zaara - Film Still"},
    { id: 19, src: pic18, alt: "Zaara - Film Still"},


];

const Photos = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in-up">
              Gallery
            </p>
            <h1
              className="text-4xl md:text-6xl font-display font-bold mb-6 animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              Photos
            </h1>
            <p
              className="text-muted-foreground font-body max-w-2xl mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              A visual journey through performances, film sets, events, and behind-the-scenes moments.
            </p>
          </div>
        </section>

        {/* Photo Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative overflow-hidden rounded-lg aspect-square hover-lift animate-fade-in-up cursor-pointer"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    
                    <p className="text-sm font-body text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {photo.alt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Modal (Full Image View) */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedPhoto(null)}
        >
          <img
            src={selectedPhoto.src}
            alt={selectedPhoto.alt}
            className="max-w-[90%] max-h-[90%] rounded-lg"
          />

          {/* Close Button */}
          <button
            className="absolute top-5 right-5 text-white text-3xl"
            onClick={() => setSelectedPhoto(null)}
          >
            ✕
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Photos;