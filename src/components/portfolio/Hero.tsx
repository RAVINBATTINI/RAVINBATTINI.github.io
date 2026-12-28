import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent } from "react";
import { profile, ui } from "@/content/portfolio";
import { after, OPENING } from "./Intro";
import { Lift } from "./parts";

/** The photo in the public folder; replace that file to change the picture. */
const portrait = "/rawin-portfolio.jpg";

const headline = ["Building", "the", "unexpected."];

export function Hero() {
  // The portrait leans a few degrees towards the pointer for a sense of depth.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 18 });
  const sy = useSpring(py, { stiffness: 80, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const imageX = useTransform(sx, [-0.5, 0.5], [10, -10]);

  // The photo trails slightly behind the text as the page scrolls away.
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, (y) => (reduce ? 0 : Math.min(Math.max(y, 0) * 0.06, 40)));

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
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
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto grid min-h-svh max-w-[100rem] content-center gap-10 px-5 pb-16 pt-24 md:px-12 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-20 lg:pt-28"
    >
      <div className="lg:col-span-7 lg:pb-4">
        <p className="eyebrow intro-in text-brand" style={after(OPENING.role)}>
          {profile.roles[0]}
        </p>
        <h1 className="display mt-6 text-[clamp(3.5rem,16vw,7rem)] lg:text-[clamp(6rem,9.4vw,10.5rem)]">
          <span className="sr-only">{profile.name}. </span>
          {headline.map((word, index) => (
            <span key={word} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
              <span
                className={`intro-rise block ${index === 2 ? "italic" : ""}`}
                style={after(OPENING.headline + index * OPENING.headlineStep)}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>
        <div className="mt-10 max-w-xl">
          <p
            style={after(OPENING.line)}
            className="intro-in display text-2xl italic leading-tight md:text-3xl"
          >
            {profile.supportingLine}
          </p>
          <p
            style={after(OPENING.text)}
            className="intro-in mt-5 text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {profile.introduction}
          </p>
          <div
            style={after(OPENING.buttons)}
            className="intro-in mt-9 flex flex-wrap items-center gap-x-8 gap-y-5"
          >
            <Lift kind="button">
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
            </Lift>
            <span className="flex items-center gap-3 text-muted-foreground" aria-hidden="true">
              <span className="relative block h-10 w-px overflow-hidden bg-border">
                <span className="scroll-hint absolute inset-0 bg-foreground" />
              </span>
              <span className="eyebrow">{ui.scroll}</span>
            </span>
          </div>
        </div>
      </div>

      <div
        className="intro-portrait order-first lg:order-none lg:col-span-5"
        style={{ perspective: 1200, ...after(OPENING.portrait) }}
      >
        <motion.figure
          style={{ rotateX, rotateY, y: drift }}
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
      </div>
    </section>
  );
}
