import { Film, Tv, Trophy, Music, Sparkles, Skull, Heart, Swords } from "lucide-react";

const categories = [
  { icon: Film, label: "Bollywood", color: "from-primary to-orange-600" },
  { icon: Tv, label: "Web Series", color: "from-blue-600 to-cyan-500" },
  { icon: Trophy, label: "Sports", color: "from-green-600 to-emerald-400" },
  { icon: Music, label: "Music", color: "from-pink-600 to-rose-400" },
  { icon: Sparkles, label: "Kids", color: "from-yellow-500 to-amber-400" },
  { icon: Skull, label: "Horror", color: "from-slate-700 to-slate-500" },
  { icon: Heart, label: "Romance", color: "from-red-600 to-pink-400" },
  { icon: Swords, label: "Action", color: "from-orange-700 to-red-500" },
];

const CategoriesSection = () => {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-8 text-center">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.label}
              className="group flex flex-col items-center gap-3 p-5 rounded-xl bg-secondary/50 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                <cat.icon className="w-5 h-5 text-foreground" />
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
