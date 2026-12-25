import type { Layout } from "./shapes";

/** A flat drawing of the assembled blocks, shown when 3D is unavailable or motion is reduced. */
export function BlocksStill({
  layout,
  fit,
  offset = [0, 0],
}: {
  layout: Layout;
  fit: readonly [number, number];
  offset?: readonly [number, number];
}) {
  const s = layout.size;
  const pad = s * 2;
  const w = layout.width + pad * 2;
  const h = layout.height + pad * 2;
  return (
    <svg
      viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`}
      preserveAspectRatio="xMidYMid meet"
      className="absolute text-foreground"
      style={{
        width: `${fit[0] * 100}%`,
        height: `${fit[1] * 100}%`,
        left: `${(0.5 + offset[0] - fit[0] / 2) * 100}%`,
        top: `${(0.5 - offset[1] - fit[1] / 2) * 100}%`,
      }}
    >
      {layout.points.map(([x, y, z], index) => {
        const glass = index % 5 >= 3;
        return (
          <rect
            key={index}
            x={x + z * 0.35 - s / 2}
            y={-y - z * 0.25 - s / 2}
            width={s}
            height={s}
            rx={s * 0.12}
            fill={glass ? "none" : "currentColor"}
            stroke="currentColor"
            strokeWidth={s * 0.06}
            opacity={glass ? 0.4 : 0.22}
          />
        );
      })}
    </svg>
  );
}
