import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";
import type { PortfolioSearch } from "@/components/portfolio/Layer";
import { isSectionId, site } from "@/content/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  // `open` is the section shown full screen; `project` the project opened inside Projects.
  validateSearch: (search: Record<string, unknown>): PortfolioSearch => {
    const open = search["open"];
    const project = search["project"];
    if (!isSectionId(open)) return {};
    return open === "projects" && typeof project === "string" && project
      ? { open, project }
      : { open };
  },
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  return <Portfolio {...search} />;
}
