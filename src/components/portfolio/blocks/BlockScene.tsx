import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Color,
  MathUtils,
  Object3D,
  PMREMGenerator,
  SRGBColorSpace,
  type Group,
  type InstancedMesh,
  type PerspectiveCamera,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { BlockOptions } from "./Blocks";

const CAMERA_Z = 9;
const FOV = 32;
/** How close the camera comes when a section opens, as a share of its resting distance. */
const DIVE = 0.12;
const ZERO = [0, 0] as const;

/** Small repeatable random source, so every visit scatters the blocks the same way. */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const isGlass = (index: number) => index % 5 >= 3;
const isAccent = (index: number) => index % 23 === 7;

type Palette = { metal: Color; glass: Color; accent: Color };

/** Reads the site's colour tokens, which three.js cannot parse itself. */
function readPalette(): Palette {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const styles = getComputedStyle(document.documentElement);
  const read = (token: string) => {
    const color = new Color(0x888888);
    if (!ctx) return color;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#888888";
    ctx.fillStyle = styles.getPropertyValue(token).trim();
    ctx.fillRect(0, 0, 1, 1);
    const [r = 136, g = 136, b = 136] = ctx.getImageData(0, 0, 1, 1).data;
    return color.setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
  };
  return { metal: read("--block-metal"), glass: read("--block-glass"), accent: read("--brand") };
}

