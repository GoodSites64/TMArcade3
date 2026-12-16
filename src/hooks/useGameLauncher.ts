import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import type { Game } from '../games/types';

/**
 * Ask the browser for a true fullscreen viewport. This runs inside the Play
 * click, while the browser's user gesture is still active. Some browsers or
 * embedded webviews do not allow it; the player still fills the viewport.
 */
function requestPlayerFullscreen(): void {
  if (typeof document === 'undefined' || document.fullscreenElement) return;

  const root = document.documentElement;
  if (typeof root.requestFullscreen !== 'function') return;

  try {
    const result = root.requestFullscreen({ navigationUI: 'hide' });
    if (result && typeof result.catch === 'function') {
      result.catch(() => {
        // Fullscreen was blocked; the fixed player view is still usable.
      });
    }
  } catch {
    // Older browsers without options support or without the API.
  }
}

/** Leave browser fullscreen mode if the player or an exit button asks for it. */
export function exitFullscreen(): void {
  if (typeof document === 'undefined' || !document.fullscreenElement) return;

  try {
    const result = document.exitFullscreen();
    if (result && typeof result.catch === 'function') {
      result.catch(() => {
        // Nothing else to do if the browser refuses to leave fullscreen.
      });
    }
  } catch {
    // Nothing else to do if the browser refuses to leave fullscreen.
  }
}

/**
 * Shared launch action for the hero, game cards, and recently played list:
 * request fullscreen, record history, then open the dedicated player route.
 */
export function useGameLauncher(): (game: Game) => void {
  const navigate = useNavigate();
  const { recordPlay } = useLibrary();

  return useCallback(
    (game: Game) => {
      if (!game.launch?.src?.trim()) return;

      requestPlayerFullscreen();
      recordPlay(game.id);
      navigate(`/play/${encodeURIComponent(game.id)}`);
    },
    [navigate, recordPlay],
  );
}
