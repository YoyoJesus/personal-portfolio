import { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } from "$app/env/private";

export interface Track {
  name: string;
  artist: string;
  art: string;
  link: string;
  nowPlaying: boolean;
}

export interface Artist {
  name: string;
  link: string;
  art: string;
}

export interface Listening {
  recent: Track[];
  topArtists: Artist[];
  profile: string;
  missingKey: boolean;
  failed?: boolean;
}

interface SpotifyImage { url: string; width: number | null; }
interface SpotifyTrack {
  id: string | null;
  name: string;
  artists: { name: string }[];
  album: { images: SpotifyImage[] };
  external_urls: { spotify?: string };
}
interface SpotifyArtist { name: string; images: SpotifyImage[]; external_urls: { spotify?: string }; }

const API = "https://api.spotify.com/v1";
let token: { value: string; expires: number } | null = null;
let profile = "";

// Spotify returns images largest first; take the smallest one that is still at least `min` wide.
function image(images: SpotifyImage[], min: number): string {
  return (images.findLast((i) => (i.width ?? 0) >= min) ?? images[0])?.url ?? "";
}

function toTrack(t: SpotifyTrack, nowPlaying: boolean): Track {
  return {
    name: t.name,
    artist: t.artists.map((a) => a.name).join(", "),
    art: image(t.album.images, 220),
    link: t.external_urls.spotify ?? "",
    nowPlaying,
  };
}

async function accessToken(id: string, secret: string, refresh: string): Promise<string> {
  if (token && token.expires > Date.now()) return token.value;
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Spotify token refresh failed with ${response.status}`);
  const data: { access_token: string; expires_in: number } = await response.json();
  token = { value: data.access_token, expires: Date.now() + (data.expires_in - 60) * 1000 };
  return token.value;
}

export async function getListening(): Promise<Listening> {
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) return { recent: [], topArtists: [], profile, missingKey: true };
  try {
    const auth = { authorization: `Bearer ${await accessToken(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN)}` };
    const get = async <T>(path: string): Promise<T | null> => {
      const response = await fetch(`${API}${path}`, { headers: auth, signal: AbortSignal.timeout(5000) });
      if (response.status === 204) return null;
      if (!response.ok) throw new Error(`Spotify ${path} failed with ${response.status}`);
      return response.json();
    };
    const [me, playing, recent, top] = await Promise.all([
      profile ? null : get<{ external_urls: { spotify?: string } }>("/me").catch(() => null),
      get<{ is_playing: boolean; item: SpotifyTrack | null }>("/me/player/currently-playing").catch(() => null),
      get<{ items: { track: SpotifyTrack }[] }>("/me/player/recently-played?limit=20"),
      get<{ items: SpotifyArtist[] }>("/me/top/artists?time_range=short_term&limit=5").catch(() => null),
    ]);
    const tracks = [
      // Podcasts and local files come back without a usable track id.
      ...(playing?.is_playing && playing.item?.id ? [toTrack(playing.item, true)] : []),
      ...(recent?.items ?? []).map((i) => toTrack(i.track, false)),
    ];
    profile ||= me?.external_urls.spotify ?? "";
    return {
      profile,
      missingKey: false,
      recent: tracks.filter((t, i) => tracks.findIndex((u) => u.link === t.link) === i).slice(0, 5),
      topArtists: (top?.items ?? []).map((a) => ({ name: a.name, link: a.external_urls.spotify ?? "", art: image(a.images, 96) })),
    };
  } catch (err) {
    console.error(err);
    return { recent: [], topArtists: [], profile, missingKey: false, failed: true };
  }
}
