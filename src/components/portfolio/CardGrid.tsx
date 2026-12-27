import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { sections, ui, type SectionId } from "@/content/portfolio";
import { Blocks } from "./blocks/Blocks";
import { sectionShape } from "./blocks/shapes";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./parts";

const SHAPE_BOX = "size-28 md:size-60";

/**
 * The nine sections as large editorial rows. The row under the pointer (or the one tapped)
 * opens up and the shared block scene moves to it and reshapes itself.
 */
export function CardGrid({ openId }: { openId?: SectionId }) {
  const [active, setActive] = useState<SectionId | null>(null);
  const shown = openId ?? active;
  const [shape, setShape] = useState<SectionId>(sections[0].id);
  if (shown && shown !== shape) setShape(shown);

  const list = useRef<HTMLUListElement>(null);
  const box = useRef<HTMLDivElement>(null);

  // Keeps the block scene over the open row's empty slot while rows grow and shrink.
  const place = useCallback(() => {
    const ul = list.current;
    const el = box.current;
    if (!ul || !el) return;
    const slot = ul.querySelector(`[data-slot="${shape}"]`);
    if (!slot) return;
    const from = ul.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    el.style.translate = `${to.left - from.left}px ${to.top - from.top}px`;
  }, [shape]);

  useLayoutEffect(place, [place]);
  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const observer = new ResizeObserver(place);
    for (const row of Array.from(ul.children)) observer.observe(row);
    return () => observer.disconnect();
  }, [place]);

  const onClick = (event: MouseEvent, id: SectionId) => {
    // On touch screens the first tap opens the row up; the second opens the section.
    if (active !== id && window.matchMedia("(hover: none)").matches) {
      event.preventDefault();
      setActive(id);
    }
  };

  const diving = Boolean(openId);

  return (
    <section id="world" className="mx-auto max-w-[100rem] scroll-mt-20 px-5 py-20 md:px-12 md:py-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
        <h2 className="display text-5xl md:text-7xl">{ui.worldHeading}</h2>
        <p className="eyebrow text-muted-foreground">{ui.worldEyebrow}</p>
      </Reveal>
      <ul
        ref={list}
        className="relative"
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setActive(null);
        }}
      >
        {sections.map((section) => {
          const on = shown === section.id;
          return (
            <li key={section.id}>
              <Link
                to="/"
                search={{ open: section.id }}
                resetScroll={false}
                data-origin={section.id}
                onClick={(event) => onClick(event, section.id)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(section.id);
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setActive(section.id);
                }}
                className={`group block border-b border-border py-6 transition-opacity duration-500 md:py-9 ${
                  shown && !on ? "opacity-45" : ""
                }`}
              >
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-5 md:grid-cols-[7rem_minmax(0,1fr)_auto] md:items-baseline">
                  <p className="eyebrow col-span-2 mb-3 text-muted-foreground md:col-span-1 md:mb-0">
                    <span className="text-brand">{section.number}</span>
                    <span className="mx-3 inline-block h-px w-6 bg-border align-middle md:hidden" />
                    <span className="md:hidden">{section.label}</span>
                  </p>
                  <div className="min-w-0">
                    <p className="eyebrow mb-3 hidden text-muted-foreground md:block">
                      {section.label}
                    </p>
                    <h3
                      className={`display text-[clamp(2.1rem,6.2vw,5.75rem)] transition-transform duration-700 ease-out ${
                        on ? "md:translate-x-3" : ""
                      }`}
                    >
                      {section.heading}
                    </h3>
                  </div>
                  <span
                    className={`grid size-10 shrink-0 place-items-center self-center rounded-full border transition-colors duration-500 md:size-14 ${
                      on ? "border-foreground bg-foreground text-background" : "border-border"
                    }`}
                  >
                    <ArrowUpRight
                      className={`size-4 transition-transform duration-500 md:size-5 ${on ? "rotate-45" : ""}`}
                    />
                  </span>
                </div>
                <div
                  className={`grid transition-[grid-template-rows] duration-700 ease-out motion-reduce:transition-none ${
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-5 pt-5 md:pl-[8.25rem] md:pt-8">
                      <div className="min-w-0 pb-1">
                        <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-xl">
                          {section.intro}
                        </p>
                        <p className="eyebrow mt-5 flex items-center gap-3">
                          {ui.open}
                          <span aria-hidden="true" className="block h-px w-8 bg-foreground" />
                        </p>
                      </div>
                      <span data-slot={section.id} className={`block shrink-0 ${SHAPE_BOX}`} />
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
        {/* One shared scene for all nine rows, so only one 3D canvas is ever alive here. */}
        <div
          ref={box}
          className={`pointer-events-none absolute left-0 top-0 ${SHAPE_BOX} ${diving ? "z-[55]" : ""}`}
        >
          <div
            className={`size-full transition-[opacity,scale] ease-out motion-reduce:transition-none ${
              diving
                ? "opacity-0 duration-1000 motion-safe:scale-[5]"
                : shown
                  ? "opacity-100 duration-500"
                  : "opacity-0 duration-500"
            }`}
          >
            <Blocks
              className="relative size-full"
              layout={sectionShape(shape)}
              assembled={Boolean(shown)}
              duration={0.9}
              spread={[1.1, 1.1, 4]}
              fit={[0.6, 0.6]}
              rotation={[0.35, 0.5]}
              spin={0.35}
              tilt
              dive={diving}
            />
          </div>
        </div>
      </ul>
    </section>
  );
}
