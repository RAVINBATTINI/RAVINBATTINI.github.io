import { useHydrated } from "@tanstack/react-router";
import { inView, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { rise } from "./motion";

/** How far past the bottom edge an element travels before it is revealed. */
const EDGE = 40;

/**
 * Fades and lifts its content into place the first time it is scrolled into view.
 * The server sends it visible; it is only hidden once the browser is ready to reveal it,
 * and only while it is still below the screen, so a failed script never hides content.
 */
export function Reveal({
  children,
  index = 0,
  across = false,
  className,
}: {
  children: ReactNode;
  index?: number;
  /** Order by position from the left instead of `index`, for grids that change columns. */
  across?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const [start] = useState(() =>
    hydrated && !reduce && "IntersectionObserver" in window ? "hidden" : "show",
  );
  const [state, setState] = useState(start);
  const [step, setStep] = useState(index);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !("IntersectionObserver" in window)) return;
    const rect = el.getBoundingClientRect();
    if (start === "show") {
      if (rect.top < window.innerHeight - EDGE) return;
      setState("hidden");
    }
    if (across) setStep((rect.left / window.innerWidth) * 3);
    return inView(el, () => setState("show"), { margin: `0px 0px -${EDGE}px 0px` });
  }, [across, reduce, start]);

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={rise}
      custom={step}
      initial={start}
      animate={reduce ? "show" : state}
    >
      {children}
    </motion.div>
  );
}

/** Raises a button or card slightly, with a soft glow, on hover, tap or keyboard focus. */
export function Lift({
  children,
  kind = "card",
}: {
  children: ReactNode;
  kind?: "card" | "button";
}) {
  const card = kind === "card";
  return (
    <div className={`lift ${card ? "h-full" : "shrink-0"}`}>
      <div className={`lift-body ${card ? "h-full rounded-md" : "lift-small flex rounded-full"}`}>
        {children}
      </div>
    </div>
  );
}

/** Body copy: the first paragraph leads, the rest follow quietly. */
export function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="space-y-6">
      {paragraphs.map((text, index) => (
        <Reveal key={text} index={index}>
          <p
            className={
              index === 0
                ? "text-xl leading-relaxed md:text-2xl md:leading-relaxed"
                : "text-base leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed"
            }
          >
            {text}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="eyebrow text-muted-foreground">{children}</p>;
}
