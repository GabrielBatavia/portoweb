import { SKILL_CATEGORIES, SKILLS } from "../data/portfolio-data.js";

const KEYCAPS_URL = "/assets/keyboard/keycaps.glb";
const PRESS_SOUND_URL = "/assets/keycap-sounds/press.mp3";
const RELEASE_SOUND_URL = "/assets/keycap-sounds/release.mp3";

const KIT = {
  pitch: 1.04468,
  keyY: 1.21117,
  logoY: 0.141,
  cols: 6,
  rows: 4,
};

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

export class SkillsKeyboard3D {
  constructor({ section, stageEl, onSelectSkill, onStatusChange }) {
    this.section = section;
    this.stageEl = stageEl;
    this.onSelectSkill = onSelectSkill;
    this.onStatusChange = onStatusChange;

    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.boardGroup = null;
    this.raycaster = null;
    this.pointer = { x: 0, y: 0 };

    this.keys = [];
    this.keyByName = new Map();
    this.hoveredName = null;
    this.pressedName = null;
    this.activeName = null;
    this.pointerNorm = { x: 0, y: 0 };

    this.ready = false;
    this.loading = false;
    this.failed = false;
    this.inView = false;
    this.rafId = 0;
    this.destroyed = false;
    this.audioUnlocked = false;
    this.pressAudio = null;
    this.releaseAudio = null;

    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);
    this.onPointerLeave = this.onPointerLeave.bind(this);
    this.onResize = this.onResize.bind(this);
    this.renderFrame = this.renderFrame.bind(this);
  }

  init() {
    if (!this.section || !this.stageEl) return;

    if (this.reduceMotion.matches) {
      this.onStatusChange?.({ available: false, reason: "reduced-motion" });
      return;
    }

    if (!hasWebGLSupport()) {
      this.onStatusChange?.({ available: false, reason: "no-webgl" });
      return;
    }

    this.preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          this.load();
          this.preloadObserver?.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    this.preloadObserver.observe(this.section);

    this.viewObserver = new IntersectionObserver(
      (entries) => {
        this.inView = Boolean(entries[0]?.isIntersecting);
        if (this.inView && this.ready) {
          this.startLoop();
        } else if (!this.inView) {
          this.stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    this.viewObserver.observe(this.section);
  }

  triggerLoad() {
    if (!this.ready && !this.loading && !this.failed && !this.reduceMotion.matches) {
      this.load();
    }
  }

  playSound(kind) {
    if (!this.audioUnlocked || this.reduceMotion.matches) return;
    try {
      if (!this.pressAudio) {
        this.pressAudio = new Audio(PRESS_SOUND_URL);
        this.pressAudio.volume = 0.25;
      }
      if (!this.releaseAudio) {
        this.releaseAudio = new Audio(RELEASE_SOUND_URL);
        this.releaseAudio.volume = 0.2;
      }
      const clip = kind === "press" ? this.pressAudio : this.releaseAudio;
      clip.currentTime = 0;
      clip.play().catch(() => {});
    } catch {
      // Ignore audio errors on restricted environments.
    }
  }

  async load() {
    if (this.loading || this.ready || this.failed || this.destroyed) return;
    this.loading = true;
    this.onStatusChange?.({ available: true, loading: true });

    try {
      const [THREE, { GLTFLoader }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
      ]);
      if (this.destroyed) return;

      const canvas = document.createElement("canvas");
      canvas.id = "skills-keyboard-canvas";
      canvas.className = "skills-keyboard-canvas";
      canvas.setAttribute("aria-hidden", "true");
      this.stageEl.innerHTML = "";
      this.stageEl.append(canvas);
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

      const rect = this.stageEl.getBoundingClientRect();
      const width = Math.max(320, rect.width || 640);
      const height = Math.max(260, rect.height || 380);
      renderer.setSize(width, height, false);

      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
      this.camera = camera;
      this.updateCameraFraming(width, height);

      const ambient = new THREE.AmbientLight(0xfff4e2, 0.9);
      const keyLight = new THREE.DirectionalLight(0xfff8ec, 2.4);
      keyLight.position.set(-5.5, 9, -2.5);
      const fillLight = new THREE.DirectionalLight(0xd9d2c5, 0.55);
      fillLight.position.set(5, 6, 6);
      const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.4);
      rimLight.position.set(4, 3, -5);
      scene.add(ambient, keyLight, fillLight, rimLight);

      const gltf = await new GLTFLoader().loadAsync(KEYCAPS_URL);
      if (this.destroyed) return;

      const keycapTemplate = gltf.scene.getObjectByName("keycap");
      if (!keycapTemplate) throw new Error("keycap mesh missing");

      const boardGroup = new THREE.Group();
      const caseMat = new THREE.MeshStandardMaterial({
        color: 0x171513,
        roughness: 0.65,
        metalness: 0.15,
      });

      // Assemble keyboard tray from the 9-piece case in keycaps.glb.
      for (const child of gltf.scene.children) {
        if (!child.name?.startsWith("case")) continue;
        const piece = child.clone(true);
        piece.traverse((node) => {
          if (node.isMesh) node.material = caseMat;
        });
        boardGroup.add(piece);
      }

      const plateGeo = new THREE.PlaneGeometry(6.35, 4.25);
      const plateMat = new THREE.MeshStandardMaterial({ color: 0x0f0e0d, roughness: 0.85 });
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.rotation.x = -Math.PI / 2;
      plate.position.set(0, 0.61, 0);
      boardGroup.add(plate);

      const orderedSkills = SKILL_CATEGORIES.flatMap((cat) => cat.keys.map((key) => SKILLS[key]));
      const textureLoader = new THREE.TextureLoader();

      orderedSkills.forEach((skill, index) => {
        const col = index % KIT.cols;
        const row = Math.floor(index / KIT.cols);
        const x = (col - (KIT.cols - 1) / 2) * KIT.pitch;
        const z = (row - (KIT.rows - 1) / 2) * KIT.pitch;

        const slotGroup = new THREE.Group();
        slotGroup.position.set(x, KIT.keyY, z);

        const capClone = keycapTemplate.clone(true);
        const baseColor = new THREE.Color(skill.keyboardColor || "#2d2925");
        const capMat = new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.36,
          metalness: 0.08,
          emissive: new THREE.Color(0xf59e0b),
          emissiveIntensity: 0,
        });
        capClone.traverse((node) => {
          if (node.isMesh) {
            node.material = capMat;
            node.userData.skillName = skill.name;
          }
        });

        const logoGeo = new THREE.PlaneGeometry(0.56, 0.56);
        const logoMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
        });
        textureLoader.load(skill.keyboardIcon || skill.icon, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          logoMat.map = tex;
          logoMat.needsUpdate = true;
          if (this.inView && this.renderer) this.renderer.render(this.scene, this.camera);
        });
        const logoMesh = new THREE.Mesh(logoGeo, logoMat);
        logoMesh.rotation.x = -Math.PI / 2;
        logoMesh.position.set(0, KIT.logoY, 0);
        logoMesh.userData.skillName = skill.name;
        capClone.add(logoMesh);

        slotGroup.add(capClone);
        boardGroup.add(slotGroup);

        const entry = {
          skill,
          slotGroup,
          capClone,
          capMat,
          baseY: 0,
          targetY: 0,
          currentY: 0,
          targetEmissive: 0,
          currentEmissive: 0,
        };
        this.keys.push(entry);
        this.keyByName.set(skill.name, entry);
      });

      boardGroup.position.set(0, -0.35, 0);
      boardGroup.rotation.set(0.08, 0.22, 0);
      scene.add(boardGroup);
      this.boardGroup = boardGroup;

      this.raycaster = new THREE.Raycaster();
      canvas.addEventListener("pointermove", this.onPointerMove);
      canvas.addEventListener("pointerdown", this.onPointerDown);
      window.addEventListener("pointerup", this.onPointerUp);
      canvas.addEventListener("pointerleave", this.onPointerLeave);
      window.addEventListener("resize", this.onResize, { passive: true });

      renderer.render(scene, camera);
      this.ready = true;
      this.stageEl.dataset.keyboardReady = "true";
      this.onStatusChange?.({ available: true, ready: true });

      if (this.inView) {
        this.startLoop();
      }
    } catch {
      this.failed = true;
      this.cleanupRenderer();
      this.onStatusChange?.({ available: false, reason: "asset-load-failed" });
    } finally {
      this.loading = false;
    }
  }

  updateCameraFraming(width, height) {
    if (!this.camera) return;
    const aspect = width / height;
    const pull = aspect < 1.25 ? Math.min(1.65, 1.28 / Math.max(0.6, aspect)) : 1;
    this.camera.aspect = aspect;
    this.camera.position.set(-5.8 * pull, 7.6 * pull, 7.4 * pull);
    this.camera.lookAt(0, 0.2, 0);
    this.camera.updateProjectionMatrix();
  }

  onResize() {
    if (!this.renderer || !this.stageEl) return;
    const rect = this.stageEl.getBoundingClientRect();
    const width = Math.max(320, rect.width || 640);
    const height = Math.max(260, rect.height || 380);
    this.updateCameraFraming(width, height);
    this.renderer.setSize(width, height, false);
    if (this.inView) this.renderer.render(this.scene, this.camera);
  }

  pickSkillAt(event) {
    if (!this.raycaster || !this.canvas || !this.camera || !this.boardGroup) return null;
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.pointerNorm.x = this.pointer.x;
    this.pointerNorm.y = this.pointer.y;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.boardGroup.children, true);
    for (const hit of hits) {
      if (hit.object?.userData?.skillName) {
        return hit.object.userData.skillName;
      }
    }
    return null;
  }

  onPointerMove(event) {
    const picked = this.pickSkillAt(event);
    this.canvas.style.cursor = picked ? "pointer" : "grab";
    if (picked !== this.hoveredName) {
      this.hoveredName = picked;
      if (picked) {
        const entry = this.keyByName.get(picked);
        if (entry) {
          this.highlightSkill(picked, { press: false });
          this.onSelectSkill?.(entry.skill, { source: "3d-hover" });
        }
      } else {
        this.refreshTargets();
      }
    }
  }

  onPointerDown(event) {
    this.audioUnlocked = true;
    const picked = this.pickSkillAt(event);
    if (!picked) return;
    this.pressedName = picked;
    this.activeName = picked;
    this.playSound("press");
    const entry = this.keyByName.get(picked);
    if (entry) {
      this.onSelectSkill?.(entry.skill, { source: "3d-click" });
    }
    this.refreshTargets();
    this.startLoop();
  }

  onPointerUp() {
    if (!this.pressedName) return;
    this.playSound("release");
    this.pressedName = null;
    this.refreshTargets();
  }

  onPointerLeave() {
    this.hoveredName = null;
    this.pointerNorm.x = 0;
    this.pointerNorm.y = 0;
    this.refreshTargets();
  }

  highlightSkill(skillName, { press = false } = {}) {
    this.activeName = skillName;
    if (press) {
      this.pressedName = skillName;
      window.setTimeout(() => {
        if (this.pressedName === skillName) {
          this.pressedName = null;
          this.refreshTargets();
        }
      }, 160);
    }
    this.refreshTargets();
    if (this.inView && this.ready) this.startLoop();
  }

  refreshTargets() {
    for (const entry of this.keys) {
      const name = entry.skill.name;
      const isPressed = this.pressedName === name;
      const isHovered = this.hoveredName === name;
      const isActive = this.activeName === name;
      entry.targetY = isPressed ? -0.34 : isHovered ? -0.09 : 0;
      entry.targetEmissive = isPressed ? 0.65 : isHovered ? 0.42 : isActive ? 0.28 : 0;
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

  renderFrame() {
    this.rafId = 0;
    if (this.destroyed || !this.ready || !this.inView) return;

    let moving = false;
    for (const entry of this.keys) {
      const dy = entry.targetY - entry.currentY;
      const de = entry.targetEmissive - entry.currentEmissive;
      if (Math.abs(dy) > 0.002 || Math.abs(de) > 0.002) {
        entry.currentY += dy * 0.26;
        entry.currentEmissive += de * 0.22;
        entry.capClone.position.y = entry.currentY;
        entry.capMat.emissiveIntensity = entry.currentEmissive;
        moving = true;
      }
    }

    if (this.boardGroup) {
      const goalRx = 0.08 + this.pointerNorm.y * 0.05;
      const goalRy = 0.22 + this.pointerNorm.x * 0.08;
      if (Math.abs(goalRx - this.boardGroup.rotation.x) > 0.001 || Math.abs(goalRy - this.boardGroup.rotation.y) > 0.001) {
        this.boardGroup.rotation.x += (goalRx - this.boardGroup.rotation.x) * 0.12;
        this.boardGroup.rotation.y += (goalRy - this.boardGroup.rotation.y) * 0.12;
        moving = true;
      }
    }

    this.renderer?.render(this.scene, this.camera);
    if (moving || this.pressedName || this.hoveredName) {
      this.rafId = window.requestAnimationFrame(this.renderFrame);
    }
  }

  cleanupRenderer() {
    this.stopLoop();
    this.renderer?.dispose();
    this.renderer = null;
    if (this.canvas?.parentNode) this.canvas.remove();
    this.canvas = null;
  }

  destroy() {
    this.destroyed = true;
    this.preloadObserver?.disconnect();
    this.viewObserver?.disconnect();
    if (this.canvas) {
      this.canvas.removeEventListener("pointermove", this.onPointerMove);
      this.canvas.removeEventListener("pointerdown", this.onPointerDown);
      this.canvas.removeEventListener("pointerleave", this.onPointerLeave);
    }
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("resize", this.onResize);
    this.cleanupRenderer();
  }
}
