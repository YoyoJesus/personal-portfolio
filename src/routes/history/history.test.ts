import { render } from "svelte/server";
import { expect, test } from "vitest";
import HistoryPage from "./+page.svelte";

test("the version menu starts collapsed and links to every history heading in page order", () => {
  const { body } = render(HistoryPage);
  const menu = body.match(/<details\b[^>]*>/)?.[0];
  const index = body.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  const links = Array.from(index.matchAll(/href="#([a-z0-9-]+)"/g), ([, id]) => id);
  const headings = Array.from(body.matchAll(/<h2\s+id="([a-z0-9-]+)"[^>]*tabindex="-1"/g), ([, id]) => id);

  expect(menu).toBeDefined();
  expect(menu).not.toMatch(/\bopen\b/);
  expect(links.length).toBeGreaterThan(0);
  expect(links).toEqual(headings);
  expect(new Set(links).size).toBe(links.length);
});
