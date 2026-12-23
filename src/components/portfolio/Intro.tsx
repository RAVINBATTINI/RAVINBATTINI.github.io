import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/content/portfolio";
import { EASE } from "./motion";

/** How long the opening curtain stays before the page is revealed. */
export const INTRO_SECONDS = 2.2;

export function Intro() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduce ? 0 : INTRO_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  const letters = Array.from(profile.name);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[80] grid place-items-center bg-background"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="px-6 text-center">
            <p className="display overflow-hidden text-[clamp(2.75rem,11vw,8rem)] italic">
              {letters.map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 + index * 0.04 }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </p>
            <motion.span
              className="mx-auto mt-6 block h-px w-40 origin-left bg-foreground/40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
            />
            <motion.p
              className="eyebrow mt-6 text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              {profile.brandLine}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
