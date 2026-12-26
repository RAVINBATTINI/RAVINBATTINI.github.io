import { AnimatePresence, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { projects, sections, type SectionId } from "@/content/portfolio";
import { BlocksCovered } from "./blocks/Blocks";
import { CardGrid } from "./CardGrid";
import { Cursor } from "./Cursor";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Intro } from "./Intro";
import { ProjectLayer } from "./ProjectLayer";
import { SectionLayer } from "./SectionLayer";

export function Portfolio({ open, project }: { open?: SectionId; project?: string }) {
  const section = sections.find((item) => item.id === open);
  const openProject =
    section?.id === "projects" ? projects.find((item) => item.id === project) : undefined;

  // Once a section fully covers the page, the 3D scenes underneath stop drawing.
  const isOpen = Boolean(section);
  const [covered, setCovered] = useState(isOpen);
  useEffect(() => {
    if (!isOpen) {
      setCovered(false);
      return;
    }
    const timer = window.setTimeout(() => setCovered(true), 1100);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden="true" className="grain fixed inset-0 z-[85] opacity-[0.07]" />
      <Intro />
      <Cursor />
      <BlocksCovered value={covered}>
        <div inert={isOpen}>
          <Header />
          <main>
            <Hero />
            <CardGrid {...(section ? { openId: section.id } : {})} />
          </main>
          <Footer />
        </div>
      </BlocksCovered>
      <AnimatePresence>
        {section && <SectionLayer key={section.id} section={section} active={!openProject} />}
      </AnimatePresence>
      <AnimatePresence>
        {openProject && <ProjectLayer key={openProject.id} project={openProject} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
