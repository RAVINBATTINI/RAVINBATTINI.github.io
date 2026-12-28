import { Link, useNavigate } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { ui, type SectionId } from "@/content/portfolio";
import { EASE, useLayer } from "./motion";
import { Lift } from "./parts";
import { AreaProgress, ScrollArea } from "./scroll";

export type PortfolioSearch = { open?: SectionId; project?: string };

const FULL = "inset(0px 0px 0px 0px round 0px)";

/** The clip that matches the card this layer grows out of and shrinks back into. */
function originClip(key: string) {
  if (typeof document === "undefined") return FULL;
  const height = window.innerHeight;
  const width = window.innerWidth;
  const el = document.querySelector(`[data-origin="${key}"]`);
  if (!el) return `inset(${height}px 0px 0px 0px round 0px)`;
  const r = el.getBoundingClientRect();
  const top = Math.min(Math.max(r.top, 0), height);
  const bottom = Math.min(Math.max(height - r.bottom, 0), height - top);
  const left = Math.max(r.left, 0);
  const right = Math.max(width - r.right, 0);
  return `inset(${top}px ${right}px ${bottom}px ${left}px round 6px)`;
}

const clipVariants = {
  closed: (key: string) => ({ clipPath: originClip(key) }),
  open: { clipPath: FULL },
};
const fadeVariants = { closed: { opacity: 0 }, open: { opacity: 1 } };

/**
 * A full-screen view that opens out of the card it belongs to
 * and folds back into it when closed.
 */
export function Layer({
  originKey,
  titleId,
  barLabel,
  closeSearch,
  closeLabel = ui.close,
  active = true,
  tone = "base",
  children,
}: {
  originKey: string;
  titleId: string;
  barLabel: string;
  closeSearch: PortfolioSearch;
  closeLabel?: string;
  /** False while another layer sits on top, so Escape closes only the top one. */
  active?: boolean;
  tone?: "base" | "raised";
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const closeRef = useRef<HTMLAnchorElement>(null);
  const area = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    void navigate({ to: "/", search: closeSearch, resetScroll: false });
  }, [navigate, closeSearch]);
  useLayer(active, close);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      const origin = document.querySelector<HTMLElement>(`[data-origin="${originKey}"]`);
      origin?.focus({ preventScroll: true });
    };
  }, [originKey]);

  return (
    <motion.div
      ref={area}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className={`fixed inset-0 overflow-y-auto overscroll-contain text-foreground ${
        tone === "raised" ? "z-[60] bg-card" : "z-50 bg-background"
      }`}
      style={{ willChange: "clip-path" }}
      variants={reduce ? fadeVariants : clipVariants}
      custom={originKey}
      initial="closed"
      animate="open"
      exit="closed"
      transition={{ duration: reduce ? 0.2 : 0.85, ease: EASE }}
    >
      <div
        className={`sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border px-5 py-3 backdrop-blur-md md:px-12 ${
          tone === "raised" ? "bg-card/80" : "bg-background/80"
        }`}
      >
        <AreaProgress area={area} />
        <p className="eyebrow min-w-0 truncate text-muted-foreground">{barLabel}</p>
        <Lift kind="button">
          <Link
            ref={closeRef}
            to="/"
            search={closeSearch}
            resetScroll={false}
            className="group inline-flex h-11 shrink-0 items-center gap-3 rounded-full border border-border pl-5 pr-4 transition-colors hover:border-foreground"
          >
            <span className="eyebrow">{closeLabel}</span>
            <span aria-hidden="true" className="relative block size-3.5">
              <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-foreground transition-transform duration-500 group-hover:rotate-[135deg]" />
              <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-foreground transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </Link>
        </Lift>
      </div>
      <ScrollArea.Provider value={area}>{children}</ScrollArea.Provider>
    </motion.div>
  );
}

/** A heading that rises from behind a mask as its layer opens. */
export function LayerHeading({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="overflow-hidden pb-[0.14em]">
      <motion.h2
        id={id}
        className={`display ${className}`}
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
      >
        {children}
      </motion.h2>
    </div>
  );
}
