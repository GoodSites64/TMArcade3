import type { Game } from './types';

/**
 * TMArcade 3 game registry
 * ────────────────────────
 * This file is the only place you edit to publish a game.
 *
 * 1. Put the game files in:      public/games/<id>/index.html
 *    (supporting files can live beside it, for example js/, assets/, etc.)
 * 2. Put the cover image in:     public/games/<id>/cover.webp   (optional)
 * 3. Add one entry below, using the same shape as this template:
 *
 *    {
 *      id: '<id>',
 *      title: '<Game title>',
 *      description: '<One short sentence about the game.>',
 *      cover: 'games/<id>/cover.webp',
 *      launch: {
 *        src: 'games/<id>/index.html',
 *      },
 *    },
 *
 * 4. To feature a game in the homepage hero, set FEATURED_GAME_ID to its id.
 *
 * All paths are relative to the public folder. The app resolves them for
 * local development, GitHub Pages, and any other static host automatically.
 * Keep the registry empty until real games are ready: the interface shows
 * designed empty states instead of placeholder titles.
 */
export const GAME_REGISTRY: readonly Game[] = [];

/**
 * Id of the game shown in the homepage hero, or null when no game is featured.
 */
export const FEATURED_GAME_ID: string | null = null;
