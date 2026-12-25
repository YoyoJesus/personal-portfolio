<script lang="ts">
  import { onMount } from "svelte";
  import type { Game, Gaming } from "#lib/server/steam.ts";
  import { SITE_CONFIG, SITE_CONTENT } from "#lib/config.ts";
  import Hero from "#lib/components/Hero.svelte";
  import Education from "#lib/components/Education.svelte";
  import Certifications from "#lib/components/Certifications.svelte";
  import Experience from "#lib/components/Experience.svelte";
  import Projects from "#lib/components/Projects.svelte";
  import Workspace from "#lib/components/Workspace.svelte";
  import OffTheClock from "#lib/components/OffTheClock.svelte";
  import HeroActivity from "#lib/components/HeroActivity.svelte";
  import About from "#lib/components/About.svelte";

  let { data } = $props();

  let games = $state<{ gaming: Gaming; xboxGames: Game[] } | null>(null);
  onMount(async () => {
    const res = await fetch("/api/games").catch(() => null);
    games = res?.ok ? await res.json() : { gaming: { games: [], missingKey: false }, xboxGames: [] };
  });

  const { letterboxd, steam, xbox, archidekt } = SITE_CONFIG.activity;

  // svelte-ignore state_referenced_locally
  let films = $state(data.films);
  // svelte-ignore state_referenced_locally
  let listening = $state(data.listening);

  // Poll Letterboxd and Spotify while the tab is visible so "now playing" stays current.
  $effect(() => {
    const refresh = async () => {
      if (document.hidden) return;
      const res = await fetch("/api/activity").catch(() => null);
      if (!res?.ok) return;
      const fresh = await res.json();
      // Keep what we have rather than blanking a section on a failed poll.
      if (fresh.films.length) films = fresh.films;
      if (!fresh.listening.failed) listening = fresh.listening;
    };
    refresh();
    const timer = setInterval(refresh, 30_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  });
</script>

<Hero {...SITE_CONTENT.hero} hackerHero={SITE_CONTENT.hackerHero} />
<div class="content-column">
  <HeroActivity contributions={data.contributions} githubUser={SITE_CONFIG.activity.github} />
  <Experience text="Work Experience" href="experience" experience={SITE_CONTENT.experience} />
  <Education entries={SITE_CONTENT.education} />
  <Certifications certifications={SITE_CONTENT.certifications} />
  <Experience
    text="Leadership / Volunteering"
    hackerText="$ cat leadership.log"
    href="leadership"
    experience={SITE_CONTENT.leadership}
  />
  <Projects projects={SITE_CONTENT.projects} hackerOrder={SITE_CONTENT.hackerProjectOrder} />
  <Workspace
    workspace={SITE_CONTENT.workspace}
    hackerWorkspace={SITE_CONTENT.hackerWorkspace}
    mobile={SITE_CONTENT.mobile}
  />
  <OffTheClock
    {films}
    favoriteFilms={data.favoriteFilms}
    {listening}
    letterboxdUser={letterboxd}
    {games}
    steamId={steam}
    xboxGamertag={xbox}
    favoriteGames={SITE_CONTENT.favoriteGames}
    decks={data.decks}
    archidektUser={archidekt}
  />
  <About
    {...SITE_CONTENT.about}
    hackerDescription={SITE_CONTENT.hackerAbout.description}
    name={SITE_CONTENT.hero.name}
  />
</div>
