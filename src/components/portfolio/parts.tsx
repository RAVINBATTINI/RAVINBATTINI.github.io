import { motion } from "motion/react";
import type { ReactNode } from "react";
import { rise } from "./motion";

/** Fades and lifts its content into place the first time it is scrolled into view. */
export function Reveal({
  children,
  index = 0,
  className,
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={rise}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
    >
      {children}
    </motion.div>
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
