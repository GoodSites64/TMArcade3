import { GamesSection } from '../components/GamesSection';

export function GamesPage() {
  return (
    <div className="container page page--games">
      <GamesSection
        headingLevel="h1"
        subtitle="Search the collection, save favorites, and play right in your browser."
      />
    </div>
  );
}
