export interface Track {
  name: string;
  artist: string;
  art: string;
  link: string;
  nowPlaying: boolean;
}

export interface Artist {
  name: string;
  plays: number;
  link: string;
  art: string;
}

export interface Listening {
  recent: Track[];
  topArtists: Artist[];
  failed?: boolean;
}

interface LbListen {
  track_metadata: {
    track_name: string;
    artist_name: string;
    additional_info?: { recording_mbid?: string; release_mbid?: string };
    mbid_mapping?: { recording_mbid?: string; caa_release_mbid?: string };
  };
}
interface LbListens { payload: { listens: LbListen[] } }
interface LbArtists { payload: { artists: { artist_name: string; artist_mbid?: string; listen_count: number }[] } }

const API = "https://api.listenbrainz.org/1";

async function get<T>(path: string): Promise<T | null> {
  const response = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(5000) });
  if (response.status === 204) return null;
  if (!response.ok) throw new Error(`ListenBrainz ${path} failed with ${response.status}`);
  return response.json();
}

function toTrack(listen: LbListen, user: string, nowPlaying: boolean): Track {
  const meta = listen.track_metadata;
  const recording = meta.mbid_mapping?.recording_mbid ?? meta.additional_info?.recording_mbid;
  const release = meta.mbid_mapping?.caa_release_mbid ?? meta.additional_info?.release_mbid;
  return {
    name: meta.track_name,
    artist: meta.artist_name,
    art: release ? `https://coverartarchive.org/release/${release}/front-250` : "",
    link: recording ? `https://musicbrainz.org/recording/${recording}` : `https://listenbrainz.org/user/${user}/`,
    nowPlaying,
  };
}

export async function getListening(user: string): Promise<Listening> {
  const name = encodeURIComponent(user);
  try {
    const [playing, listens, stats] = await Promise.all([
      get<LbListens>(`/user/${name}/playing-now`),
      get<LbListens>(`/user/${name}/listens?count=20`),
      // Stats are computed periodically, so a 204 just means none are ready yet.
      get<LbArtists>(`/stats/user/${name}/artists?range=this_month&count=5`).catch(() => null),
    ]);
    const tracks = [
      ...(playing?.payload.listens ?? []).map((l) => toTrack(l, user, true)),
      ...(listens?.payload.listens ?? []).map((l) => toTrack(l, user, false)),
    ];
    const key = (t: Track) => `${t.name}\u0000${t.artist}`.toLowerCase();
    return {
      recent: tracks.filter((t, i) => tracks.findIndex((u) => key(u) === key(t)) === i).slice(0, 5),
      topArtists: (stats?.payload.artists ?? []).map((a) => ({
        name: a.artist_name,
        plays: a.listen_count,
        link: a.artist_mbid ? `https://listenbrainz.org/artist/${a.artist_mbid}/` : `https://listenbrainz.org/user/${user}/`,
        art: "",
      })),
    };
  } catch (err) {
    console.error(err);
    return { recent: [], topArtists: [], failed: true };
  }
}
