export const HACKER_ALIAS = "yoyojesus";
// Hostname of my hacking machine, shown in shell prompts.
export const HACKER_HOST = "Cr1tical0verflow";
// Photo by Bermix Studio on Unsplash (Unsplash License), recolored red:
// https://unsplash.com/photos/a-man-in-a-hoodie-using-a-laptop-computer-bCrM2e1M0a4
export const HACKER_AVATAR = "/hacker-avatar.jpg";
export const HACKER_LOGO = "/hacker-avatar-small.jpg";
export const HACKER_FAVICON = "/hacker-favicon.svg";
export const HACKER_HASHES = ["#hacker", "#robot"];
const STORAGE_KEY = "hackermode";

export const hacker = $state({ on: false, sequence: null as "boot" | "shutdown" | null });

function apply(on: boolean) {
  hacker.on = on;
  document.documentElement.classList.toggle("hacker", on);
  try {
    localStorage.setItem(STORAGE_KEY, on ? "1" : "0");
  } catch {
    // Storage is blocked, so the mode lasts until the page closes.
  }
}

/** Enter plays the boot log over the themed site; exit plays the shutdown log before restoring it. */
export function setHacker(on: boolean) {
  if (hacker.on === on || hacker.sequence) return;
  if (on) apply(true);
  hacker.sequence = on ? "boot" : "shutdown";
}

export function finishSequence() {
  if (hacker.sequence === "shutdown") apply(false);
  hacker.sequence = null;
}

/** Restore a previous session without replaying the boot sequence. */
export function restoreHacker() {
  try {
    hacker.on = localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // Storage is blocked, so there is nothing to restore.
  }
  document.documentElement.classList.toggle("hacker", hacker.on);
}
