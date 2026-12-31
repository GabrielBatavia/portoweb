"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const BUST_MODEL_URL = "/assets/character/gabriel-bust.glb";

type Portrait3DCanvasProps = {
  /** 0 = pure 2D portrait, 1 = pure 3D bust */
  morph: number;
  active: boolean;
  onStatusChange?: (status: "loading" | "ready" | "error") => void;
  className?: string;
};

/**
 * Renders Gabriel's PBR 3D bust (`gabriel-bust.glb`) aligned to the same
 * framing as `neural-idle.webp`, smoothly rotating ~15° across hero scroll
 * with gentle mouse parallax. Disposes GPU resources cleanly on unmount.
 */
export default function Portrait3DCanvas({
  morph,
  active,
  onStatusChange,
  className,
}: Portrait3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const morphRef = useRef(morph);
  const activeRef = useRef(active);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  morphRef.current = morph;
  activeRef.current = active;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    let modelGroup: import("three").Group | null = null;
    let scene: import("three").Scene | null = null;
    let camera: import("three").PerspectiveCamera | null = null;
    let resizeObserver: ResizeObserver | null = null;
    const onContextLost = (event: Event) => {
      event.preventDefault();
      if (!disposed) onStatusChange?.("error");
    };

    const cleanup = () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
      if (scene) {
        scene.traverse((obj) => {
          const mesh = obj as import("three").Mesh;
          if (mesh.isMesh) {
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => m?.dispose());
          }
        });
      }
      renderer?.dispose();
      renderer?.domElement.remove();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - (rect.left + rect.width / 2)) / window.innerWidth) * 2;
      const ny = ((e.clientY - (rect.top + rect.height / 2)) / window.innerHeight) * 2;
      pointerRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
    };

    onStatusChange?.("loading");

    (async () => {
      try {
        const THREE = await import("three");
        const { GLTFLoader } = await import(
          "three/examples/jsm/loaders/GLTFLoader.js"
        );
        if (disposed || !containerRef.current) return;

        // Verify WebGL availability gracefully.
        const probe = document.createElement("canvas");
        const gl = probe.getContext("webgl2") || probe.getContext("webgl");
        if (!gl) {
          onStatusChange?.("error");
          return;
        }
        gl.getExtension("WEBGL_lose_context")?.loseContext();

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(
          30,
          Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
          0.1,
          20
        );
        camera.position.set(0, 0.38, 1.48);
        camera.lookAt(0, 0.34, 0);

        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(
          Math.max(1, container.clientWidth),
          Math.max(1, container.clientHeight)
        );
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.setAttribute("aria-hidden", "true");
        renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);
        container.appendChild(renderer.domElement);

        // Warm charcoal/amber studio three-point lighting matching the site palette.
        const ambient = new THREE.AmbientLight(0xfff4e0, 0.62);
        const keyLight = new THREE.DirectionalLight(0xffedd2, 2.35);
        keyLight.position.set(1.6, 1.9, 2.2);
        const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.45);
        fillLight.position.set(-2.0, 0.8, 1.2);
        const amberRim = new THREE.DirectionalLight(0xf59e0b, 2.1);
        amberRim.position.set(-1.3, 1.1, -1.6);
        const warmUnder = new THREE.PointLight(0xf59e0b, 0.55, 3);
        warmUnder.position.set(0.4, 0.05, 0.8);
        scene.add(ambient, keyLight, fillLight, amberRim, warmUnder);

        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(BUST_MODEL_URL);
        if (disposed) return;

        modelGroup = new THREE.Group();
        const bust = gltf.scene;

        const box = new THREE.Box3().setFromObject(bust);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const scale = size.y > 0 ? 0.78 / size.y : 1;
        bust.scale.setScalar(scale);
        bust.position.set(-center.x * scale, -box.min.y * scale - 0.04, -center.z * scale);
        modelGroup.add(bust);
        scene.add(modelGroup);

        const handleResize = () => {
          if (!renderer || !camera || !containerRef.current) return;
          const w = Math.max(1, containerRef.current.clientWidth);
          const h = Math.max(1, containerRef.current.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        setReady(true);
        onStatusChange?.("ready");

        let smoothedMorph = morphRef.current;
        let smoothedX = 0;
        let smoothedY = 0;
        let elapsed = 0;
        let last = performance.now();

        const renderLoop = (now: number) => {
          if (disposed) return;
          rafId = requestAnimationFrame(renderLoop);
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;

          if (!activeRef.current || document.hidden) return;
          const m = morphRef.current;
          if (m <= 0.005 && smoothedMorph <= 0.005) return;

          elapsed += dt;
          smoothedMorph += (m - smoothedMorph) * Math.min(1, dt * 8);
          smoothedX += (pointerRef.current.x - smoothedX) * Math.min(1, dt * 5);
          smoothedY += (pointerRef.current.y - smoothedY) * Math.min(1, dt * 5);

          if (modelGroup && renderer && scene && camera) {
            // Subtle 15 deg scroll orbit + breathing + pointer tilt.
            const scrollYaw = (smoothedMorph - 0.35) * ((18 * Math.PI) / 180);
            modelGroup.rotation.y =
              scrollYaw + smoothedX * 0.14 + Math.sin(elapsed * 0.7) * 0.025;
            modelGroup.rotation.x = smoothedY * 0.06 + (smoothedMorph - 0.5) * -0.05;
            modelGroup.position.y = Math.sin(elapsed * 1.1) * 0.008;
            renderer.render(scene, camera);
          }
        };

        rafId = requestAnimationFrame(renderLoop);
      } catch {
        if (!disposed) onStatusChange?.("error");
      }
    })();

    return cleanup;
  }, [onStatusChange]);

  const opacity = ready ? Math.max(0, Math.min(1, morph)) : 0;

  return (
    <div
      ref={containerRef}
      data-testid="portrait-3d-canvas"
      data-ready={ready ? "true" : "false"}
      className={cn(
        "pointer-events-none absolute inset-0 transition-opacity duration-300",
        className
      )}
      style={{
        opacity,
        transform: `scale(${0.96 + opacity * 0.04})`,
      }}
    />
  );
}
