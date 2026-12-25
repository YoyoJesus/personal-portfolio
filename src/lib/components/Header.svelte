<script lang="ts">
  import { page } from "$app/state";
  import Menu from "#lib/icons/Menu.svelte";
  import type { HeaderProps } from "#lib/types.ts";
  import { HACKER_LOGO, hacker } from "#lib/hacker.svelte.ts";

  let { siteLogo, navLinks }: HeaderProps = $props();

  let menuOpen = $state(false);
  let active = $state("");
  const home = $derived(page.url.pathname === "/");

  const toggleMenu = () => (menuOpen = !menuOpen);

  // Update navigation based on scroll position with Intersection Observer
  $effect(() => {
    active = "";
    if (!home) return;
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active = `#${entry.target.id}`;
        }
      },
      // A section is active while it crosses the middle of the screen, however tall it is.
      { rootMargin: "-50% 0px" },
    );
    const observe = () => sections.forEach((section) => observer.observe(section));
    const onVisibility = () => (document.visibilityState === "hidden" ? observer.disconnect() : observe());

    observe();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  });
</script>

<header class="fixed inset-x-0 top-0 z-50 mx-auto flex w-full justify-between border-b border-edge/60 bg-black/95 px-5 py-4 sm:px-8">
  <a href="/" aria-label="Home link">
    <img
      class={["rounded-full", hacker.on && "hacker-logo ring-2 ring-primary/70"]}
      src={hacker.on ? HACKER_LOGO : siteLogo}
      width="45"
      height="45"
      alt="website logo"
      decoding="async"
    />
  </a>

  <button
    type="button"
    id="menu-button"
    class="px-1.5 text-neutral lg:hidden"
    aria-label="Menu"
    aria-expanded={menuOpen}
    aria-controls="main-menu"
    onclick={toggleMenu}
  >
    <Menu />
  </button>

  <nav
    class={[
      "absolute top-20 right-5 rounded-xl border border-neutral/40 bg-black px-4 py-5 text-neutral lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0",
      !menuOpen && "hidden",
    ]}
    id="main-menu"
  >
    <ul class="gap-2 lg:flex">
      {#each navLinks as link}
        <li class="relative">
          <a
            class={[
              "nav-item relative block p-2 text-sm font-medium transition-all duration-500 after:absolute after:bottom-0 after:left-2/4 after:h-2 after:w-1 after:-translate-x-2/4 after:text-primary after:opacity-0 after:content-['•'] hover:text-white",
              active === link.href && "text-white md:after:opacity-100",
            ]}
            href={home ? link.href : `/${link.href}`}
            onclick={() => (menuOpen = false)}
          >
            {link.text}
          </a>
        </li>
      {/each}
    </ul>
  </nav>
</header>

<style>
  .hacker-logo { filter: hue-rotate(90deg); }
  header {
    animation-timeline: scroll();
    animation-range: 0 650px;
  }
</style>
