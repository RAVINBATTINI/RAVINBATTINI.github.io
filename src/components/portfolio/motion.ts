import { useEffect } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade-and-rise used for every progressive reveal on the site. */
export const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: 0.08 * i },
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
