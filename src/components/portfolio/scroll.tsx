import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, useRef, type ReactNode, type RefObject } from "react";

/** The element that scrolls: an opened section, or the page itself when there is none. */
export const ScrollArea = createContext<RefObject<HTMLElement | null> | null>(null);

function Bar({ progress, className }: { progress: MotionValue<number>; className: string }) {
  return (
    <motion.div
      aria-hidden="true"
      data-scroll-progress=""
      style={{ scaleX: progress }}
      className={`pointer-events-none inset-x-0 top-0 h-0.5 origin-left bg-brand ${className}`}
    />
  );
}

/** Thin line along the top showing how far the page has been scrolled. */
export function PageProgress() {
  const { scrollYProgress } = useScroll();
  return <Bar progress={scrollYProgress} className="fixed z-40" />;
}

/** The same line for an opened section, which scrolls on its own. */
export function AreaProgress({ area }: { area: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ container: area });
  return <Bar progress={scrollYProgress} className="absolute" />;
}

/** Lets a decorative element trail a few pixels behind the content as it scrolls past. */
export function Drift({
  distance = 18,
  className,
  children,
}: {
  distance?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const area = useContext(ScrollArea);
  const reduce = useReducedMotion();
  const y = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    ...(area ? { container: area } : {}),
  });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    y.set(reduce ? 0 : (progress - 0.5) * 2 * distance);
  });
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
