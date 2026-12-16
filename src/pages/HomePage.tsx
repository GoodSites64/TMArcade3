import { useMemo } from 'react';
import { GamesSection } from '../components/GamesSection';
import { HeroSection } from '../components/HeroSection';
import { RecentlyPlayed } from '../components/RecentlyPlayed';
import { FEATURED_GAME_ID, GAME_REGISTRY } from '../games/registry';
import { getFeaturedGame, getPlayableGames } from '../lib/catalog';

export function HomePage() {
  const games = useMemo(() => getPlayableGames(GAME_REGISTRY), []);
  const featuredGame = useMemo(
    () => getFeaturedGame(games, FEATURED_GAME_ID),
    [games],
  );

  return (
    <div className="container home">
      <HeroSection game={featuredGame} />
      <RecentlyPlayed games={games} />
      <GamesSection games={games} />
    </div>
  );
}
