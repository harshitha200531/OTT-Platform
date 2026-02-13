import { Play, Search, Bell, Menu } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container flex items-center justify-between h-16 px-4 md:px-8">
        <div className="flex items-center gap-2">
          <Play className="w-8 h-8 text-primary fill-primary" />
          <span className="text-2xl font-display tracking-wider text-gradient-gold">
            RANGMANCH
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#" className="text-foreground hover:text-primary transition-colors">Home</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Movies</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Series</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Sports</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Live TV</a>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors hidden md:block">
            <Bell className="w-5 h-5" />
          </button>
          <button className="hidden md:inline-flex bg-gradient-gold text-primary-foreground px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
            Subscribe
          </button>
          <button
            className="md:hidden p-2 text-muted-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 py-4 space-y-3">
          <a href="#" className="block text-foreground text-sm font-medium">Home</a>
          <a href="#" className="block text-muted-foreground text-sm">Movies</a>
          <a href="#" className="block text-muted-foreground text-sm">Series</a>
          <a href="#" className="block text-muted-foreground text-sm">Sports</a>
          <a href="#" className="block text-muted-foreground text-sm">Live TV</a>
          <button className="w-full bg-gradient-gold text-primary-foreground py-2 rounded-lg text-sm font-semibold">
            Subscribe
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
