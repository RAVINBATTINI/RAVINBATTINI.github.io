import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { sections, ui, type Section } from "@/content/portfolio";
import { ArrowUpRight, SectionGlyph } from "./icons";
import { Layer, LayerHeading } from "./Layer";
import { EASE } from "./motion";
import { Drift } from "./scroll";
import { SectionContent } from "./SectionContent";

export function SectionLayer({ section, active }: { section: Section; active: boolean }) {
  const index = sections.findIndex((item) => item.id === section.id);
  const next = sections[(index + 1) % sections.length];
  const titleId = `section-${section.id}-title`;

  return (
    <Layer
      originKey={section.id}
      titleId={titleId}
      barLabel={`${section.number} — ${section.label}`}
      closeSearch={{}}
      active={active}
    >
      <div className="mx-auto max-w-[100rem] px-5 md:px-12">
        <header className="relative border-b border-border pb-12 pt-12 md:pb-20 md:pt-24">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-8 text-foreground/15 md:top-16"
            initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.35 }}
          >
            <Drift distance={48}>
              <SectionGlyph id={section.id} className="size-24 md:size-64" />
            </Drift>
          </motion.div>
          <p className="eyebrow text-brand">{section.number}</p>
          <div className="mt-6 max-w-[15ch] text-[clamp(2.75rem,9vw,8.5rem)]">
            <LayerHeading id={titleId}>{section.heading}</LayerHeading>
          </div>
          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          >
            {section.intro}
          </motion.p>
        </header>

        <motion.div
          className="py-14 md:py-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <SectionContent id={section.id} />
        </motion.div>

        {next && (
          <Link
            to="/"
            search={{ open: next.id }}
            replace
            resetScroll={false}
            className="group flex items-end justify-between gap-6 border-t border-border py-10 md:py-16"
          >
            <span className="min-w-0">
              <span className="eyebrow block text-muted-foreground">
                {ui.next} · {next.number}
              </span>
              <span className="display mt-4 block text-4xl transition-transform duration-500 group-hover:translate-x-2 md:text-7xl">
                {next.label}
              </span>
            </span>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border transition-colors duration-500 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background md:size-16">
              <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </Link>
        )}
      </div>
    </Layer>
  );
}
