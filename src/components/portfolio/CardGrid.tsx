import { Link } from "@tanstack/react-router";
import { sections, ui } from "@/content/portfolio";
import { ArrowUpRight, SectionGlyph } from "./icons";
import { Lift, Reveal } from "./parts";
import { Drift } from "./scroll";

/** Column spans on wide screens, so the grid reads as an editorial spread. */
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

export function CardGrid() {
  return (
    <section
      id="world"
      className="mx-auto max-w-[100rem] scroll-mt-20 px-5 py-20 md:px-12 md:py-32"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
        <h2 className="display text-5xl md:text-7xl">{ui.worldHeading}</h2>
        <p className="eyebrow text-muted-foreground">{ui.worldEyebrow}</p>
      </Reveal>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {sections.map((section, index) => (
          <li key={section.id} className={spans[index] ?? "lg:col-span-4"}>
            <Reveal across className="h-full">
              <Lift>
                <Link
                  to="/"
                  search={{ open: section.id }}
                  resetScroll={false}
                  data-origin={section.id}
                  className="group relative flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-md border border-border bg-card p-6 transition-colors duration-500 hover:border-foreground/60 md:min-h-80 md:p-8"
                >
                  <div className="flex items-start justify-between gap-6">
                    <p className="eyebrow text-muted-foreground">
                      <span className="text-brand">{section.number}</span>
                      <span className="mx-3 inline-block h-px w-6 bg-border align-middle" />
                      {section.label}
                    </p>
                    <Drift className="shrink-0">
                      <SectionGlyph
                        id={section.id}
                        className="size-14 shrink-0 text-foreground/45 transition-transform duration-700 ease-out group-hover:rotate-12 group-hover:scale-110 md:size-20"
                      />
                    </Drift>
                  </div>
                  <div className="mt-12">
                    <h3 className="display max-w-[16ch] text-4xl md:text-5xl">{section.heading}</h3>
                    <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
                      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
                        {section.intro}
                      </p>
                      <span className="flex items-center gap-2">
                        <span className="eyebrow">{ui.open}</span>
                        <span className="grid size-10 place-items-center rounded-full border border-border transition-colors duration-500 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Lift>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
