import { profile } from "@/content/portfolio";

/**
 * The opening runs in CSS from the first paint, so it never waits for scripts and always
 * ends with the page visible. Seconds from page load; everything has settled before 2s.
 */
export const OPENING = {
  portrait: 1,
  headline: 0.95,
  headlineStep: 0.12,
  header: 1.3,
  role: 1.38,
  line: 1.45,
  text: 1.52,
  buttons: 1.6,
} as const;

export const after = (seconds: number) => ({ animationDelay: `${seconds}s` });

/** A curtain that spells out the name, then lifts off the page. */
export function Intro() {
  return (
    <div
      aria-hidden="true"
      className="intro-curtain pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-background"
    >
      <div className="px-6 text-center">
        <p className="display overflow-hidden text-[clamp(2.75rem,11vw,8rem)] italic">
          {Array.from(profile.name).map((letter, index) => (
            <span
              key={index}
              className="intro-rise inline-block"
              style={after(0.05 + index * 0.02)}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </p>
        <span
          className="intro-line mx-auto mt-6 block h-px w-40 origin-left bg-foreground/40"
          style={after(0.15)}
        />
        <p className="eyebrow intro-fade mt-6 text-muted-foreground" style={after(0.25)}>
          {profile.brandLine}
        </p>
      </div>
    </div>
  );
}
