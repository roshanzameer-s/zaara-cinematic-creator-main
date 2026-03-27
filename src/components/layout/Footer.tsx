import { Instagram, Youtube, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-display font-bold text-gradient-gold mb-4">ZAARA</h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Award-winning short film creator, actress, and digital influencer from India. 
              Crafting stories that resonate.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-body uppercase tracking-widest text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col space-y-2">
              <Link to="/films" className="text-muted-foreground hover:text-gold transition-colors text-sm">
                Short Films
              </Link>
              <Link to="/awards" className="text-muted-foreground hover:text-gold transition-colors text-sm">
                Awards & Recognition
              </Link>
              <Link to="/contact" className="text-muted-foreground hover:text-gold transition-colors text-sm">
                Get in Touch
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-body uppercase tracking-widest text-foreground mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/zaara_officialpage/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="mailto:faseehazaara@gmail.com"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm font-body">
            © {new Date().getFullYear()} Zaara. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
