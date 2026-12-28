import { Link } from "@tanstack/react-router";
import portrait from "@/assets/ravin-portrait.webp.asset.json";
import kitsShot from "@/assets/kits-timetable-home.webp.asset.json";
import {
  about,
  beyond,
  connect,
  contact,
  drive,
  education,
  exploring,
  profile,
  projects,
  skills,
  ui,
  vision,
  type SectionId,
} from "@/content/portfolio";
import { ArrowUpRight, GithubIcon, InstagramIcon, MailIcon, WhatsappIcon } from "./icons";
import { Label, Lift, Prose, Reveal } from "./parts";

export const projectImages = { "kits-timetable": kitsShot.url } as const;

function Split({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">{left}</div>
      <div className="lg:col-span-5 lg:col-start-8">{right}</div>
    </div>
  );
}

function Quote({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <p className="display border-l border-brand pl-6 text-3xl italic leading-tight md:text-4xl">
        {children}
      </p>
    </Reveal>
  );
}

function About() {
  return (
    <>
      <Split
        left={
          <div className="space-y-12">
            <Prose paragraphs={about.paragraphs} />
            <Quote>{about.closing}</Quote>
          </div>
        }
        right={
          <Reveal>
            <figure>
              <div className="aspect-[4/5] overflow-hidden rounded-md bg-muted">
                <img
                  src={portrait.url}
                  alt={`Portrait of ${profile.name}`}
                  width={1080}
                  height={1074}
                  loading="lazy"
                  className="size-full object-cover object-[68%_30%]"
                />
              </div>
              <figcaption className="eyebrow mt-3 text-muted-foreground">
                {profile.name} — {profile.location}
              </figcaption>
            </figure>
          </Reveal>
        }
      />
      <dl className="mt-20 grid gap-x-12 border-t border-border sm:grid-cols-2">
        {about.facets.map((facet, index) => (
          <Reveal key={facet.title} index={index % 2} className="border-b border-border py-8">
            <dt className="eyebrow text-brand">{facet.title}</dt>
            <dd className="display mt-4 text-2xl leading-snug md:text-3xl">{facet.text}</dd>
          </Reveal>
        ))}
      </dl>
    </>
  );
}

