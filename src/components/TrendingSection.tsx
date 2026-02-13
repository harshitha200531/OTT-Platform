import ContentCard from "./ContentCard";
import thumbAction from "@/assets/thumb-action.jpg";
import thumbRomance from "@/assets/thumb-romance.jpg";
import thumbComedy from "@/assets/thumb-comedy.jpg";
import thumbThriller from "@/assets/thumb-thriller.jpg";
import thumbDrama from "@/assets/thumb-drama.jpg";
import thumbHorror from "@/assets/thumb-horror.jpg";
import thumbSports from "@/assets/thumb-sports.jpg";

const trendingItems = [
  { image: thumbAction, title: "Warrior's Path", genre: "Action", year: "2026" },
  { image: thumbRomance, title: "Ishq Ka Safar", genre: "Romance", year: "2025" },
  { image: thumbComedy, title: "Haseen Dillruba 3", genre: "Comedy", year: "2026" },
  { image: thumbThriller, title: "Dark Shadows", genre: "Thriller", year: "2025" },
  { image: thumbDrama, title: "Dharti Ka Rang", genre: "Drama", year: "2026" },
  { image: thumbHorror, title: "The Haunting", genre: "Horror", year: "2025" },
  { image: thumbSports, title: "Boundary Line", genre: "Sports", year: "2026" },
];

interface ContentRowProps {
  title: string;
  items: typeof trendingItems;
}

const ContentRow = ({ title, items }: ContentRowProps) => (
  <div className="mb-10">
    <h2 className="text-3xl md:text-4xl font-display text-foreground mb-5 px-4 md:px-8">
      {title}
    </h2>
    <div className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-4 scrollbar-hide">
      {items.map((item, i) => (
        <ContentCard key={i} {...item} />
      ))}
    </div>
  </div>
);

const TrendingSection = () => {
  return (
    <section className="py-12">
      <ContentRow title="Trending Now 🔥" items={trendingItems} />
      <ContentRow title="New Releases" items={[...trendingItems].reverse()} />
      <ContentRow title="Top Picks For You" items={trendingItems.slice(2).concat(trendingItems.slice(0, 2))} />
    </section>
  );
};

export default TrendingSection;
