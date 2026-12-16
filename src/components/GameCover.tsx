import { useEffect, useState } from 'react';
import type { Game } from '../games/types';
import { resolveAssetUrl } from '../lib/catalog';

interface GameCoverProps {
  game: Game;
  className?: string;
  eager?: boolean;
}

/**
 * Shows a game cover when one is available and falls back to a quiet,
 * branded initial tile when the image is missing or fails to load.
 */
export function GameCover({ game, className = '', eager = false }: GameCoverProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [game.id, game.cover]);

  const coverUrl = game.cover && !failed ? resolveAssetUrl(game.cover) : '';

  if (coverUrl) {
    return (
      <img
        className={`game-cover ${className}`.trim()}
        src={coverUrl}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
      />
    );
  }

  const initial = game.title.trim().charAt(0).toUpperCase() || '?';

  return (
    <div className={`game-cover game-cover--fallback ${className}`.trim()} aria-hidden="true">
      <span className="game-cover__initial">{initial}</span>
    </div>
  );
}
