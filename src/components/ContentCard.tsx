import { Play } from "lucide-react";

interface ContentCardProps {
  image: string;
  title: string;
  genre: string;
  year: string;
}

const ContentCard = ({ image, title, genre, year }: ContentCardProps) => {
  return (
    <div className="group relative flex-shrink-0 w-[160px] md:w-[200px] cursor-pointer">
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-card">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-card opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-gold">
            <Play className="w-5 h-5 text-primary-foreground fill-current" />
          </div>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="text-foreground text-sm font-semibold truncate">{title}</h3>
        <p className="text-muted-foreground text-xs mt-0.5">{genre} · {year}</p>
      </div>
    </div>
  );
};

export default ContentCard;
