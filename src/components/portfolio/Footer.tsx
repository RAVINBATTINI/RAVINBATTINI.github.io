import { connect, contact, profile, ui } from "@/content/portfolio";
import { Reveal } from "./parts";

export function Footer() {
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
          <p className="mt-4 text-base text-muted-foreground md:text-lg">{connect.closing[1]}</p>
        </Reveal>
        <Reveal>
          <p
            aria-hidden="true"
            className="display mt-16 select-none text-[clamp(4.5rem,26vw,9rem)] text-foreground/90 md:text-[clamp(6rem,13.5vw,15rem)]"
          >
            <span className="block md:inline">{profile.firstName} </span>
            <span className="block italic md:inline">{profile.lastName}</span>
          </p>
        </Reveal>
        <Reveal>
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
        </Reveal>
      </div>
    </footer>
  );
}
