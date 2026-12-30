import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Euler, Quaternion } from "three";
import type { ChibiSceneApi, Vec3 } from "@chibi3d/runtime";
import type { KeyboardScene } from "./scene";

export type KeyboardSection =
  | "hero"
  | "ask"
  | "work"
  | "experience"
  | "skills"
  | "about"
  | "contact";

const SCROLL_SECTIONS = [
  { id: "ask", previous: "hero", threshold: 0.68 },
  { id: "work", previous: "ask", threshold: 0.62 },
  { id: "experience", previous: "work", threshold: 0.6 },
  { id: "skills", previous: "experience", threshold: 0.55 },
  { id: "about", previous: "skills", threshold: 0.65 },
  { id: "contact", previous: "about", threshold: 0.45 },
] as const;

type Vector = { x: number; y: number; z: number };
const vector = (v: Vec3): Vector => ({ x: v[0], y: v[1], z: v[2] });
const array = (v: Vector): Vec3 => [v.x, v.y, v.z];

function sectionRotation(rotation: Vector, mobile: boolean): Vec3 {
  const skills = new Quaternion().setFromEuler(
    new Euler(0.119863065, 0.007200782, 0.119863065)
  );
  const reference = new Quaternion().setFromEuler(
    new Euler(0, mobile ? -Math.PI / 6 : -Math.PI / 12, 0)
  );
  const legacy = new Quaternion().setFromEuler(
    new Euler(rotation.x, rotation.y, rotation.z)
  );
  const euler = new Euler().setFromQuaternion(
    skills.multiply(reference).multiply(legacy)
  );
  return [euler.x, euler.y, euler.z];
}