function usePalette() {
  const [palette, setPalette] = useState(readPalette);
  useEffect(() => {
    const observer = new MutationObserver(() => setPalette(readPalette()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return palette;
}

/** Soft studio light for the metal to reflect, built in code so nothing is downloaded. */
function Lighting() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    room.dispose();
    pmrem.dispose();
    return () => {
      scene.environment = null;
      target.dispose();
    };
  }, [gl, scene]);
  return <directionalLight position={[3, 5, 6]} intensity={1.4} />;
}

function Field({ options, onReady }: { options: BlockOptions; onReady: () => void }) {
  const {
    layout,
    assembled,
    duration = 2,
    spread,
    fit,
    offset = ZERO,
    rotation = ZERO,
    tilt = false,
    spin = 0,
    scrollDrift = false,
    dive = false,
  } = options;
  const count = layout.points.length;
  const glassCount = Math.floor(count / 5) * 2 + Math.max(0, (count % 5) - 3);
  const metalCount = count - glassCount;

  const palette = usePalette();
  const group = useRef<Group>(null);
  const metal = useRef<InstancedMesh>(null);
  const glass = useRef<InstancedMesh>(null);
  const progress = useRef(0);
  const turn = useRef(0);
  const ready = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });

  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 2, 0.1), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const dummy = useMemo(() => new Object3D(), []);

  // Per-block constants: where it starts, how it is turned, when it sets off.
  const seeds = useMemo(() => {
    const random = seeded(count * 7919 + 13);
    const data = new Float32Array(count * 9);
    for (let i = 0; i < count * 9; i++) data[i] = random();
    return data;
  }, [count]);

  // Where each block currently belongs; eases towards the layout so shapes morph.
  const current = useMemo(() => {
    const data = new Float32Array(count * 3);
    layout.points.forEach(([x, y, z], i) => data.set([x, y, z], i * 3));
    return data;
    // Only rebuilt when the number of blocks changes; later layouts are eased into.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  useLayoutEffect(() => {
    const mesh = metal.current;
    if (!mesh) return;
    let slot = 0;
    for (let i = 0; i < count; i++) {
      if (isGlass(i)) continue;
      mesh.setColorAt(slot++, isAccent(i) ? palette.accent : palette.metal);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count, palette]);

  useEffect(() => {
    if (!tilt) return;
    const set = (x: number, y: number) => {
      pointer.current.x = MathUtils.clamp((x / window.innerWidth) * 2 - 1, -1, 1);
      pointer.current.y = MathUtils.clamp((y / window.innerHeight) * 2 - 1, -1, 1);
    };
    const onMouse = (event: PointerEvent) => {
      if (event.pointerType === "mouse") set(event.clientX, event.clientY);
    };
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) set(touch.clientX, touch.clientY);
    };
    const onRelease = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    window.addEventListener("pointermove", onMouse, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onRelease, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMouse);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onRelease);
    };
  }, [tilt]);

  useFrame((state, delta) => {
    const g = group.current;
    const metalMesh = metal.current;
    const glassMesh = glass.current;
    if (!g || !metalMesh || !glassMesh) return;
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    progress.current = MathUtils.clamp(
      progress.current + ((assembled ? 1 : -1) * dt) / duration,
      0,
      1,
    );
    const gather = progress.current;

    const camera = state.camera as PerspectiveCamera;
    const viewHeight = 2 * Math.tan(MathUtils.degToRad(FOV) / 2) * CAMERA_Z;
    const viewWidth = viewHeight * (state.size.width / Math.max(state.size.height, 1));
    const scale = Math.min(
      (viewWidth * fit[0]) / layout.width,
      (viewHeight * fit[1]) / layout.height,
    );
    g.position.set(offset[0] * viewWidth, offset[1] * viewHeight, 0);
    g.scale.setScalar(scale);

    const ease = 1 - Math.exp(-dt * 4);
    turn.current += spin * dt;
    const targetY = rotation[1] + turn.current + (tilt ? pointer.current.x * 0.4 : 0);
    const targetX = rotation[0] + (tilt ? pointer.current.y * 0.25 : 0);
    g.rotation.y += (targetY - g.rotation.y) * ease;
    g.rotation.x += (targetX - g.rotation.x) * ease;

    camera.position.z +=
      ((dive ? CAMERA_Z * DIVE : CAMERA_Z) - camera.position.z) * (1 - Math.exp(-dt * 3.2));

    const drift = scrollDrift
      ? MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1)
      : 0;
    const scatterX = (spread[0] * viewWidth) / 2 / scale;
    const scatterY = (spread[1] * viewHeight) / 2 / scale;
    const scatterZ = spread[2] / scale;

    let metalSlot = 0;
    let glassSlot = 0;
    for (let i = 0; i < count; i++) {
      const s = i * 9;
      const delay = seeds[s + 6] ?? 0;
      const phase = (seeds[s + 7] ?? 0) * Math.PI * 2;
      const point = layout.points[i];
      const follow = 1 - Math.exp(-dt * (3 + delay * 4));
      for (let axis = 0; axis < 3; axis++) {
        const at = current[i * 3 + axis] ?? 0;
        current[i * 3 + axis] = at + ((point?.[axis] ?? 0) - at) * follow;
      }

      // Each block sets off a little after the last, then eases into place.
      let p = MathUtils.clamp((gather - delay * 0.4) / 0.6, 0, 1);
      p = 1 - (1 - p) ** 3;
      if (drift > 0) p *= 1 - 0.9 * MathUtils.smoothstep(drift * 1.5 - delay * 0.5, 0, 1);
      const loose = 1 - p;

      const bob = Math.sin(time * 0.7 + phase) * layout.size;
      dummy.position.set(
        MathUtils.lerp(((seeds[s] ?? 0.5) * 2 - 1) * scatterX, current[i * 3] ?? 0, p),
        MathUtils.lerp(((seeds[s + 1] ?? 0.5) * 2 - 1) * scatterY, current[i * 3 + 1] ?? 0, p) +
          bob * 0.12,
        MathUtils.lerp(((seeds[s + 2] ?? 0.5) * 2 - 1) * scatterZ, current[i * 3 + 2] ?? 0, p) +
          bob * 0.3,
      );
      dummy.rotation.set(
        ((seeds[s + 3] ?? 0) * 6 + time * 0.12) * loose,
        ((seeds[s + 4] ?? 0) * 6 + time * 0.1) * loose,
        (seeds[s + 5] ?? 0) * 6 * loose,
      );
      dummy.scale.setScalar(layout.size * (0.78 + (seeds[s + 8] ?? 0) * 0.22));
      dummy.updateMatrix();
      if (isGlass(i)) glassMesh.setMatrixAt(glassSlot++, dummy.matrix);
      else metalMesh.setMatrixAt(metalSlot++, dummy.matrix);
    }
    metalMesh.instanceMatrix.needsUpdate = true;
    glassMesh.instanceMatrix.needsUpdate = true;

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={group}>
      <instancedMesh
        key={`metal-${metalCount}`}
        ref={metal}
        args={[geometry, undefined, metalCount]}
        frustumCulled={false}
      >
        <meshStandardMaterial metalness={1} roughness={0.32} envMapIntensity={0.9} />
      </instancedMesh>
      <instancedMesh
        key={`glass-${glassCount}`}
        ref={glass}
        args={[geometry, undefined, glassCount]}
        frustumCulled={false}
      >
        <meshStandardMaterial
          color={palette.glass}
          metalness={0.1}
          roughness={0.55}
          transparent
          opacity={0.38}
          depthWrite={false}
          envMapIntensity={0.7}
        />
      </instancedMesh>
    </group>
  );
}

export default function BlockScene({
  options,
  running,
  onFail,
  onReady,
}: {
  options: BlockOptions;
  /** False while the scene is off screen or covered: nothing is drawn. */
  running: boolean;
  onFail: () => void;
  onReady: () => void;
}) {
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, CAMERA_Z], fov: FOV, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail)}
    >
      <Lighting />
      <Field options={options} onReady={onReady} />
    </Canvas>
  );
}
