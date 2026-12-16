import { Heart, Play } from 'lucide-react';
import type { Game } from '../games/types';
import { GameCover } from './GameCover';

interface GameCardProps {
  game: Game;
  isFavorite: boolean;
  onToggleFavorite: (gameId: string) => void;
  onPlay: (game: Game) => void;
}

export function GameCard({ game, isFavorite, onToggleFavorite, onPlay }: GameCardProps) {
  const favoriteLabel = isFavorite
    ? `Remove ${game.title} from favorites`
    : `Add ${game.title} to favorites`;

  return (
    <article className="game-card">
      <div className="game-card__media">
        <GameCover game={game} />
        <button
          type="button"
          className={`favorite-button${isFavorite ? ' is-active' : ''}`}
          aria-label={favoriteLabel}
          aria-pressed={isFavorite}
          title={favoriteLabel}
          onClick={() => onToggleFavorite(game.id)}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <div className="game-card__body">
        <div className="game-card__copy">
          <h3 className="game-card__title">{game.title}</h3>
          <p className="game-card__description">{game.description}</p>
        </div>

        <button
          type="button"
          className="game-card__play"
          onClick={() => onPlay(game)}
          aria-label={`Play ${game.title}`}
        >
          <Play size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          <span>Play</span>
        </button>
      </div>
    </article>
  );
}
