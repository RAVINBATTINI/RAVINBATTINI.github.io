import { Link, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState, type MouseEvent } from "react";
import { contact, profile, sections, ui, type SectionId } from "@/content/portfolio";
import { after, OPENING } from "./Intro";
import { EASE, scrollToCard, useLayer } from "./motion";
import { Lift } from "./parts";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useLayer(open, close);
  const navigate = useNavigate();

  // The page glides to the section's card, and the section then opens out of it.
  const goTo = (event: MouseEvent, id: SectionId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    close();
    scrollToCard(id, () => {
      void navigate({ to: "/", search: { open: id }, resetScroll: false });
    });
  };

  const links = [
    { label: "GitHub", href: contact.github },
    { label: "Instagram", href: contact.instagram },
    { label: "WhatsApp", href: contact.whatsapp },
    { label: "Email", href: contact.email ? `mailto:${contact.email}` : "" },
  ].filter((link) => link.href);

  return (
    <>
      <header
        style={after(OPENING.header)}
        className="intro-in fixed inset-x-0 top-0 z-[70] flex items-center justify-between gap-4 px-5 py-3 md:px-12 md:py-5"
      >
        <a
          href="#top"
          onClick={close}
          className={`display text-2xl italic transition-colors duration-500 ${
            open ? "text-background" : "text-foreground"
          }`}
        >
          {profile.name}
        </a>
        <div className="flex items-center gap-2">
          {!open && (
            <Lift kind="button">
              <ThemeToggle />
            </Lift>
          )}
          <Lift kind="button">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`inline-flex h-11 items-center gap-3 rounded-full border pl-5 pr-4 transition-colors duration-500 ${
                open
                  ? "border-background/30 text-background hover:border-background"
                  : "border-border bg-background/60 text-foreground backdrop-blur-md hover:border-foreground"
              }`}
            >
              <span className="eyebrow">{open ? ui.close : ui.menu}</span>
              <span aria-hidden="true" className="relative block h-2.5 w-4">
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${
                    open ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${
                    open ? "top-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </Lift>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Sections"
            className="fixed inset-0 z-[65] overflow-y-auto overscroll-contain bg-foreground text-background"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="mx-auto flex min-h-full max-w-7xl flex-col px-5 pb-10 pt-24 md:px-12 md:pt-32">
              <ul className="grid gap-x-16 md:grid-cols-2">
                {sections.map((section, index) => (
                  <motion.li
                    key={section.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.25 + index * 0.05 }}
                    className="border-b border-background/15"
                  >
                    <Link
                      to="/"
                      search={{ open: section.id }}
                      resetScroll={false}
                      onClick={(event) => goTo(event, section.id)}
                      className="group flex items-baseline gap-5 py-4 md:py-5"
                    >
                      <span className="eyebrow w-6 shrink-0 opacity-60">{section.number}</span>
                      <span className="display text-4xl transition-transform duration-500 group-hover:translate-x-2 group-hover:italic md:text-5xl">
                        {section.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-12">
                <p className="eyebrow opacity-60">{profile.brandLine}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="eyebrow inline-block py-2 underline-offset-4 hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
