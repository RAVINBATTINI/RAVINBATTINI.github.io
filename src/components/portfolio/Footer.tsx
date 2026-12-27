import { connect, contact, profile, ui } from "@/content/portfolio";
import { Blocks, useNarrow } from "./blocks/Blocks";
import { BLOCK_COUNTS, line } from "./blocks/shapes";
import { Reveal } from "./parts";

export function Footer() {
  const narrow = useNarrow();
  const links = [
    { label: "GitHub", href: contact.github },
    { label: "Instagram", href: contact.instagram },
    { label: "WhatsApp", href: contact.whatsapp },
    { label: "Email", href: contact.email ? `mailto:${contact.email}` : "" },
  ].filter((link) => link.href);

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[100rem] px-5 pb-10 pt-20 md:px-12 md:pt-28">
        <Reveal>
          <p className="display max-w-3xl text-3xl italic leading-tight md:text-5xl">
            {connect.closing[0]}
          </p>
          <Blocks
            className="relative h-20 w-full max-w-3xl md:h-24"
            layout={line(narrow ? BLOCK_COUNTS.footer.narrow : BLOCK_COUNTS.footer.wide)}
            assembleOnView
            duration={2}
            spread={[1, 0.9, 3]}
            fit={[0.97, 0.6]}
          />
          <p className="text-base text-muted-foreground md:text-lg">{connect.closing[1]}</p>
        </Reveal>
        <p
          aria-hidden="true"
          className="display mt-16 select-none text-[clamp(4.5rem,26vw,9rem)] text-foreground/90 md:text-[clamp(6rem,13.5vw,15rem)]"
        >
          <span className="block md:inline">{profile.firstName} </span>
          <span className="block italic md:inline">{profile.lastName}</span>
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-border pt-6">
          <p className="eyebrow text-muted-foreground">{profile.brandLine}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="eyebrow inline-block py-3 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="eyebrow inline-block py-3 underline-offset-4 hover:underline">
            {ui.backToTop} ↑
          </a>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{ui.footerNote}</p>
      </div>
    </footer>
  );
}
