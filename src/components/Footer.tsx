import { Play } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50 py-12 px-4 md:px-8">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Play className="w-6 h-6 text-primary fill-primary" />
              <span className="text-lg font-display tracking-wider text-gradient-gold">RANGMANCH</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              India's premier streaming platform for movies, series, and live sports.
            </p>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">Browse</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Movies</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Series</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sports</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Live TV</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © 2026 Rangmanch. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
