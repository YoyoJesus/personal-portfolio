import { SITE_CONFIG } from "#lib/config.ts";
import { getFavoriteFilms, getRecentFilms } from "#lib/server/letterboxd.ts";
import { getListening } from "#lib/server/spotify.ts";
import { getContributions } from "#lib/server/github.ts";
import { getCommanderDecks } from "#lib/server/archidekt.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ setHeaders }) => {
  const { letterboxd, letterboxdFavorites, github, commanderDecks } = SITE_CONFIG.activity;
  const [films, favoriteFilms, listening, contributions, decks] = await Promise.all([
    getRecentFilms(letterboxd, 5),
    getFavoriteFilms(letterboxdFavorites),
    getListening(),
    getContributions(github),
    getCommanderDecks(commanderDecks),
  ]);
  const complete =
    films.length > 0 &&
    favoriteFilms.length === letterboxdFavorites.length &&
    contributions.weeks.length > 0 &&
    decks.length === commanderDecks.length;
  // Vercel's CDN serves a cached copy for a minute, then refreshes in the background.
  // Complete pages may be served stale for a day so visitors rarely wait; the client polls for fresh films and music.
  // Skip the CDN cache when Spotify failed so an empty section isn't served for minutes.
  setHeaders({
    "cache-control": listening.failed
      ? "no-store"
      : `public, max-age=0, s-maxage=60, stale-while-revalidate=${complete ? 86400 : 300}`,
  });
  return { films, favoriteFilms, listening, contributions, decks };
};
