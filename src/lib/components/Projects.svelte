<script lang="ts">
  import LinkIcon from "#lib/icons/LinkIcon.svelte";
  import { onMount, tick } from "svelte";
  import Section from "./Section.svelte";
  import ToolIcon from "./ToolIcon.svelte";
  import type { LanguageProps, ProjectProps } from "#lib/types.ts";
  import { hacker } from "#lib/hacker.svelte.ts";

  let { projects: allProjects, hackerOrder }: { projects: ProjectProps[]; hackerOrder: string[] } = $props();

  // Hacker mode pins security projects to the front and swaps in their hacker copy.
  const projects = $derived.by(() => {
    if (!hacker.on) return allProjects;
    const rank = (p: ProjectProps) => {
      const i = hackerOrder.indexOf(p.name);
      return i === -1 ? hackerOrder.length : i;
    };
    return allProjects.map((p) => ({ ...p, ...p.hacker })).sort((a, b) => rank(a) - rank(b));
  });
  let carousel: HTMLDivElement | undefined = $state();
  let activeIndex = $state(0);
  let carouselHeight = $state(0);
  // The endless scroll needs a copy of the list on each side; larger screens never show the carousel, so they skip them.
  let looped = $state(false);
  const firstCard = $derived(looped ? projects.length : 0);
  let scrollTimer: ReturnType<typeof setTimeout> | undefined;
  const gap = 16;

  function cardStep() {
    const card = carousel?.querySelector<HTMLElement>(".project-card");
    return card ? card.getBoundingClientRect().width + gap : 0;
  }

  function updateCarouselHeight() {
    const card = carousel?.querySelectorAll<HTMLElement>(".project-card")[firstCard + activeIndex];
    carouselHeight = card?.offsetHeight ?? 0;
  }

  function centerCarousel() {
    if (!carousel || !projects.length || !carousel.clientWidth) return;
    const step = cardStep();
    if (step) carousel.scrollLeft = (firstCard + activeIndex) * step;
    updateCarouselHeight();
  }

  function handleCarouselScroll() {
    if (!carousel || !projects.length) return;
    const step = cardStep();
    if (!step) return;

    const cardIndex = Math.round(carousel.scrollLeft / step);
    activeIndex = ((cardIndex % projects.length) + projects.length) % projects.length;
    updateCarouselHeight();

    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      if (!carousel) return;
      const settledIndex = Math.round(carousel.scrollLeft / step);
      if (settledIndex < projects.length || settledIndex >= projects.length * 2) {
        carousel.scrollLeft = (projects.length + activeIndex) * step;
      }
    }, 150);
  }

  function moveCarousel(direction: number) {
    const step = cardStep();
    if (!carousel || !step) return;
    if (scrollTimer) clearTimeout(scrollTimer);
    const cardIndex = Math.round(carousel.scrollLeft / step);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    carousel.scrollTo({
      left: (cardIndex + direction) * step,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function handleCarouselKeydown(event: KeyboardEvent) {
    if (event.target !== carousel) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    moveCarousel(event.key === "ArrowLeft" ? -1 : 1);
  }

  const pad = (value: number) => String(value).padStart(2, "0");

  onMount(() => {
    if (!carousel) return;
    // Card sizes change with the screen, the fonts and hacker mode.
    const observer = new ResizeObserver(async () => {
      if (!looped && carousel?.clientWidth) {
        looped = true;
        await tick();
        carousel.querySelectorAll(".project-card").forEach((card) => observer.observe(card));
      }
      centerCarousel();
    });
    observer.observe(carousel);
    return () => {
      observer.disconnect();
      if (scrollTimer) clearTimeout(scrollTimer);
    };
  });

  const uniqueLanguages = (languages: LanguageProps[]) =>
    languages.filter((language, index, all) => all.findIndex((item) => item.name === language.name) === index);

  const projectLinks = (project: ProjectProps) =>
    [
      { label: "Website", href: project.linkPreview },
      { label: "Code", href: project.linkSource },
      { label: "Writeup", href: project.linkWriteup },
      { label: "Video", href: project.linkVideo },
    ].filter((link): link is { label: string; href: string } => Boolean(link.href && link.href !== "/"));
</script>

{#snippet projectCard(project: ProjectProps, featured: boolean, duplicate: boolean)}
  <article class:featured class="project-card" inert={duplicate} aria-hidden={duplicate ? "true" : undefined}>
    <div class="project-image">
      <img
        src={project.image}
        alt={`${project.name} project preview`}
        loading="lazy"
        decoding="async"
        width="1000"
        height="625"
      />
    </div>

    <div class="project-details">
      <div class="project-labels">
        <span class="project-status" class:active={project.status === "Active"}>
          {project.status}
        </span>
        {#if project.openSource}
          <span class="project-status">Open source</span>
        {/if}
      </div>
      <div class="project-heading">
        <h3>{project.name.split(" ")[0]}<span>{project.name.slice(project.name.split(" ")[0].length)}</span></h3>
      </div>

      {#if project.hackathon}
        <p class="project-hackathon">
          Built at <a href={project.hackathon.href} target="_blank" rel="noopener noreferrer">{project.hackathon.name}</a>
        </p>
      {/if}

      {#if project.awards?.length}
        <ul class="project-awards" aria-label="Project awards">
          {#each project.awards as award (award.label)}
            <li>
              <a href={award.href} target="_blank" rel="noopener noreferrer">
                <span>{award.label}</span>
                {#if award.details}<span class="award-details">{award.details}</span>{/if}
              </a>
            </li>
          {/each}
        </ul>
      {/if}

      <p class="project-summary">{project.summary}</p>

      {#if project.languages?.length}
        <ul class="project-tech" aria-label="Technologies used">
          {#each uniqueLanguages(project.languages) as language (language.name)}
            <li>
              {#if language.languageLink}
                <a href={language.languageLink} target="_blank" rel="noopener noreferrer">
                  <ToolIcon icon={language.icon} />
                  <span>{language.name}</span>
                </a>
              {:else}
                <ToolIcon icon={language.icon} />
                <span>{language.name}</span>
              {/if}
            </li>
          {/each}
        </ul>
      {/if}

      <div class="project-footer">
        <div class="project-links">
          {#each projectLinks(project) as link (link.label)}
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} <span aria-hidden="true"><LinkIcon /></span>
            </a>
          {/each}
        </div>

        {#if project.collaborators?.length}
          <div class="project-team">
            <span class="project-team-label" aria-hidden="true">Collaborators</span>
            <div class="project-team-avatars" aria-label="Collaborators">
              {#each project.collaborators as collaborator (collaborator.name)}
                {#if collaborator.profileLink}
                  <a
                    href={collaborator.profileLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${collaborator.name}'s profile`}
                    title={collaborator.name}
                  >
                    <img src={collaborator.image} alt="" width="40" height="40" loading="lazy" decoding="async" />
                  </a>
                {:else}
                  <span title={collaborator.name} aria-label={collaborator.name}>
                    <img src={collaborator.image} alt="" width="40" height="40" loading="lazy" decoding="async" />
                  </span>
                {/if}
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>
  </article>
{/snippet}

<Section text={hacker.on ? "$ ls ~/projects" : "Featured Projects"} href="projects">
  <div class="projects-intro">
    <p>{hacker.on ? "Tools, CTF infrastructure, and everything else I've built." : "Things I've built and explored."}</p>
  </div>

  {#if projects.length}
    <div class="mobile-carousel">
      <!-- Scrollable regions must be focusable so keyboard users can move through them. -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
      <div
        class="carousel-viewport"
        bind:this={carousel}
        onscroll={handleCarouselScroll}
        onkeydown={handleCarouselKeydown}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects carousel"
        tabindex="0"
        style:height={carouselHeight ? `${carouselHeight}px` : undefined}
      >
        <div class="carousel-track">
          {#each looped ? [...projects, ...projects, ...projects] : projects as project, repeatedIndex (repeatedIndex)}
            {@render projectCard(
              project,
              false,
              repeatedIndex < firstCard || repeatedIndex >= firstCard + projects.length,
            )}
          {/each}
        </div>
      </div>
      <div class="carousel-controls">
        <div class="carousel-status">
          <span class="carousel-count" aria-live="polite">
            <strong>{pad(activeIndex + 1)}</strong> / {pad(projects.length)}
          </span>
          <div class="carousel-progress" aria-hidden="true">
            <span style:width={`${((activeIndex + 1) / projects.length) * 100}%`}></span>
          </div>
        </div>
        <div class="carousel-buttons">
          <button type="button" onclick={() => moveCarousel(-1)} aria-label="Previous project">←</button>
          <button type="button" onclick={() => moveCarousel(1)} aria-label="Next project">→</button>
        </div>
      </div>
    </div>
  {/if}

  <div class="projects-grid">
    {#each projects as project, index (project.name)}
      {@render projectCard(project, index === 0 || (projects.length % 2 === 0 && index === projects.length - 1), false)}
    {/each}
  </div>
</Section>

<style>
  .projects-intro {
    margin: -1.5rem 0 2rem;
    color: var(--color-neutral);
    font-size: 0.875rem;
    line-height: 1.5;
  }

  .projects-intro p {
    max-width: 32rem;
  }
  .projects-grid {
    display: none;
    gap: 3rem;
  }

  .mobile-carousel {
    margin-right: -1.25rem;
  }

  .carousel-viewport {
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    transition: height 180ms ease;
  }

  .carousel-viewport:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
    border-radius: 1rem;
  }

  .carousel-viewport::-webkit-scrollbar {
    display: none;
  }

  .carousel-track {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }

  .carousel-track :global(.project-card) {
    flex: 0 0 calc(100% - 2rem);
    scroll-snap-align: start;
  }

  .carousel-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    margin: 1.25rem 1.25rem 0 0;
    font-family: var(--font-serif);
  }

  .carousel-status {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 0.9rem;
  }

  .carousel-count {
    color: var(--color-neutral);
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }

  .carousel-count strong {
    color: var(--color-accent);
    font-weight: 600;
  }

  .carousel-progress {
    flex: 1;
    max-width: 7rem;
    height: 2px;
    overflow: hidden;
    border-radius: 999px;
    background: var(--color-edge);
  }

  .carousel-progress span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--color-accent);
    transition: width 220ms ease;
  }

  .carousel-buttons {
    display: flex;
    gap: 0.5rem;
  }

  .carousel-controls button {
    display: grid;
    width: 2.5rem;
    height: 2.5rem;
    place-items: center;
    border: 1px solid var(--color-edge-strong);
    border-radius: 50%;
    color: var(--color-white);
    cursor: pointer;
    font-size: 1.1rem;
    transition:
      border-color 150ms ease,
      color 150ms ease;
  }

  .carousel-controls button:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .carousel-controls button:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border-top: 1px solid var(--color-edge-strong);
    border-radius: 0;
    background: transparent;
    padding-top: 1.25rem;
    transition:
      border-color 180ms ease,
      transform 180ms ease;
  }

  .project-card:hover {
    border-color: var(--color-edge-hover);
    transform: translateY(-3px);
  }
  .project-image {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 10;
    border-radius: 0.75rem;
    background: var(--color-surface-raised);
  }
  .project-image::after {
    position: absolute;
    inset: 0;
    border-bottom: 1px solid #ffffff18;
    box-shadow: inset 0 0 0 1px #ffffff12;
    content: "";
    pointer-events: none;
  }
  .project-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 650ms var(--ease-out-expo);
  }
  .project-card:hover .project-image img { transform: scale(1.025); }
  .project-details {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 1.5rem 0 2rem;
  }
  .project-labels {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
  }
  .project-status {
    display: inline-flex;
    align-self: flex-start;
    align-items: center;
    border: 1px solid var(--color-edge-strong);
    border-radius: 999px;
    padding: 0.25rem 0.6rem;
    color: var(--color-soft);
    font-size: 0.7rem;
    font-weight: 500;
    line-height: 1.25;
  }

  .project-status.active {
    border-color: var(--color-edge-hover);
    color: var(--color-accent);
  }

  .project-heading h3 {
    color: var(--color-white);
    font-family: var(--font-serif);
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 780;
    letter-spacing: -0.04em;
    line-height: 1.1;
  }

  .project-heading h3 span { font-weight: 400; color: var(--color-neutral); }
  .project-summary {
    margin-top: 0.9rem;
    color: var(--color-soft);
    font-size: 0.875rem;
    line-height: 1.65;
  }
  .project-awards {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0.9rem 0 0;
    padding: 0;
    list-style: none;
  }
  .project-awards a {
    display: block;
    color: var(--color-accent);
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.5;
  }
  .project-awards a:hover {
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
  .project-awards a:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
  }
  .project-hackathon {
    margin-top: 0.9rem;
    color: var(--color-soft);
    font-size: 0.75rem;
    line-height: 1.5;
  }
  .project-hackathon a {
    color: var(--color-accent);
    font-weight: 500;
  }
  .project-hackathon a:hover {
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
  .project-hackathon a:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
  }
  .award-details {
    display: block;
    margin-top: 0.25rem;
    color: var(--color-soft);
    font-size: 0.7rem;
    font-weight: 400;
  }
  .project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: 1.4rem;
    padding: 0;
    list-style: none;
  }
  .project-tech li {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    border: 1px solid var(--color-edge-strong);
    border-radius: 999px;
    padding: 0.3rem 0.65rem;
    color: var(--color-chip);
    font-size: 0.7rem;
    line-height: 1.25;
  }
  .project-tech a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .project-tech :global(img),
  .project-tech :global(i) {
    display: block;
    width: 1rem;
    height: 1rem;
    flex: none;
    font-size: 1rem;
    object-fit: contain;
  }
  .project-tech a:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
  }
  .project-footer {
    display: grid;
    /* Keep link baselines aligned even when a card has no collaborators. */
    grid-template-rows: auto auto;
    gap: 1.25rem;
    margin-top: auto;
    padding-top: 1.75rem;
  }
  .project-links {
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    gap: 0.75rem 1rem;
  }
  .project-links a {
    color: var(--color-white);
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
    border: 1px solid var(--color-edge-strong);
    border-radius: 999px;
    padding: 0.55rem 0.85rem;
    text-decoration: none;
  }
  .project-links a:hover {
    color: var(--color-accent);
  }
  .project-links a span {
    display: inline-block;
    margin-left: 0.1rem;
    text-decoration: none;
  }
  .project-team {
    display: flex;
    justify-self: end;
    align-items: center;
    gap: 0.6rem;
  }
  .project-team-label {
    color: var(--color-muted);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .project-team-avatars {
    display: flex;
    padding-left: 0.3rem;
  }
  .project-team-avatars a,
  .project-team-avatars span {
    display: block;
    width: 2.5rem;
    height: 2.5rem;
    margin-left: -0.3rem;
    border: 2px solid var(--color-surface);
    border-radius: 50%;
  }
  .project-team-avatars img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
  .project-team-avatars a:hover {
    outline: 2px solid var(--color-accent);
  }
  .project-links a:focus-visible,
  .project-team-avatars a:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
  }

  @media (min-width: 640px) {
    .mobile-carousel {
      display: none;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .project-card.featured {
      grid-column: 1 / -1;
      flex-direction: row-reverse;
      min-height: 23rem;
    }
    .featured .project-details {
      padding: 1rem 2.5rem 1rem 0;
    }
    .featured .project-heading h3 {
      font-size: clamp(2.5rem, 5vw, 4.5rem);
    }
    .featured .project-image,
    .featured .project-details {
      width: 50%;
    }
    .featured .project-image {
      aspect-ratio: auto;
    }
    .featured .project-image img {
      position: absolute;
      inset: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .carousel-viewport,
    .carousel-progress span,
    .carousel-controls button {
      transition: none;
    }
    .project-card {
      transition: none;
    }
    .project-card:hover {
      transform: none;
    }
  }

  @media (max-width: 639px) {
    .project-card:hover {
      transform: none;
    }
  }
</style>