function Education() {
  const entries = education.timeline.filter((entry) => entry.institution);
  return (
    <Split
      left={
        <div className="space-y-12">
          <Prose paragraphs={education.paragraphs} />
          <Reveal>
            <Label>What I'm exploring there</Label>
            <ul className="mt-5 flex flex-wrap gap-2">
              {education.areas.map((area) => (
                <li key={area} className="rounded-full border border-border px-4 py-2 text-sm">
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      }
      right={
        <div>
          <Label>Timeline</Label>
          <ol className="relative mt-8 space-y-12 border-l border-border pl-8">
            {entries.map((entry, index) => (
              <li key={entry.stage} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.3rem] top-1 block size-2.5 rounded-full bg-brand ring-4 ring-background"
                />
                <Reveal index={index}>
                  <p className="eyebrow text-muted-foreground">
                    {entry.stage}
                    {entry.period ? ` · ${entry.period}` : ""}
                  </p>
                  <p className="display mt-4 text-3xl leading-tight md:text-4xl">
                    {entry.qualification}
                  </p>
                  <p className="mt-3 text-base leading-relaxed">{entry.institution}</p>
                  {entry.place && <p className="text-sm text-muted-foreground">{entry.place}</p>}
                </Reveal>
              </li>
            ))}
            {education.graduationYear && (
              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.3rem] top-1 block size-2.5 rounded-full border border-foreground bg-background"
                />
                <p className="eyebrow text-muted-foreground">Expected graduation</p>
                <p className="display mt-3 text-3xl">{education.graduationYear}</p>
              </li>
            )}
          </ol>
        </div>
      }
    />
  );
}

function Projects() {
  return (
    <ul className="grid gap-5 lg:grid-cols-2">
      {projects.map((project, index) => {
        const image = project.image ? projectImages[project.image] : "";
        return (
          <li key={project.id}>
            <Reveal index={index} className="h-full">
              <Lift>
                <Link
                  to="/"
                  search={{ open: "projects", project: project.id }}
                  resetScroll={false}
                  data-origin={`project-${project.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card transition-colors duration-500 hover:border-foreground/60"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
                    {image ? (
                      <img
                        src={image}
                        alt={project.imageAlt}
                        width={1440}
                        height={900}
                        loading="lazy"
                        className="size-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="grid size-full place-items-center p-8">
                        <p className="display text-center text-5xl italic text-foreground/25 md:text-6xl">
                          {project.technologies[0] ?? project.kind}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <p className="eyebrow text-muted-foreground">
                      <span className="text-brand">{String(index + 1).padStart(2, "0")}</span>
                      <span className="mx-3 inline-block h-px w-6 bg-border align-middle" />
                      {project.kind} · {project.status}
                    </p>
                    <h3 className="display mt-5 text-4xl md:text-5xl">{project.name}</h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                      {project.intro}
                    </p>
                    <span className="mt-8 flex items-center gap-3 pt-2">
                      <span className="eyebrow">{ui.viewProject}</span>
                      <span className="grid size-10 place-items-center rounded-full border border-border transition-colors duration-500 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                      </span>
                    </span>
                  </div>
                </Link>
              </Lift>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

function Skills() {
  return (
    <>
      <Reveal>
        <p className="max-w-2xl text-xl leading-relaxed md:text-2xl">{skills.note}</p>
      </Reveal>
      <div className="mt-14 border-t border-border">
        {skills.groups.map((group, index) => (
          <Reveal
            key={group.title}
            index={index}
            className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:py-10"
          >
            <p className="eyebrow text-muted-foreground md:col-span-4">
              <span className="text-brand">{String(index + 1).padStart(2, "0")}</span>
              <span className="mx-3 inline-block h-px w-6 bg-border align-middle" />
              {group.title}
            </p>
            <ul className="md:col-span-8">
              {group.items.map((item) => (
                <li key={item} className="display text-4xl leading-tight md:text-6xl">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </>
  );
}

function Exploring() {
  return (
    <Split
      left={<Prose paragraphs={exploring.paragraphs} />}
      right={
        <div>
          <Label>{exploring.note}</Label>
          <ul className="mt-6">
            {exploring.items.map((item, index) => (
              <li key={item} className="border-b border-dashed border-border">
                <Reveal index={index % 4} className="flex items-baseline gap-5 py-4">
                  <span className="eyebrow w-6 shrink-0 text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-3xl leading-tight md:text-4xl">{item}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      }
    />
  );
}

function Beyond() {
  return (
    <>
      <div className="max-w-3xl">
        <Prose paragraphs={beyond.paragraphs} />
      </div>
      <div className="mt-20 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
        {beyond.columns.map((column, index) => (
          <Reveal key={column.title} index={index} className="bg-background p-8 md:p-10">
            <p className="display text-7xl italic text-foreground/20">
              {["i", "ii", "iii"][index] ?? ""}
            </p>
            <h3 className="display mt-10 text-3xl md:text-4xl">{column.title}</h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{column.text}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}

function Vision() {
  return (
    <>
      <div className="max-w-3xl">
        <Prose paragraphs={vision.paragraphs} />
      </div>
      <ol className="mt-20 grid gap-10 border-t border-border pt-10 md:grid-cols-3 md:gap-8">
        {vision.path.map((stage, index) => (
          <li key={stage.step} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -top-[2.85rem] left-0 block size-2.5 rounded-full ring-4 ring-background ${
                index === 0 ? "bg-brand" : "border border-foreground bg-background"
              }`}
            />
            <Reveal index={index}>
              <p className="eyebrow text-brand">{stage.step}</p>
              <h3 className="display mt-4 text-3xl leading-tight md:text-4xl">{stage.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{stage.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className="mt-20 max-w-3xl">
        <Quote>{vision.closing}</Quote>
      </div>
    </>
  );
}

function Drive() {
  return (
    <>
      <Reveal>
        <p className="display max-w-5xl text-4xl leading-[1.05] md:text-6xl">{drive.statement}</p>
      </Reveal>
      <div className="mt-20">
        <Split
          left={<Prose paragraphs={drive.paragraphs} />}
          right={
            <dl className="border-t border-border">
              {drive.values.map((value, index) => (
                <Reveal
                  key={value.title}
                  index={index % 3}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-baseline gap-5 border-b border-border py-5"
                >
                  <dt className="display text-2xl italic md:text-3xl">{value.title}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground md:text-base">
                    {value.text}
                  </dd>
                </Reveal>
              ))}
            </dl>
          }
        />
      </div>
    </>
  );
}

function Connect() {
  const cards = [
    { label: "GitHub", value: contact.githubHandle, href: contact.github, Icon: GithubIcon },
    {
      label: "Instagram",
      value: contact.instagramHandle,
      href: contact.instagram,
      Icon: InstagramIcon,
    },
    { label: "WhatsApp", value: contact.whatsappLabel, href: contact.whatsapp, Icon: WhatsappIcon },
    {
      label: "Email",
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : "",
      Icon: MailIcon,
    },
  ].filter((card) => card.href);

  return (
    <>
      <Reveal>
        <p className="max-w-2xl text-xl leading-relaxed md:text-2xl">{connect.invitation}</p>
      </Reveal>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {cards.map((card, index) => (
          <li key={card.label}>
            <Reveal index={index % 2} className="h-full">
              <Lift>
                <a
                  href={card.href}
                  {...(card.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-md border border-border bg-card p-6 transition-colors duration-500 hover:border-foreground hover:bg-foreground hover:text-background md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <card.Icon className="size-8 transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110" />
                    <ArrowUpRight className="size-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <div className="mt-10 min-w-0">
                    <p className="eyebrow opacity-70">{card.label}</p>
                    <p className="display mt-3 break-all text-2xl leading-tight sm:text-3xl">
                      {card.value}
                    </p>
                  </div>
                </a>
              </Lift>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-20 max-w-3xl">
        <Reveal>
          <p className="display text-4xl italic leading-tight md:text-5xl">{connect.closing[0]}</p>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">{connect.closing[1]}</p>
        </Reveal>
      </div>
    </>
  );
}

export function SectionContent({ id }: { id: SectionId }) {
  switch (id) {
    case "about":
      return <About />;
    case "education":
      return <Education />;
    case "projects":
      return <Projects />;
    case "skills":
      return <Skills />;
    case "exploring":
      return <Exploring />;
    case "beyond":
      return <Beyond />;
    case "vision":
      return <Vision />;
    case "drive":
      return <Drive />;
    case "connect":
      return <Connect />;
  }
}
