import { motion } from "motion/react";
import { ui, type Project } from "@/content/portfolio";
import { ArrowUpRight, GithubIcon } from "./icons";
import { Layer, LayerHeading } from "./Layer";
import { EASE } from "./motion";
import { Label, Lift, Prose, Reveal } from "./parts";
import { projectImages } from "./SectionContent";

function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="border-t border-border py-7">
      <Label>{title}</Label>
      <div className="mt-4 text-lg leading-relaxed md:text-xl">{children}</div>
    </Reveal>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
          <span aria-hidden="true" className="mt-[0.8em] block h-px w-5 bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectLayer({ project }: { project: Project }) {
  const titleId = `project-${project.id}-title`;
  const image = project.image ? projectImages[project.image] : "";

  return (
    <Layer
      originKey={`project-${project.id}`}
      titleId={titleId}
      barLabel={`${project.kind} · ${project.status}`}
      closeSearch={{ open: "projects" }}
      closeLabel={ui.backToProjects}
      tone="raised"
    >
      <article className="mx-auto max-w-[100rem] px-5 pb-20 md:px-12 md:pb-32">
        <header className="pb-10 pt-12 md:pb-16 md:pt-24">
          <div className="text-[clamp(2.75rem,9vw,8.5rem)]">
            <LayerHeading id={titleId}>{project.name}</LayerHeading>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          >
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-2xl">
              {project.intro}
            </p>
            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-9 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <Lift kind="button">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-14 items-center gap-4 rounded-full bg-foreground pl-7 pr-6 text-background transition-transform duration-500 hover:-translate-y-0.5"
                    >
                      <span className="eyebrow">{ui.viewLive}</span>
                      <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
                    </a>
                  </Lift>
                )}
                {project.githubUrl && (
                  <Lift kind="button">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-14 items-center gap-3 rounded-full border border-border px-6 transition-colors duration-500 hover:border-foreground"
                    >
                      <GithubIcon className="size-5" />
                      <span className="eyebrow">{ui.viewCode}</span>
                    </a>
                  </Lift>
                )}
              </div>
            )}
          </motion.div>
        </header>

        {image && (
          <motion.figure
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
            className="overflow-hidden rounded-md border border-border bg-muted"
          >
            <div aria-hidden="true" className="flex gap-1.5 border-b border-border px-4 py-3">
              <span className="size-2 rounded-full bg-foreground/25" />
              <span className="size-2 rounded-full bg-foreground/25" />
              <span className="size-2 rounded-full bg-foreground/25" />
            </div>
            <img
              src={image}
              alt={project.imageAlt}
              width={1440}
              height={900}
              className="block h-auto w-full"
            />
          </motion.figure>
        )}

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Prose paragraphs={project.description} />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            {project.problem && <Fact title="The problem">{project.problem}</Fact>}
            {project.purpose && <Fact title="Purpose">{project.purpose}</Fact>}
            {project.features.length > 0 && (
              <Fact title="Features">
                <List items={project.features} />
              </Fact>
            )}
            {project.technologies.length > 0 && (
              <Fact title="Technologies">
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border px-4 py-1.5 text-base"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Fact>
            )}
            {project.contribution && <Fact title="My contribution">{project.contribution}</Fact>}
            {project.learned.length > 0 && (
              <Fact title="What I learned">
                <List items={project.learned} />
              </Fact>
            )}
          </div>
        </div>
      </article>
    </Layer>
  );
}
