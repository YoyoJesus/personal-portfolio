import { SITE_CONFIG } from "#lib/config.ts";
import { getFavoriteFilms, getRecentFilms } from "#lib/server/letterboxd.ts";
import { getListening } from "#lib/server/spotify.ts";
import { getTopGames } from "#lib/server/steam.ts";
import { getXboxGames } from "#lib/server/xbox.ts";
import { getContributions } from "#lib/server/github.ts";
import { getCommanderDecks } from "#lib/server/archidekt.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ setHeaders }) => {
  const { letterboxd, letterboxdFavorites, steam, github, commanderDecks } = SITE_CONFIG.activity;
  // OpenXBL can take 10 seconds, so games stream in after the page instead of holding it up.
  const games = Promise.all([getTopGames(steam), getXboxGames()]);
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
  return { films, favoriteFilms, listening, games, contributions, decks };
};
