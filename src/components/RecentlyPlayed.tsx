import { useMemo } from 'react';
import { Play } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import type { Game } from '../games/types';
import { useGameLauncher } from '../hooks/useGameLauncher';
import { getRecentGames } from '../lib/catalog';
import { GameCover } from './GameCover';

interface RecentlyPlayedProps {
  games: readonly Game[];
}

/**
 * Hidden when there is no history. When history exists, entries are shown
 * newest first with duplicates removed (handled by the library store).
 */
export function RecentlyPlayed({ games }: RecentlyPlayedProps) {
  const { recentIds } = useLibrary();
  const launchGame = useGameLauncher();
  const recentGames = useMemo(
    () => getRecentGames(games, recentIds),
    [games, recentIds],
  );

  if (recentGames.length === 0) return null;

  return (
    <section className="recent-section" aria-labelledby="recent-heading">
      <div className="section-heading">
        <h2 id="recent-heading" className="section-title">
          Recently played
        </h2>
      </div>

      <div className="recent-grid">
        {recentGames.map((game) => (
          <article key={game.id} className="recent-card">
            <div className="recent-card__media">
              <GameCover game={game} />
            </div>
            <div className="recent-card__body">
              <h3 className="recent-card__title">{game.title}</h3>
              <button
                type="button"
                className="recent-card__play"
                onClick={() => launchGame(game)}
                aria-label={`Play ${game.title} again`}
              >
                <Play size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                <span>Play again</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
