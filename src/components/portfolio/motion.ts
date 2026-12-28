import { useEffect } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade-and-rise used for every progressive reveal on the site. */
export const rise = {
  hidden: { opacity: 0, y: 24, transition: { duration: 0 } },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: 0.1 * i },
  }),
};

/** Locks page scroll and closes on Escape while a full-screen layer is open. */
export function useLayer(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
}

/** Scrolls smoothly until a section's card is centred, then calls `done` exactly once. */
export function scrollToCard(id: string, done: () => void) {
  // Waits for the menu to release the page's scroll lock first.
  window.setTimeout(() => {
    const card = document.querySelector(`[data-origin="${id}"]`);
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      card?.scrollIntoView({ behavior: "instant", block: "center" });
      done();
      return;
    }
    let timer = 0;
    const finish = () => {
      window.clearTimeout(timer);
      document.removeEventListener("scrollend", finish);
      done();
    };
    document.addEventListener("scrollend", finish);
    // Covers browsers without `scrollend`, and a card that is already centred.
    timer = window.setTimeout(finish, 1200);
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 60);
}
