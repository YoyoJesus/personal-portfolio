import { afterEach, expect, test, vi } from "vitest";
import { parseDeck } from "./archidekt";
import { getRecentFilms } from "./letterboxd";
import { getListening } from "./spotify";

vi.mock("$app/env/private", () => ({
  SPOTIFY_CLIENT_ID: "id",
  SPOTIFY_CLIENT_SECRET: "secret",
  SPOTIFY_REFRESH_TOKEN: "refresh",
}));

afterEach(() => vi.unstubAllGlobals());

const film = (title: string, watched: string, guid: string, description: string) => `<item>
  <link>https://letterboxd.com/x/</link><guid isPermaLink="false">${guid}</guid>
  <letterboxd:watchedDate>${watched}</letterboxd:watchedDate><letterboxd:rewatch>No</letterboxd:rewatch>
  <letterboxd:filmTitle>${title}</letterboxd:filmTitle><letterboxd:filmYear>2010</letterboxd:filmYear>
  <letterboxd:memberRating>3.5</letterboxd:memberRating><letterboxd:memberLike>Yes</letterboxd:memberLike>
  <description><![CDATA[<p><img src="https://img/poster.jpg"/></p>${description}]]></description></item>`;

test("Letterboxd: sorts by watch date, decodes entities and separates spoiler notes from reviews", async () => {
  const xml =
    film("Old &amp; Gone", "2026-01-01", "letterboxd-watch-1", "<p>Watched on Thursday</p>") +
    film("It&#039;s New", "2026-02-01", "letterboxd-review-2", "<p><em>This review may contain spoilers.</em></p><p>Good<br/>film</p>");
  vi.stubGlobal("fetch", async () => new Response(xml));
  const films = await getRecentFilms("x");
  expect(films.map((f) => f.title)).toEqual(["It's New", "Old & Gone"]);
  expect(films[0]).toMatchObject({ rating: 3.5, liked: true, rewatch: false, spoilers: true, review: ["Good\nfilm"] });
  expect(films[0].poster).toBe("https://img/poster.jpg");
  expect(films[1]).toMatchObject({ review: null, spoilers: false });
});

test("Letterboxd: a failed feed gives an empty list", async () => {
  vi.stubGlobal("fetch", async () => new Response("", { status: 503 }));
  expect(await getRecentFilms("x")).toEqual([]);
});

const card = (name: string, categories: string[], colorIdentity: string[] = [], label?: string) => ({
  quantity: 1,
  categories,
  label,
  card: { uid: "ab12", oracleCard: { name, colorIdentity } },
});

test("Archidekt: skips maybeboard cards and finds commanders, colors and showcase cards", () => {
  const deck = parseDeck(7, {
    name: "Deck",
    deckFormat: 3,
    categories: [
      { name: "Commander", includedInDeck: true },
      { name: "Maybeboard", includedInDeck: false },
    ],
    cards: [
      card("Boss", ["Commander"], ["Green", "White"]),
      card("Tagged", ["Creature"], ["Red"], "Showcase,#fff"),
      card("Categorized", ["Land", "Showcase"]),
      card("Maybe", ["Maybeboard", "Showcase"]),
      card("Plain", ["Land"], [], ",#000"),
    ],
  });
  expect(deck).toMatchObject({ link: "https://archidekt.com/decks/7", colors: ["W", "G"], format: "Commander" });
  expect(deck.commanders).toEqual([{ name: "Boss", image: "https://cards.scryfall.io/normal/front/a/b/ab12.jpg" }]);
  expect(deck.showcase.map((c) => c.name)).toEqual(["Tagged", "Categorized"]);
});

const track = (id: string) => ({
  id,
  name: id,
  artists: [{ name: "A" }, { name: "B" }],
  album: { images: [640, 300, 64].map((width) => ({ url: `${id}-${width}`, width })) },
  external_urls: { spotify: `https://track/${id}` },
});

test("Spotify: leads with the playing track, drops repeats and survives a top artists failure", async () => {
  vi.stubGlobal("fetch", async (url: string) => {
    if (url.endsWith("/api/token")) return Response.json({ access_token: "t", expires_in: 3600 });
    if (url.endsWith("/me")) return Response.json({ external_urls: { spotify: "https://me" } });
    if (url.endsWith("/currently-playing")) return Response.json({ is_playing: true, item: track("one") });
    if (url.includes("/recently-played")) return Response.json({ items: ["one", "two", "two"].map((id) => ({ track: track(id) })) });
    return new Response("", { status: 500 });
  });
  const listening = await getListening();
  expect(listening.recent.map((t) => [t.name, t.nowPlaying])).toEqual([["one", true], ["two", false]]);
  expect(listening.recent[0]).toMatchObject({ artist: "A, B", art: "one-300" });
  expect(listening).toMatchObject({ profile: "https://me", topArtists: [] });
  expect(listening.failed).toBeUndefined();
});

test("Spotify: reports failure when recent tracks can't load", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", async () => new Response("", { status: 500 }));
  expect((await getListening()).failed).toBe(true);
});
