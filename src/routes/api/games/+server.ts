import { json } from "@sveltejs/kit";
import { SITE_CONFIG } from "#lib/config.ts";
import { getTopGames } from "#lib/server/steam.ts";
import { getXboxGames } from "#lib/server/xbox.ts";
import type { RequestHandler } from "./$types";

// Separate from the page because OpenXBL can take 10 seconds. Streaming it into the page isn't enough:
// a compressing proxy can hold back the end of the HTML, and with it the script that makes the page interactive.
export const GET: RequestHandler = async () => {
  const [gaming, xboxGames] = await Promise.all([getTopGames(SITE_CONFIG.activity.steam), getXboxGames()]);
  const complete = gaming.games.length > 0 && xboxGames.length > 0;
  return json(
    { gaming, xboxGames },
    { headers: { "cache-control": `public, max-age=0, s-maxage=60${complete ? ", stale-while-revalidate=86400" : ""}` } },
  );
};
