import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { profile, ui } from "@/content/portfolio";
import { Blocks, useNarrow } from "./blocks/Blocks";
import { BLOCK_COUNTS, monogram } from "./blocks/shapes";
import { INTRO_SECONDS } from "./Intro";
import { EASE } from "./motion";

/** The photo in the public folder; replace that file to change the picture. */
const portrait = "/rawin-portfolio.jpg";

const START = INTRO_SECONDS + 0.25;
const headline = ["Building", "the", "unexpected."];

export function Hero() {
  // The blocks start scattered and gather into the initials once the curtain lifts.
  const narrow = useNarrow();
  const [gathered, setGathered] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setGathered(true), START * 1000);
    return () => window.clearTimeout(timer);
  }, []);

  // The portrait leans a few degrees towards the pointer while it is hovered.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 18 });
  const sy = useSpring(py, { stiffness: 80, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const imageX = useTransform(sx, [-0.5, 0.5], [10, -10]);

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      id="top"
      className="relative mx-auto grid min-h-svh max-w-[100rem] content-center gap-10 px-5 pb-16 pt-24 md:px-12 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-20 lg:pt-28"
    >
      <Blocks
        className="absolute inset-0"
        layout={monogram(narrow ? BLOCK_COUNTS.hero.narrow : BLOCK_COUNTS.hero.wide)}
        assembled={gathered}
        duration={2}
        spread={[1.05, 1.05, 7]}
        fit={narrow ? [0.4, 0.14] : [0.2, 0.26]}
        offset={narrow ? [0.25, 0.015] : [-0.035, 0.175]}
        rotation={[0.1, -0.35]}
        tilt
        scrollDrift
      />
      <div className="relative lg:col-span-7 lg:pb-4">
        <motion.p
          className="eyebrow text-brand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: START }}
        >
          {profile.roles[0]}
        </motion.p>
        <h1 className="display mt-6 text-[clamp(3.5rem,16vw,7rem)] lg:text-[clamp(6rem,9.4vw,10.5rem)]">
          <span className="sr-only">{profile.name}. </span>
          {headline.map((word, index) => (
            <span key={word} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className={`block ${index === 2 ? "italic" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: START + index * 0.16 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="mt-10 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: START + 0.55 }}
        >
          <p className="display text-2xl italic leading-tight md:text-3xl">
            {profile.supportingLine}
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {profile.introduction}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href="#world"
              className="group inline-flex h-14 items-center gap-4 rounded-full bg-foreground pl-7 pr-6 text-background transition-transform duration-500 hover:-translate-y-0.5"
            >
              <span className="eyebrow">{ui.explore}</span>
              <span
                aria-hidden="true"
                className="block h-px w-8 origin-left bg-background transition-transform duration-500 group-hover:scale-x-150"
              />
            </a>
            <span className="flex items-center gap-3 text-muted-foreground" aria-hidden="true">
              <span className="relative block h-10 w-px overflow-hidden bg-border">
                <span className="scroll-hint absolute inset-0 bg-foreground" />
              </span>
              <span className="eyebrow">{ui.scroll}</span>
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="relative order-first lg:order-none lg:col-span-5"
        style={{ perspective: 1200 }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: START + 0.2 }}
      >
        <motion.figure
          style={{ rotateX, rotateY }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted max-lg:aspect-[5/4]">
            <motion.img
              src={portrait}
              alt={`${profile.name} smiling, leaning beside a motorcycle`}
              width={1080}
              height={1074}
              fetchPriority="high"
              style={{ x: imageX }}
              className="absolute inset-0 size-full scale-105 object-cover object-[68%_30%]"
            />
            <span aria-hidden="true" className="grain absolute inset-0 opacity-[0.18]" />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-muted-foreground">
            <span className="eyebrow">{profile.name}</span>
            <span className="eyebrow">{profile.location}</span>
          </figcaption>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-3 -top-3 hidden size-16 border-l border-t border-brand lg:block"
          />
        </motion.figure>
      </motion.div>
    </section>
  );
}
