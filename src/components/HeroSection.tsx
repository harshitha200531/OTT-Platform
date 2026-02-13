import { Play, Plus } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[85vh] min-h-[500px] overflow-hidden">
      <img
        src={heroBanner}
        alt="Featured Indian cinema"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-hero" />

      <div className="relative h-full container flex flex-col justify-end pb-16 md:pb-24 px-4 md:px-8">
        <div className="max-w-2xl animate-fade-in">
          <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider mb-4">
            Now Streaming
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-foreground leading-none mb-4">
            The Grand <span className="text-gradient-gold">Indian</span> Cinema
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-lg leading-relaxed">
            Experience the best of Bollywood, Tollywood, Kollywood and more. Thousands of movies, series, and live sports — all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 bg-gradient-gold text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-gold">
              <Play className="w-5 h-5 fill-current" />
              Watch Now
            </button>
            <button className="flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-colors border border-border">
              <Plus className="w-5 h-5" />
              My List
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
