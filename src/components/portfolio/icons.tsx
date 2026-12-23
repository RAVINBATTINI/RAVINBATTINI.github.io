import type { SVGProps } from "react";
import type { SectionId } from "@/content/portfolio";

type IconProps = SVGProps<SVGSVGElement>;

export function GithubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function WhatsappIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.2c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.46Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3 7 9 6.5L21 7" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/** A small line drawing for each section, so no two cards look alike. */
export function SectionGlyph({ id, className }: { id: SectionId; className?: string }) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    "aria-hidden": true,
    className,
  };
  switch (id) {
    case "about":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="28" />
          <circle cx="32" cy="32" r="18" />
          <circle cx="32" cy="32" r="8" />
          <circle cx="32" cy="32" r="1.5" fill="currentColor" />
        </svg>
      );
    case "education":
      return (
        <svg {...common}>
          <path d="M4 58h14V44h14V30h14V16h14" />
          <circle cx="60" cy="16" r="2" fill="currentColor" />
        </svg>
      );
    case "projects":
      return (
        <svg {...common}>
          <rect x="6" y="18" width="34" height="34" />
          <rect x="24" y="8" width="34" height="34" />
        </svg>
      );
    case "skills":
      return (
        <svg {...common}>
          <path d="M4 58h56M10 58V40h12v18M26 58V26h12v32M42 58V12h12v46" />
        </svg>
      );
    case "exploring":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="26" strokeDasharray="3 5" />
          <path d="M32 18v28M18 32h28" />
        </svg>
      );
    case "beyond":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="26" />
          <ellipse cx="32" cy="32" rx="11" ry="26" />
          <path d="M6 32h52M10 19h44M10 45h44" />
        </svg>
      );
    case "vision":
      return (
        <svg {...common}>
          <path d="M2 46h60" />
          <path d="M12 46a20 20 0 0 1 40 0" />
          <path d="M32 6v10M10 16l6 7M54 16l-6 7" />
        </svg>
      );
    case "drive":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="26" />
          <path d="m42 22-6 14-14 6 6-14z" />
        </svg>
      );
    case "connect":
      return (
        <svg {...common}>
          <circle cx="23" cy="32" r="17" />
          <circle cx="41" cy="32" r="17" />
        </svg>
      );
  }
}
