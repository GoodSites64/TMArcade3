import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { addRecentGame } from '../lib/catalog';
import { readStringArray, writeStringArray } from '../lib/storage';

const FAVORITES_KEY = 'tmarcade3:favorites';
const RECENT_KEY = 'tmarcade3:recent';

export const MAX_RECENT_GAMES = 4;

interface LibraryContextValue {
  favoriteIds: ReadonlySet<string>;
  isFavorite: (gameId: string) => boolean;
  toggleFavorite: (gameId: string) => void;
  recentIds: readonly string[];
  recordPlay: (gameId: string) => void;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [favoriteList, setFavoriteList] = useState<string[]>(() =>
    readStringArray(FAVORITES_KEY),
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    readStringArray(RECENT_KEY).slice(0, MAX_RECENT_GAMES),
  );

  useEffect(() => {
    writeStringArray(FAVORITES_KEY, favoriteList);
  }, [favoriteList]);

  useEffect(() => {
    writeStringArray(RECENT_KEY, recentIds);
  }, [recentIds]);

  const favoriteIds = useMemo(() => new Set(favoriteList), [favoriteList]);

  const isFavorite = useCallback(
    (gameId: string) => favoriteIds.has(gameId),
    [favoriteIds],
  );

  const toggleFavorite = useCallback((gameId: string) => {
    if (!gameId) return;
    setFavoriteList((current) =>
      current.includes(gameId)
        ? current.filter((id) => id !== gameId)
        : [...current, gameId],
    );
  }, []);

  const recordPlay = useCallback((gameId: string) => {
    if (!gameId) return;
    setRecentIds((current) => addRecentGame(current, gameId, MAX_RECENT_GAMES));
  }, []);

  const value = useMemo<LibraryContextValue>(
    () => ({ favoriteIds, isFavorite, toggleFavorite, recentIds, recordPlay }),
    [favoriteIds, isFavorite, toggleFavorite, recentIds, recordPlay],
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): LibraryContextValue {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used inside a LibraryProvider');
  }
  return context;
}
