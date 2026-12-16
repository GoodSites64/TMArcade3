import { useMemo, useState, type ReactNode } from 'react';
import { Gamepad2, Heart, Search } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { GAME_REGISTRY } from '../games/registry';
import type { Game } from '../games/types';
import { useGameLauncher } from '../hooks/useGameLauncher';
import { filterGames, getPlayableGames } from '../lib/catalog';
import { EmptyState } from './EmptyState';
import { FavoritesFilter } from './FavoritesFilter';
import { GameCard } from './GameCard';
import { SearchBar } from './SearchBar';

interface GamesSectionProps {
  headingLevel?: 'h1' | 'h2';
  subtitle?: string;
  games?: readonly Game[];
}

export function GamesSection({
  headingLevel = 'h2',
  subtitle,
  games: providedGames,
}: GamesSectionProps) {
  const games = useMemo(
    () => getPlayableGames(providedGames ?? GAME_REGISTRY),
    [providedGames],
  );
  const { favoriteIds, toggleFavorite } = useLibrary();
  const launchGame = useGameLauncher();

  const [query, setQuery] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const visibleGames = useMemo(
    () => filterGames(games, { query, favoritesOnly, favoriteIds }),
    [games, query, favoritesOnly, favoriteIds],
  );

  const favoriteCount = useMemo(
    () => games.reduce((count, game) => count + (favoriteIds.has(game.id) ? 1 : 0), 0),
    [games, favoriteIds],
  );

  const trimmedQuery = query.trim();
  const Heading = headingLevel;
  const sectionClassName =
    headingLevel === 'h1' ? 'library-section library-section--page' : 'library-section';

  const clearFilters = () => {
    setQuery('');
    setFavoritesOnly(false);
  };

  let emptyState: ReactNode = null;

  if (visibleGames.length === 0) {
    if (favoritesOnly) {
      emptyState = (
        <EmptyState
          icon={Heart}
          title={trimmedQuery ? 'No favorites match your search' : 'No favorites yet'}
          description={
            trimmedQuery
              ? `None of your favorites match “${trimmedQuery}”. Try another title or clear the search.`
              : 'Tap the heart on a game to save it here for quick access.'
          }
          action={
            <button type="button" className="btn btn--ghost" onClick={clearFilters}>
              {trimmedQuery ? 'Clear search and filter' : 'Browse all games'}
            </button>
          }
        />
      );
    } else if (trimmedQuery) {
      emptyState = (
        <EmptyState
          icon={Search}
          title="No games found"
          description={`No game titles match “${trimmedQuery}”. Try a different search.`}
          action={
            <button type="button" className="btn btn--ghost" onClick={() => setQuery('')}>
              Clear search
            </button>
          }
        />
      );
    } else {
      emptyState = (
        <EmptyState
          icon={Gamepad2}
          title="Games are coming soon"
          description="The library is ready. New games will appear here as soon as they are added."
        />
      );
    }
  }

  return (
    <section className={sectionClassName} aria-labelledby="games-heading">
      <div className="library-section__header">
        <div className="library-section__intro">
          <Heading id="games-heading" className="library-section__title">
            <span>Games</span>
            <span className="library-section__count" aria-hidden="true">
              {visibleGames.length}
            </span>
          </Heading>
          {subtitle ? <p className="library-section__subtitle">{subtitle}</p> : null}
        </div>

        <div className="library-section__tools">
          <SearchBar value={query} onChange={setQuery} />
          <FavoritesFilter
            active={favoritesOnly}
            count={favoriteCount}
            onToggle={() => setFavoritesOnly((value) => !value)}
          />
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visibleGames.length === 0
          ? 'No games shown'
          : `${visibleGames.length} ${visibleGames.length === 1 ? 'game' : 'games'} shown`}
      </p>

      {emptyState ? (
        <div className="library-section__empty">{emptyState}</div>
      ) : (
        <div className="game-grid">
          {visibleGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isFavorite={favoriteIds.has(game.id)}
              onToggleFavorite={toggleFavorite}
              onPlay={launchGame}
            />
          ))}
        </div>
      )}
    </section>
  );
}
