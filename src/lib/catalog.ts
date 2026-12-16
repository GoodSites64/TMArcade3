import type { Game } from '../games/types';

const ABSOLUTE_URL = /^(?:[a-z][a-z\d+.-]*:)?\/\//i;

/**
 * Turn a registry path into a URL that works in dev, on GitHub Pages project
 * sites, and on custom domains. Absolute URLs and data/blob URLs pass through.
 */
export function resolveAssetUrl(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) return '';
  if (ABSOLUTE_URL.test(trimmed) || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
    return trimmed;
  }

  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  return `${base}${trimmed.replace(/^\.?\//, '')}`;
}

function normalizeTitle(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Keep only entries that have enough data to display and launch, and ignore
 * duplicate ids so storage and routes stay predictable.
 */
export function getPlayableGames(games: readonly Game[]): Game[] {
  const seenIds = new Set<string>();

  return games.filter((game) => {
    const id = game.id?.trim();
    if (!id || seenIds.has(id)) return false;
    if (!game.title?.trim() || !game.launch?.src?.trim()) return false;
    seenIds.add(id);
    return true;
  });
}

export function getGameById(games: readonly Game[], gameId: string): Game | null {
  return games.find((game) => game.id === gameId) ?? null;
}

export function getFeaturedGame(games: readonly Game[], featuredGameId: string | null): Game | null {
  if (!featuredGameId) return null;
  return getGameById(games, featuredGameId);
}

export interface GameFilters {
  query: string;
  favoritesOnly: boolean;
  favoriteIds: ReadonlySet<string>;
}

/** Filter by title (case- and accent-insensitive) and by the favorites flag. */
export function filterGames(games: readonly Game[], filters: GameFilters): Game[] {
  const normalizedQuery = normalizeTitle(filters.query);

  return games.filter((game) => {
    if (filters.favoritesOnly && !filters.favoriteIds.has(game.id)) return false;
    if (!normalizedQuery) return true;
    return normalizeTitle(game.title).includes(normalizedQuery);
  });
}

/** Resolve recent ids to games, keeping the newest-first order, without duplicates. */
export function getRecentGames(games: readonly Game[], recentIds: readonly string[]): Game[] {
  const gamesById = new Map(games.map((game) => [game.id, game]));
  const seenIds = new Set<string>();
  const recentGames: Game[] = [];

  for (const id of recentIds) {
    if (seenIds.has(id)) continue;
    const game = gamesById.get(id);
    if (!game) continue;
    seenIds.add(id);
    recentGames.push(game);
  }

  return recentGames;
}

/** Move a game to the front of the history, remove duplicates, and cap the list. */
export function addRecentGame(
  recentIds: readonly string[],
  gameId: string,
  limit: number,
): string[] {
  if (!gameId) return [...recentIds].slice(0, limit);
  return [gameId, ...recentIds.filter((id) => id !== gameId)].slice(0, limit);
}
