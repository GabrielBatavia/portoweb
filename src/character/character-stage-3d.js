const MODEL_URL = "/assets/character/gabriel-bust.glb";

const STATE_LIGHTING = {
  idle: { key: 2.2, rim: 1.65, rimColor: 0xf59e0b, ambient: 0.85 },
  greeting: { key: 2.35, rim: 1.9, rimColor: 0xfbbf24, ambient: 0.9 },
  listening: { key: 2.3, rim: 2.0, rimColor: 0xfbbf24, ambient: 0.9 },
  thinking: { key: 1.95, rim: 2.35, rimColor: 0xf59e0b, ambient: 0.8 },
  speaking: { key: 2.45, rim: 2.3, rimColor: 0xfbbf24, ambient: 0.95 },
  error: { key: 1.85, rim: 1.95, rimColor: 0xf87171, ambient: 0.78 },
};

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function hasWebGLSupport() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (probe.getContext("webgl2") || probe.getContext("webgl") || probe.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

export class CharacterStage3D {
  constructor({ heroSection, wrap, modeBadge, progressBar, chatInput, transcript }) {
    this.heroSection = heroSection;
    this.wrap = wrap;
    this.modeBadge = modeBadge;
    this.progressBar = progressBar;
    this.chatInput = chatInput;
    this.transcript = transcript;

    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.finePointer = window.matchMedia("(pointer: fine)");
    this.desktopMq = window.matchMedia("(min-width: 961px)");

    this.canvas = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.modelPivot = null;
    this.keyLight = null;
    this.rimLight = null;
    this.ambientLight = null;

    this.state = "greeting";
    this.progress = 0;
    this.targetYaw = 0;
    this.currentYaw = 0;
    this.pointerYaw = 0;
    this.pointerPitch = 0;

    this.ready = false;
    this.loading = false;
    this.failed = false;
    this.disabledReason = "";
    this.inView = true;
    this.rafId = 0;
    this.destroyed = false;
    this.lastRenderTime = 0;

    this.onScroll = this.onScroll.bind(this);
    this.onResize = this.onResize.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.renderFrame = this.renderFrame.bind(this);
  }

  init() {
    if (!this.wrap || !this.heroSection) return;

    if (this.reduceMotion.matches) {
      this.disabledReason = "reduced-motion";
      this.updateHud();
      return;
    }

    if (!hasWebGLSupport()) {
      this.disabledReason = "no-webgl";
      this.updateHud();
      return;
    }

    window.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onResize, { passive: true });
    if (this.finePointer.matches) {
      window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        this.inView = Boolean(entry?.isIntersecting);
        if (this.inView && this.ready && this.progress > 0.005) {
          this.startLoop();
        } else if (!this.inView) {
          this.stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    this.observer.observe(this.wrap);

    const scheduleLoad = () => {
      if (!this.destroyed) this.loadThreeAndModel();
    };
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(scheduleLoad, { timeout: 900 });
    } else {
      window.setTimeout(scheduleLoad, 220);
    }

    this.onScroll();
  }

  async loadThreeAndModel() {
    if (this.loading || this.ready || this.failed || this.destroyed) return;
    this.loading = true;

    try {
      const [THREE, { GLTFLoader }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
      ]);
      if (this.destroyed) return;

      const canvas = document.createElement("canvas");
      canvas.id = "character-3d-canvas";
      canvas.className = "character-3d-canvas";
      canvas.setAttribute("aria-hidden", "true");
      this.wrap.append(canvas);
      this.canvas = canvas;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      this.renderer = renderer;

      const scene = new THREE.Scene();
      this.scene = scene;

      const rect = this.wrap.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);

      const camera = new THREE.PerspectiveCamera(27, width / height, 0.1, 25);
      camera.position.set(0, 0.4, 1.85);
      camera.lookAt(0, 0.37, 0);
      this.camera = camera;

      const ambient = new THREE.AmbientLight(0xfff4e2, 0.85);
      const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.2);
      keyLight.position.set(1.2, 1.8, 2.4);
      const fillLight = new THREE.DirectionalLight(0xd9d2c5, 0.55);
      fillLight.position.set(-1.6, 0.8, 1.2);
      const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.75);
      rimLight.position.set(-1.5, 1.3, -1.7);

      scene.add(ambient, keyLight, fillLight, rimLight);
      this.ambientLight = ambient;
      this.keyLight = keyLight;
      this.rimLight = rimLight;

      const loader = new GLTFLoader();
      const gltf = await loader.loadAsync(MODEL_URL);
      if (this.destroyed) return;

      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      // Normalize framing so head-to-chest bust aligns cleanly with neural-idle.webp.
      const pivot = new THREE.Group();
      if (size.y > 1.2) {
        // Fallback if full-body model is loaded: frame upper torso & head.
        model.position.set(-center.x, -(box.max.y - 0.36), -center.z);
        camera.position.set(0, 0.03, 1.72);
        camera.lookAt(0, 0.03, 0);
      } else {
        model.position.set(-center.x, -center.y, -center.z);
        const fitDist = Math.max(size.y, size.x * 1.1) / (2 * Math.tan((camera.fov * Math.PI) / 360));
        camera.position.set(0, -0.01, fitDist * 1.16);
        camera.lookAt(0, -0.02, 0);
      }

      model.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) {
          if (mat.name?.toLowerCase().includes("blazer") || obj.name?.toLowerCase().includes("blazer")) {
            mat.roughness = Math.max(mat.roughness ?? 0.6, 0.68);
            mat.metalness = Math.min(mat.metalness ?? 0.1, 0.08);
          }
        }
      });

      pivot.add(model);
      scene.add(pivot);
      this.modelPivot = pivot;

      this.applyStateLighting(0);
      renderer.render(scene, camera);

      this.ready = true;
      this.wrap.dataset.threeReady = "true";
      this.updateVisualBlend();
      if (this.inView && this.progress > 0.005) {
        this.startLoop();
      }
    } catch {
      this.failed = true;
      this.disabledReason = "asset-load-failed";
      this.cleanupRenderer();
      this.updateVisualBlend();
    } finally {
      this.loading = false;
    }
  }

  isMobileInputActive() {
    if (this.desktopMq.matches) return false;
    return document.activeElement === this.chatInput;
  }

  computeScrollProgress() {
    if (!this.heroSection) return 0;
    const rect = this.heroSection.getBoundingClientRect();
    const scrolled = Math.max(0, -rect.top);

    if (this.desktopMq.matches) {
      const runway = Math.max(220, this.heroSection.offsetHeight - window.innerHeight);
      // Transition window sits in 15% - 45% of hero scroll runway.
      const start = runway * 0.15;
      const end = Math.max(start + 140, runway * 0.45);
      return clamp01((scrolled - start) / (end - start));
    }

    const mobileSpan = Math.max(180, Math.min(340, rect.height * 0.45));
    const start = mobileSpan * 0.2;
    const end = mobileSpan * 0.85;
    return clamp01((scrolled - start) / (end - start));
  }

  onScroll() {
    if (this.destroyed || this.reduceMotion.matches) return;
    if (this.isMobileInputActive()) return;

    const nextProgress = this.computeScrollProgress();
    if (Math.abs(nextProgress - this.progress) < 0.001) return;

    this.progress = nextProgress;
    // Rotate up to ~15 degrees to reveal 3D depth as scroll progresses, reversing on scroll up.
    this.targetYaw = this.progress * ((15 * Math.PI) / 180);

    if (!this.ready && !this.loading && !this.failed && this.progress > 0.02) {
      this.loadThreeAndModel();
    }

    this.updateVisualBlend();

    if (this.ready && this.inView && this.progress > 0.005) {
      this.startLoop();
    }
  }

  onResize() {
    if (!this.renderer || !this.camera || !this.wrap) return;
    if (this.isMobileInputActive()) return;
    const rect = this.wrap.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    if (this.ready && this.progress > 0.005) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  onPointerMove(event) {
    if (this.reduceMotion.matches || !this.finePointer.matches) return;
    const nx = event.clientX / window.innerWidth - 0.5;
    const ny = event.clientY / window.innerHeight - 0.5;
    this.pointerYaw = nx * 0.08;
    this.pointerPitch = ny * 0.04;
  }

  setState(nextState) {
    this.state = nextState || "idle";
    if (this.ready && this.inView && this.progress > 0.005) {
      this.applyStateLighting(performance.now());
      this.renderer?.render(this.scene, this.camera);
    }
  }

  applyStateLighting(timestamp) {
    if (!this.keyLight || !this.rimLight || !this.ambientLight) return;
    const preset = STATE_LIGHTING[this.state] ?? STATE_LIGHTING.idle;
    let pulse = 0;
    if (this.state === "thinking") {
      pulse = Math.sin(timestamp * 0.005) * 0.45;
    } else if (this.state === "speaking") {
      pulse = Math.sin(timestamp * 0.009) * 0.3;
    }
    this.keyLight.intensity = preset.key + pulse * 0.25;
    this.rimLight.intensity = preset.rim + pulse;
    this.rimLight.color.setHex(preset.rimColor);
    this.ambientLight.intensity = preset.ambient;
  }

  updateVisualBlend() {
    const active3D = this.ready && !this.failed && !this.reduceMotion.matches;
    const blend = active3D ? this.progress : 0;

    this.wrap.style.setProperty("--portrait-opacity", String(1 - blend));
    this.wrap.style.setProperty("--model-opacity", String(blend));
    this.wrap.dataset.stageMode = blend > 0.48 ? "3d" : "2d";

    if (this.canvas) {
      this.canvas.style.opacity = String(blend);
    }

    this.updateHud(blend);
  }

  updateHud(blend = 0) {
    if (this.modeBadge) {
      if (this.reduceMotion.matches) {
        this.modeBadge.textContent = "2D Portrait";
      } else if (blend > 0.48) {
        this.modeBadge.textContent = "3D Bust";
      } else if (blend > 0.04) {
        this.modeBadge.textContent = "2D → 3D";
      } else {
        this.modeBadge.textContent = "2D Portrait";
      }
    }
    if (this.progressBar) {
      this.progressBar.style.transform = `scaleX(${this.reduceMotion.matches ? 0 : this.progress})`;
    }
  }

  startLoop() {
    if (this.rafId || this.destroyed || !this.ready) return;
    this.rafId = window.requestAnimationFrame(this.renderFrame);
  }

  stopLoop() {
    if (!this.rafId) return;
    window.cancelAnimationFrame(this.rafId);
    this.rafId = 0;
  }

  renderFrame(timestamp) {
    this.rafId = 0;
    if (this.destroyed || !this.ready || !this.inView) return;

    const goalYaw = this.targetYaw + this.pointerYaw * this.progress;
    const goalPitch = this.pointerPitch * this.progress;

    if (this.modelPivot) {
      this.currentYaw += (goalYaw - this.currentYaw) * 0.16;
      this.modelPivot.rotation.y = this.currentYaw;
      this.modelPivot.rotation.x += (goalPitch - this.modelPivot.rotation.x) * 0.14;
    }

    this.applyStateLighting(timestamp);
    this.renderer?.render(this.scene, this.camera);

    const settling = Math.abs(goalYaw - this.currentYaw) > 0.001;
    const animatingState = this.state === "thinking" || this.state === "speaking";
    if (this.progress > 0.005 || settling || animatingState) {
      this.rafId = window.requestAnimationFrame(this.renderFrame);
    }
  }

  getStatus() {
    return {
      ready: this.ready,
      failed: this.failed,
      disabledReason: this.disabledReason,
      progress: Number(this.progress.toFixed(3)),
      mode: this.wrap?.dataset.stageMode ?? "2d",
      modelUrl: MODEL_URL,
    };
  }

  cleanupRenderer() {
    this.stopLoop();
    this.renderer?.dispose();
    this.renderer = null;
    if (this.canvas?.parentNode) {
      this.canvas.remove();
    }
    this.canvas = null;
  }

  destroy() {
    this.destroyed = true;
    this.observer?.disconnect();
    window.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("pointermove", this.onPointerMove);
    this.cleanupRenderer();
  }
}
