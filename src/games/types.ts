export interface GameLaunch {
  /**
   * Entry point for the game, relative to the public folder or site root.
   * Single HTML files and full game package folders both work:
   *   'games/my-game/index.html'
   * An absolute https:// URL is also accepted.
   */
  src: string;
}

export interface Game {
  /** Unique, URL-safe identifier. Used in the player route and local storage. */
  id: string;
  /** Shown on cards, the player loading screen, and the browser tab. */
  title: string;
  /** One short sentence for game cards and the featured hero. */
  description: string;
  /** Cover image path, for example 'games/my-game/cover.webp'. Optional. */
  cover?: string;
  /** Tells the player where to load the game from. */
  launch: GameLaunch;
}
