import { AnimatePresence, MotionConfig } from "motion/react";
import { projects, sections, type SectionId } from "@/content/portfolio";
import { CardGrid } from "./CardGrid";
import { Cursor } from "./Cursor";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Intro } from "./Intro";
import { ProjectLayer } from "./ProjectLayer";
import { PageProgress } from "./scroll";
import { SectionLayer } from "./SectionLayer";

export function Portfolio({ open, project }: { open?: SectionId; project?: string }) {
  const section = sections.find((item) => item.id === open);
  const openProject =
    section?.id === "projects" ? projects.find((item) => item.id === project) : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <Cursor />
      <div inert={Boolean(section)}>
        <PageProgress />
        <Header />
        <main>
          <Hero />
          <CardGrid />
        </main>
        <Footer />
      </div>
      {/* A section opened straight from a shared link is there at once, without its entrance. */}
      <AnimatePresence initial={false}>
        {section && <SectionLayer key={section.id} section={section} active={!openProject} />}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {openProject && <ProjectLayer key={openProject.id} project={openProject} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
