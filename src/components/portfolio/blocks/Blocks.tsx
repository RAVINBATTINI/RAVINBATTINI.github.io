import { useHydrated } from "@tanstack/react-router";
import { useReducedMotion } from "motion/react";
import {
  Component,
  createContext,
  lazy,
  Suspense,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { BlocksStill } from "./BlocksStill";
import type { Layout } from "./shapes";

// The 3D code is only downloaded in the browser, and only once a scene is about to be seen.
const BlockScene = lazy(() => import("./BlockScene"));

export type BlockOptions = {
  layout: Layout;
  /** True once the blocks should come together; false sends them apart again. */
  assembled: boolean;
  /** Seconds the blocks take to come together. */
  duration?: number;
  /** How far the blocks scatter: fractions of the width and height, then depth. */
  spread: readonly [number, number, number];
  /** The share of the width and height the finished shape may fill. */
  fit: readonly [number, number];
  /** Where the shape sits, as a fraction of the width and height from the centre. */
  offset?: readonly [number, number];
  /** Resting angle of the shape, in radians. */
  rotation?: readonly [number, number];
  /** Lean towards the mouse, or a dragging finger. */
  tilt?: boolean;
  /** Slow turn, in radians a second. */
  spin?: number;
  /** Drift apart as the page scrolls. */
  scrollDrift?: boolean;
  /** Move the camera into the shape. */
  dive?: boolean;
};

/** True while a full-screen section covers the page, so hidden scenes stop drawing. */
export const BlocksCovered = createContext(false);

let webgl: boolean | undefined;
function hasWebGL() {
  if (webgl === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webgl = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onError();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** True on phone-sized screens. Only read by parts that render after the page has loaded. */
export function useNarrow() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia("(max-width: 767px)");
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
}

type BlocksProps = Omit<BlockOptions, "assembled"> & {
  assembled?: boolean;
  /** Bring the blocks together whenever most of the scene is on screen. */
  assembleOnView?: boolean;
  className?: string;
};

/**
 * A field of floating blocks that gather into a shape.
 * The className must position it (relative or absolute).
 * Falls back to a still drawing without WebGL or when motion is reduced.
 */
export function Blocks({ assembled = true, assembleOnView = false, className = "", ...options }: BlocksProps) {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const covered = useContext(BlocksCovered);
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [inFull, setInFull] = useState(false);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => setSupported(hasWebGL()), []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setNear(true);
      },
      { rootMargin: "500px 0px" },
    );
    const onScreen = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setVisible(entry.isIntersecting);
        setInFull(entry.intersectionRatio >= 0.6);
      },
      { threshold: [0, 0.6] },
    );
    nearby.observe(el);
    onScreen.observe(el);
    return () => {
      nearby.disconnect();
      onScreen.disconnect();
    };
  }, []);

  const still = Boolean(reduce) || supported === false || failed;

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      {hydrated && still && (
        <BlocksStill
          layout={options.layout}
          fit={options.fit}
          {...(options.offset ? { offset: options.offset } : {})}
        />
      )}
      {hydrated && !still && supported && near && (
        <Boundary onError={() => setFailed(true)}>
          <Suspense fallback={null}>
            <BlockScene
              options={{ ...options, assembled: assembleOnView ? inFull : assembled }}
              running={visible && !covered}
              onFail={() => setFailed(true)}
              onReady={() => ref.current?.setAttribute("data-scene-ready", "")}
            />
          </Suspense>
        </Boundary>
      )}
    </div>
  );
}
