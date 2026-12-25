import { describe, expect, it } from "vitest";

import { BLOCK_COUNTS, line, monogram, sectionShape } from "@/components/portfolio/blocks/shapes";
import { sections } from "@/content/portfolio";

describe("Block shapes", () => {
  it("uses about 150 blocks for the initials, and fewer on phones", () => {
    expect(monogram(BLOCK_COUNTS.hero.wide).points).toHaveLength(152);
    expect(BLOCK_COUNTS.hero.narrow).toBeLessThan(BLOCK_COUNTS.hero.wide);
    expect(monogram(BLOCK_COUNTS.hero.narrow).points).toHaveLength(BLOCK_COUNTS.hero.narrow);
  });

  it("gives each of the nine sections its own complete shape", () => {
    expect(sections).toHaveLength(9);
    const seen = new Set<string>();
    for (const section of sections) {
      const shape = sectionShape(section.id);
      expect(shape.points).toHaveLength(BLOCK_COUNTS.row);
      expect(shape.points.flat().every(Number.isFinite)).toBe(true);
      seen.add(JSON.stringify(shape.points));
    }
    expect(seen.size).toBe(9);
  });

  it("settles the footer blocks into one straight line", () => {
    const shape = line(BLOCK_COUNTS.footer.wide);
    expect(shape.points.every(([, y, z]) => y === 0 && z === 0)).toBe(true);
  });
});