export function createKeyboardMotion(
  api: ChibiSceneApi,
  scene: KeyboardScene,
  onSection: (section: KeyboardSection) => void,
  onActivity?: () => void
) {
  gsap.registerPlugin(ScrollTrigger);
  const setTransform: ChibiSceneApi["setNodeTransform"] = (id, patch) => {
    onActivity?.();
    return api.setNodeTransform(id, patch);
  };
  let section: KeyboardSection = "hero";
  let disposed = false;
  let revealed = false;
  const position = vector([0, 0, 0]);
  const scale = vector([0.001, 0.001, 0.001]);
  const rotation = vector([0, 0, 0]);
  const revealScale = { value: 0.001 };
  const keyOffsets = scene.keys.map(() => ({ y: 0 }));
  const keyRevealOffsets = scene.keys.map(() => ({ y: 0 }));
  const applyKey = (index: number) => {
    setTransform(scene.keys[index].motionId, {
      position: [0, keyOffsets[index].y + keyRevealOffsets[index].y, 0],
    });
  };
  const catFrame = { value: 0 };
  const sectionTweens: gsap.core.Tween[] = [];
  const loops: gsap.core.Tween[] = [];
  const revealTweens: gsap.core.Tween[] = [];
  const pending: gsap.core.Tween[] = [];
  const keyTweens: gsap.core.Tween[] = [];
  let counterEnabled = false;
  const showCounter = (visible: boolean) => {
    api.setNodeVisible(scene.counterId, visible && counterEnabled);
    onActivity?.();
  };
  const applyPose = () => {
    setTransform(scene.boardId, {
      position: array(position),
      scale: array(scale),
      rotation: sectionRotation(rotation, window.innerWidth < 768),
    });
  };
  const pose = () => {
    const mobile = window.innerWidth < 768;
    const fit = Math.min(1, (window.innerWidth / window.innerHeight) * 1.05);
    const [centerX, centerY, centerZ] = scene.document.camera.target;
    const size =
      fit *
      (section === "hero"
        ? 0.74
        : section === "ask"
          ? 0.52
          : section === "contact"
            ? 0.72
            : section === "skills"
              ? mobile
                ? 0.84
                : 0.96
              : 0.7);
    const right =
      !mobile && section === "hero"
        ? 3.45
        : !mobile && section === "ask"
          ? 4.45
          : !mobile && section === "contact"
            ? 3.85
            : !mobile && (section === "work" || section === "experience" || section === "about")
              ? 3.7
              : 0;
    const up =
      mobile && section === "hero"
        ? -1.8
        : section === "hero"
          ? -0.45
          : section === "ask"
            ? -1.6
            : section === "skills"
              ? mobile
                ? -0.15
                : 0.08
              : section === "contact"
                ? -1.05
                : -0.6;
    const flipped =
      section === "ask" ||
      section === "work" ||
      section === "experience" ||
      section === "about" ||
      (mobile && section === "contact");
    return {
      position: {
        x: centerX + right / Math.sqrt(2) + up / Math.sqrt(6),
        y: centerY + up * Math.sqrt(2 / 3),
        z: centerZ + right / Math.sqrt(2) - up / Math.sqrt(6),
      },
      rotation: flipped
        ? { x: Math.PI, y: Math.PI / 3, z: Math.PI }
        : {
            x: 0,
            y: section === "skills" ? (mobile ? Math.PI / 6 : Math.PI / 12) : 0,
            z: 0,
          },
      scale: { x: size, y: size, z: size },
    };
  };
  const kill = (tweens: gsap.core.Tween[]) => {
    tweens.splice(0).forEach((tween) => tween.kill());
  };
  let skillsAnimated = false;
  const runKeyCascade = () => {
    if (skillsAnimated || disposed) return;
    skillsAnimated = true;
    scene.keys.forEach((key, index) => {
      const offset = keyRevealOffsets[index];
      offset.y = (200 - 50) / 296.741333;
      api.setNodeVisible(key.motionId, false);
      applyKey(index);
      revealTweens.push(
        gsap.delayedCall(0.12 + index * 0.025, () => {
          api.setNodeVisible(key.motionId, true);
        })
      );
      revealTweens.push(
        gsap.to(offset, {
          y: 0,
          delay: 0.16 + index * 0.025,
          duration: 0.42,
          ease: "bounce.out",
          onUpdate: () => {
            applyKey(index);
          },
        })
      );
    });
  };
  const applySection = (next: KeyboardSection, immediate = false) => {
    if (disposed) return;
    section = next;
    onSection(next);
    kill(sectionTweens);
    kill(loops);
    kill(pending);
    if (next === "skills" && revealed) runKeyCascade();
    const target = pose();
    for (const [value, destination] of [
      [position, target.position],
      [rotation, target.rotation],
      [scale, target.scale],
    ] as const) {
      sectionTweens.push(
        gsap.to(value, {
          ...destination,
          duration: immediate ? 0 : 0.9,
          ease: "power1.out",
          overwrite: true,
          onUpdate: applyPose,
        })
      );
    }
    api.setNodeVisible(scene.labelsId, next === "skills");
    showCounter(false);
    if (next === "hero") {
      loops.push(
        gsap.to(rotation, {
          y: Math.PI * 2 + rotation.y,
          duration: 10,
          repeat: -1,
          yoyo: true,
          yoyoEase: true,
          ease: "back.inOut",
          onUpdate: applyPose,
        })
      );
    }
    const catDelay = next === "work" ? 0.3 : 0.2;
    pending.push(
      gsap.delayedCall(catDelay, () => {
        if (disposed || section !== next) return;
        api.setNodeVisible(scene.catId, false);
        catFrame.value = 0;
        scene.frameIds.forEach((id) => api.setNodeVisible(id, false));
      })
    );
    pending.push(
      gsap.delayedCall(catDelay + 0.5, () => {
        if (disposed || section !== next) return;
        kill(keyTweens);
        if (next === "contact") {
          sectionTweens[1]?.kill();
          loops.push(
            gsap.fromTo(
              rotation,
              { x: 0, y: 0, z: 0 },
              {
                y: -Math.PI / 2,
                duration: 5,
                repeat: -1,
                yoyo: true,
                yoyoEase: true,
                ease: "power1.out",
                onUpdate: applyPose,
              }
            )
          );
        }
        const keys = scene.keys.map((key, index) => ({
          key,
          index,
          offset: keyOffsets[index],
        }));
        keys.forEach(({ index: keyIndex, offset }) => {
          keyTweens.push(
            gsap.to(offset, {
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              onUpdate: () => {
                applyKey(keyIndex);
              },
            })
          );
        });
        onVisibility();
      })
    );
    onVisibility();
  };
  const onVisibility = () => {
    const hidden = document.hidden;
    api.setPaused(hidden);
    [...loops, ...sectionTweens, ...revealTweens, ...pending, ...keyTweens].forEach(
      (t) => t.paused(hidden)
    );
  };
  const syncSection = () => {
    let next: KeyboardSection = "hero";
    for (const { id, threshold } of SCROLL_SECTIONS) {
      if (
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <=
        window.innerHeight * threshold
      ) {
        next = id;
      }
    }
    return next;
  };
  const triggers = SCROLL_SECTIONS.filter(({ id }) =>
    document.getElementById(id)
  ).map(({ id, previous, threshold }) =>
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: `top ${threshold * 100}%`,
      onEnter: () => {
        if (revealed) applySection(id);
      },
      onLeaveBack: () => {
        if (revealed) applySection(previous);
      },
    })
  );
  const resize = () => {
    if (revealed) applySection(syncSection(), true);
  };
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);
  api.setNodeVisible(scene.boardId, false);
  return {
    setCounterEnabled(enabled: boolean) {
      if (disposed || enabled === counterEnabled) return;
      counterEnabled = enabled;
      showCounter(false);
    },
    reveal() {
      if (revealed || disposed) return;
      revealed = true;
      api.setNodeVisible(scene.boardId, true);
      applySection(syncSection(), true);
      revealScale.value = 0.001;
      setTransform(scene.revealId, { scale: [0.001, 0.001, 0.001] });
      revealTweens.push(
        gsap.to(revealScale, {
          value: 1,
          duration: 1.2,
          ease: "elastic.out(1,0.6)",
          onUpdate: () => {
            setTransform(scene.revealId, {
              scale: [revealScale.value, revealScale.value, revealScale.value],
            });
          },
        })
      );
      if (section === "hero" || section === "skills") {
        runKeyCascade();
      } else {
        scene.keys.forEach((_, index) => {
          keyRevealOffsets[index].y = 0;
          applyKey(index);
        });
      }
      onVisibility();
    },
    dispose() {
      disposed = true;
      kill(loops);
      kill(sectionTweens);
      kill(revealTweens);
      kill(pending);
      kill(keyTweens);
      triggers.forEach((t) => t.kill());
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      [
        scene.boardId,
        scene.spinId,
        scene.revealId,
        ...scene.keys.map((key) => key.motionId),
        ...scene.frameIds,
        scene.labelsId,
      ].forEach((id) => api.clearNodeOverrides(id));
      api.clearNodeOverrides(scene.counterId);
      api.setNodeVisible(scene.catId, false);
    },
  };
}
