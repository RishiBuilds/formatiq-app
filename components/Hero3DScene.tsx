"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type BlockSpec = {
  id: string;
  plain: string;
  styled: string;
  lightColor: string;
  darkColor: string;
  position: [number, number, number];
  size: number;
  baseRot: [number, number, number];
  phase: number;
  desktopOnly?: boolean;
};

const BLOCK_SPECS: BlockSpec[] = [
  {
    id: "bold-a",
    plain: "B",
    styled: "𝗕",
    lightColor: "#ffd60a",
    darkColor: "#ffd60a",
    position: [-5.6, 1.35, -0.5],
    size: 1.05,
    baseRot: [0.18, 0.35, -0.08],
    phase: 0,
  },
  {
    id: "italic-i",
    plain: "i",
    styled: "𝘪",
    lightColor: "#ff5ca8",
    darkColor: "#ff5ca8",
    position: [5.5, 1.2, -0.7],
    size: 0.98,
    baseRot: [-0.14, -0.4, 0.08],
    phase: 1.4,
  },
  {
    id: "underline-u",
    plain: "U",
    styled: "U̲",
    lightColor: "#35d07f",
    darkColor: "#35d07f",
    position: [-5.9, -1.2, -1.1],
    size: 0.9,
    baseRot: [0.1, 0.28, 0.06],
    phase: 2.8,
    desktopOnly: true,
  },
  {
    id: "bullet",
    plain: "-",
    styled: "•",
    lightColor: "#2f5bff",
    darkColor: "#2f5bff",
    position: [5.85, -1.25, -1.0],
    size: 0.92,
    baseRot: [-0.16, -0.32, -0.06],
    phase: 4.1,
    desktopOnly: true,
  },
];

function makeGlyphTexture(
  glyph: string,
  bgHex: string,
  fgHex: string,
  borderHex: string,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 18;
    ctx.strokeRect(9, 9, 238, 238);

    ctx.fillStyle = fgHex;
    ctx.font =
      '800 132px system-ui, -apple-system, "Segoe UI Symbol", "Apple Symbols", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(glyph, 128, 134);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

type PointerState = { x: number; y: number };

function MorphBlock({
  spec,
  isDark,
  pointerRef,
}: {
  spec: BlockSpec;
  isDark: boolean;
  pointerRef: React.MutableRefObject<PointerState>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const bgHex = isDark ? spec.darkColor : spec.lightColor;
  const fgHex = bgHex === "#2f5bff" ? "#ffffff" : "#000000";
  const borderHex = isDark ? "#fffdf5" : "#000000";

  const resources = useMemo(() => {
    const geometry = new THREE.BoxGeometry(spec.size, spec.size, spec.size);
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({ color: borderHex });

    const sideMaterial = new THREE.MeshStandardMaterial({
      color: bgHex,
      roughness: 0.55,
      metalness: 0.05,
    });
    const plainTex = makeGlyphTexture(spec.plain, bgHex, fgHex, borderHex);
    const styledTex = makeGlyphTexture(spec.styled, bgHex, fgHex, borderHex);
    const frontMaterial = new THREE.MeshStandardMaterial({
      map: plainTex,
      roughness: 0.45,
      metalness: 0.05,
    });
    const backMaterial = new THREE.MeshStandardMaterial({
      map: styledTex,
      roughness: 0.45,
      metalness: 0.05,
    });

    const materials = [
      sideMaterial, 
      sideMaterial,
      sideMaterial, 
      sideMaterial, 
      frontMaterial, 
      backMaterial, 
    ];

    return {
      geometry,
      edges,
      lineMaterial,
      plainTex,
      styledTex,
      sideMaterial,
      frontMaterial,
      backMaterial,
      materials,
    };
  }, [spec.size, spec.plain, spec.styled, bgHex, fgHex, borderHex]);

  useEffect(() => {
    return () => {
      resources.plainTex.dispose();
      resources.styledTex.dispose();
      resources.sideMaterial.dispose();
      resources.frontMaterial.dispose();
      resources.backMaterial.dispose();
      resources.lineMaterial.dispose();
      resources.edges.dispose();
      resources.geometry.dispose();
    };
  }, [resources]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const cycle = (Math.sin(t * 0.55 + spec.phase) + 1) * 0.5;
    const targetFlipY = cycle > 0.52 ? Math.PI : 0;

    const targetRotX = spec.baseRot[0] + pointerRef.current.y * 0.22 + Math.sin(t * 0.8 + spec.phase) * 0.08;
    const targetRotY = spec.baseRot[1] + targetFlipY + pointerRef.current.x * 0.28;
    const targetY = spec.position[1] + Math.sin(t * 0.9 + spec.phase) * 0.14;

    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetRotX, 1 - Math.exp(-5 * dt));
    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetRotY, 1 - Math.exp(-4.2 * dt));
    mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 1 - Math.exp(-5 * dt));
  });

  return (
    <mesh
      ref={meshRef}
      position={spec.position}
      rotation={spec.baseRot}
      geometry={resources.geometry}
      material={resources.materials}
    >
      <lineSegments geometry={resources.edges} material={resources.lineMaterial} />
    </mesh>
  );
}

type Hero3DSceneProps = {
  isDark: boolean;
  isActive: boolean;
  isLargeDesktop: boolean;
};

export default function Hero3DScene({
  isDark,
  isActive,
  isLargeDesktop,
}: Hero3DSceneProps) {
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.x = (event.clientX / w - 0.5) * 2;
      pointerRef.current.y = (event.clientY / h - 0.5) * 2;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const specs = useMemo(
    () => (isLargeDesktop ? BLOCK_SPECS : BLOCK_SPECS.filter((b) => !b.desktopOnly)),
    [isLargeDesktop],
  );

  if (contextLost) return null;

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isActive ? "always" : "never"}
      camera={{ position: [0, 0, 7.6], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const onLost = (event: Event) => {
          event.preventDefault();
          setContextLost(true);
        };
        canvas.addEventListener("webglcontextlost", onLost, { once: true });
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={isDark ? 0.95 : 1.05} />
      <directionalLight position={[4, 6, 6]} intensity={0.9} />
      <directionalLight position={[-5, -3, 4]} intensity={0.45} />
      {specs.map((spec) => (
        <MorphBlock
          key={spec.id}
          spec={spec}
          isDark={isDark}
          pointerRef={pointerRef}
        />
      ))}
    </Canvas>
  );
}
