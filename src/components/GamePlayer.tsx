import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Gamepad2, LoaderCircle, X } from 'lucide-react';
import { GAME_REGISTRY } from '../games/registry';
import { exitFullscreen } from '../hooks/useGameLauncher';
import { getGameById, getPlayableGames, resolveAssetUrl } from '../lib/catalog';

const CLASSROOM_URL = 'https://classroom.google.com/';

/**
 * Dedicated gameplay view. It replaces the whole site interface: no navbar,
 * library, or page chrome is rendered here. Fullscreen is requested by the
 * launch action before navigation, so the overlay controls stay visible while
 * the browser is in fullscreen. The iframe itself is not granted fullscreen,
 * which prevents a game from covering the Exit and Emergency controls.
 */
export function GamePlayer() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const games = useMemo(() => getPlayableGames(GAME_REGISTRY), []);
  const game = gameId ? getGameById(games, gameId) : null;

  const [loadedGameId, setLoadedGameId] = useState<string | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const exitDialogRef = useRef<HTMLDialogElement>(null);

  const isLoaded = game !== null && loadedGameId === game.id;

  // Lock the page behind the player and leave fullscreen on unmount.
  useEffect(() => {
    document.body.classList.add('is-playing');
    return () => {
      document.body.classList.remove('is-playing');
      exitFullscreen();
    };
  }, []);

  useEffect(() => {
    setConfirmExit(false);
  }, [gameId]);

  useEffect(() => {
    const dialog = exitDialogRef.current;
    if (!dialog) return;

    if (confirmExit && !dialog.open) {
      dialog.showModal();
    } else if (!confirmExit && dialog.open) {
      // close() also returns focus to the Exit button that opened the dialog.
      dialog.close();
    }
  }, [confirmExit]);

  useEffect(() => {
    if (!game) return;

    const previousTitle = document.title;
    document.title = `${game.title} · TMArcade 3`;

    return () => {
      document.title = previousTitle;
    };
  }, [game]);

  const goToLibrary = useCallback(() => {
    setConfirmExit(false);
    exitFullscreen();
    navigate('/games');
    window.scrollTo(0, 0);
  }, [navigate]);

  if (!game) {
    return (
      <main className="game-player game-player--unavailable">
        <div className="player-message">
          <span className="player-message__badge" aria-hidden="true">
            <Gamepad2 size={22} />
          </span>
          <h1 className="player-message__title">Game unavailable</h1>
          <p className="player-message__text">
            This game is not in the library yet. It may have been removed, or its files
            have not been added.
          </p>
          <button type="button" className="btn btn--primary" onClick={goToLibrary}>
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Back to games</span>
          </button>
        </div>
      </main>
    );
  }

  const iframeSrc = resolveAssetUrl(game.launch.src);

  return (
    <main className="game-player" aria-label={`${game.title} game player`}>
      <iframe
        key={game.id}
        className="game-player__frame"
        src={iframeSrc}
        title={`${game.title} game`}
        allow="autoplay; gamepad"
        onLoad={() => setLoadedGameId(game.id)}
      />

      {!isLoaded ? (
        <div className="player-loading" role="status" aria-live="polite">
          <div className="player-loading__inner">
            <LoaderCircle className="player-loading__spinner" size={28} aria-hidden="true" />
            <p className="player-loading__label">Loading {game.title}</p>
            <p className="player-loading__hint">Preparing your game…</p>
          </div>
        </div>
      ) : null}

      <div className="player-controls">
        <a className="player-control player-control--emergency" href={CLASSROOM_URL}>
          Emergency
        </a>
        <button
          type="button"
          className="player-control player-control--exit"
          onClick={() => setConfirmExit(true)}
          aria-label="Exit game"
          aria-haspopup="dialog"
          title="Exit game"
        >
          <X size={17} aria-hidden="true" />
          <span>Exit</span>
        </button>
      </div>

      <dialog
        ref={exitDialogRef}
        className="exit-dialog"
        aria-labelledby="exit-dialog-title"
        aria-describedby="exit-dialog-text"
        onCancel={(event) => {
          event.preventDefault();
          setConfirmExit(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setConfirmExit(false);
        }}
      >
        <div className="exit-dialog__panel">
          <h2 id="exit-dialog-title" className="exit-dialog__title">
            Exit this game?
          </h2>
          <p id="exit-dialog-text" className="exit-dialog__text">
            Your progress in this session may not be saved.
          </p>
          <div className="exit-dialog__actions">
            <button
              type="button"
              className="btn btn--subtle"
              onClick={() => setConfirmExit(false)}
              autoFocus
            >
              Keep playing
            </button>
            <button
              type="button"
              className="btn btn--primary exit-dialog__confirm"
              onClick={goToLibrary}
            >
              Exit to library
            </button>
          </div>
        </div>
      </dialog>
    </main>
  );
}
