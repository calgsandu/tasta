"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

const H = 0.9;

function legendTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const ctx = c.getContext("2d")!;
  const draw = () => {
    ctx.clearRect(0, 0, 1024, 1024);
    ctx.strokeStyle = "rgba(244,240,231,0.55)";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.roundRect(150, 150, 724, 724, 90);
    ctx.stroke();
    ctx.fillStyle = "#f4f0e7";
    ctx.font = "800 520px 'Bricolage Grotesque', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("T", 512, 530);
    tex.needsUpdate = true;
  };
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  draw();
  document.fonts?.ready.then(draw);
  return tex;
}

function keycapGeometry(): THREE.BufferGeometry {
  const geo = new RoundedBoxGeometry(2, H, 2, 7, 0.16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = (y + H / 2) / H; // 0 bottom → 1 top
    const s = 1 - 0.2 * t;
    pos.setX(i, pos.getX(i) * s);
    pos.setZ(i, pos.getZ(i) * s);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Which rasteriser is behind WebGL. PageSpeed/Lighthouse, VMs, remote desktops and any machine
 * whose GPU Chrome has blocklisted fall back to a software one, where this scene's shadow map at
 * DPR 2 is enough to take the renderer process down with it. Returns null when WebGL is missing
 * altogether, so the caller can skip the scene instead of letting the constructor throw.
 */
function rasteriser(): "gpu" | "software" | null {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") ?? c.getContext("webgl");
    if (!gl) return null;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    // An empty name is a browser hiding it (Firefox's resistFingerprinting), not a missing GPU.
    const name = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(name) ? "software" : "gpu";
  } catch {
    return null;
  }
}

export function KeycapScene({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const gpu = rasteriser();
    if (!gpu) return; // no WebGL at all: leave the hero to its words rather than throw
    const soft = gpu === "software";

    // Multisampling and a shadow map are free on a GPU and ruinous on a rasteriser running on the
    // CPU, so the software path gets neither, at one device pixel.
    const renderer = new THREE.WebGLRenderer({ antialias: !soft, alpha: true });
    renderer.setPixelRatio(soft ? 1 : Math.min(window.devicePixelRatio, coarse ? 1.5 : 2));
    renderer.shadowMap.enabled = !soft;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // near/far kept tight around the rig: at 0.1/50 the depth buffer had so little precision
    // left at the cap that the legend decal could not be held clear of the top face under it.
    const camera = new THREE.PerspectiveCamera(28, 1, 1, 60);
    camera.position.set(-1.4, 4.4, 7.6);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    const cap = new THREE.Mesh(
      keycapGeometry(),
      new THREE.MeshStandardMaterial({ color: 0x161412, roughness: 0.58, metalness: 0.04 })
    );
    cap.castShadow = true;
    const legendMap = legendTexture();
    // A decal on the flat top: polygonOffset, not a gap. The camera sits far enough back that a gap
    // small enough to be invisible is also smaller than the depth buffer can resolve.
    const legend = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 1.6),
      new THREE.MeshBasicMaterial({
        map: legendMap,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
      })
    );
    legend.rotation.x = -Math.PI / 2;
    legend.position.y = H / 2 + 0.003;
    // The legend lights up on a press, the way a backlit board does.
    const flashMat = new THREE.MeshBasicMaterial({
      map: legendMap,
      transparent: true,
      opacity: 0,
      color: 0x1f3bff,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -6,
      polygonOffsetUnits: -6,
    });
    const flash = new THREE.Mesh(legend.geometry, flashMat);
    flash.rotation.x = -Math.PI / 2;
    flash.position.y = H / 2 + 0.003;
    group.add(cap, legend, flash);
    scene.add(group);

    // Ink rings the press throws across the paper. Six, cycled, so fast presses stack.
    const ringGeo = new THREE.RingGeometry(0.92, 1, 72);
    const rings = Array.from({ length: 6 }, () => {
      const mat = new THREE.MeshBasicMaterial({ color: 0x1f3bff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeo, mat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -H / 2 + 0.002;
      scene.add(ring);
      return ring;
    });
    let ringAt = 0;

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.3 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -H / 2;
    floor.receiveShadow = true;
    scene.add(floor);


    // The press throws a handful of small keys out from under the cap. They tumble, land on the
    // paper, settle, then sink back into it. One instanced draw, plain arrays for the physics.
    const MINI = 40, MINI_S = 0.17, MINI_HALF = (H * MINI_S) / 2, FLOOR_Y = -H / 2;
    const minis = new THREE.InstancedMesh(cap.geometry, cap.material, MINI);
    minis.castShadow = true;
    minis.frustumCulled = false;
    const blueMinis = new THREE.InstancedMesh(
      cap.geometry,
      new THREE.MeshStandardMaterial({ color: 0x1f3bff, roughness: 0.5, metalness: 0.04 }),
      MINI
    );
    blueMinis.castShadow = true;
    blueMinis.frustumCulled = false;
    scene.add(minis, blueMinis);
    type Mini = { on: boolean; blue: boolean; p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler; w: THREE.Vector3; t: number; s: number };
    const pool: Mini[] = Array.from({ length: MINI }, () => ({
      on: false, blue: false, p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), w: new THREE.Vector3(), t: 0, s: 0,
    }));
    const dummy = new THREE.Object3D();
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    let poolAt = 0;
    const burst = (n: number) => {
      for (let i = 0; i < n; i++) {
        const m = pool[poolAt++ % MINI]!;
        const a = Math.random() * Math.PI * 2;
        const sp = 1.1 + Math.random() * 1.9;
        m.on = true;
        m.blue = Math.random() < 0.18;
        // From under the cap's edge, not through its middle.
        const d = 0.95 + Math.random() * 0.25;
        m.p.set(group.position.x + Math.cos(a) * d, FLOOR_Y + MINI_HALF, Math.sin(a) * d);
        m.v.set(Math.cos(a) * sp, 3.2 + Math.random() * 3.4, Math.sin(a) * sp);
        m.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        m.w.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18);
        m.t = 0;
        m.s = 1;
      }
    };
    const stepMinis = (dt: number) => {
      let iInk = 0, iBlue = 0;
      for (const m of pool) {
        if (!m.on) continue;
        m.t += dt;
        m.v.y -= 15 * dt;
        m.p.addScaledVector(m.v, dt);
        m.r.x += m.w.x * dt; m.r.y += m.w.y * dt; m.r.z += m.w.z * dt;
        if (m.p.y < FLOOR_Y + MINI_HALF) {
          m.p.y = FLOOR_Y + MINI_HALF;
          if (m.v.y < -0.6) { m.v.y *= -0.42; m.v.x *= 0.7; m.v.z *= 0.7; m.w.multiplyScalar(0.55); }
          else { m.v.set(0, 0, 0); m.w.set(0, 0, 0); m.r.x = Math.round(m.r.x / (Math.PI / 2)) * (Math.PI / 2); m.r.z = Math.round(m.r.z / (Math.PI / 2)) * (Math.PI / 2); }
        }
        // After a moment on the paper they sink back into it.
        if (m.t > 1.7) m.s = Math.max(0, 1 - (m.t - 1.7) / 0.45);
        if (m.s === 0) { m.on = false; continue; }
        dummy.position.copy(m.p);
        dummy.position.y -= (1 - m.s) * MINI_HALF * 2;
        dummy.rotation.copy(m.r);
        dummy.scale.setScalar(MINI_S * m.s);
        dummy.updateMatrix();
        (m.blue ? blueMinis : minis).setMatrixAt(m.blue ? iBlue++ : iInk++, dummy.matrix);
      }
      for (let i = iInk; i < MINI; i++) minis.setMatrixAt(i, zero);
      for (let i = iBlue; i < MINI; i++) blueMinis.setMatrixAt(i, zero);
      minis.instanceMatrix.needsUpdate = true;
      blueMinis.instanceMatrix.needsUpdate = true;
    };
    stepMinis(0);
    // The camera takes the hit too: a small dip that springs back, like a desk under a fist.
    const cam = { kick: 0 };
    const camBase = camera.position.clone();

    scene.add(new THREE.HemisphereLight(0xfff6e6, 0xd8d0c2, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-3.5, 6, 3);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.radius = 8;
    sun.shadow.camera.left = sun.shadow.camera.bottom = -4;
    sun.shadow.camera.right = sun.shadow.camera.top = 4;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xffffff, 0.45);
    fill.position.set(4, 2, -3);
    scene.add(fill);

    // State
    let tRX = 0, tRY = 0, scrollP = 0, visible = true;
    const key = { press: 0 };

    // The loop only paints while something is actually moving. Everything that disturbs the scene
    // calls wake() for as long as its motion lasts; when the last one runs out the idle bob winds
    // down and the loop stops rendering. A hero nobody is touching then costs nothing — no fan on
    // a laptop, no battery on a phone, and no GPU-less browser asked to rasterise 60 frames a
    // second forever, which is what PageSpeed's container was timing out on.
    let awake = reduce || soft ? 0 : 2.5; // a beat of breathing on arrival, then rest
    let idleAmp = 0;
    const wake = (s: number) => (awake = Math.max(awake, s));

    // Only the key is clickable, not the half of the page its canvas covers. A projected disc beats
    // a raycast here: the key tilts toward the pointer, so exact mesh hits flicker at its edges.
    const probe = new THREE.Vector3();
    let hitX = 0, hitY = 0, hitR = 0, over = false;
    const measureHit = () => {
      const r = host.getBoundingClientRect();
      probe.copy(group.position).project(camera);
      hitX = r.left + (probe.x * 0.5 + 0.5) * r.width;
      hitY = r.top + (-probe.y * 0.5 + 0.5) * r.height;
      // A little wider than the cap, and offset in world space rather than through the group's
      // matrix: the cap tilts toward the pointer, and a rotated probe would shrink the disc (and
      // the pencil note's anchor with it) as the mouse moves.
      probe.copy(group.position).setX(group.position.x + 1.4).project(camera);
      hitR = Math.abs(r.left + (probe.x * 0.5 + 0.5) * r.width - hitX);
      // Tell the page where the key is, so the pencil note can point at it. Published from here and
      // not from the resize alone: the key parallaxes down and across on scroll and bobs when idle,
      // and an anchor frozen at the last resize leaves the arrow pointing at empty paper. `r` is the
      // note's containing block too — the canvas host is inset-0 in the section it is measured in.
      section.style.setProperty("--key-x", `${Math.round(hitX - r.left)}px`);
      section.style.setProperty("--key-y", `${Math.round(hitY - r.top)}px`);
      section.style.setProperty("--key-r", `${Math.round(hitR)}px`);
    };
    const setOver = (on: boolean) => {
      if (on === over) return;
      over = on;
      // The custom cursor already answers hover; a native pointer on top of it would be two cursors.
      if (!document.documentElement.classList.contains("has-cursor")) document.body.style.cursor = on ? "pointer" : "";
      document.querySelector(".cursor-key")?.classList.toggle("is-hover", on);
    };
    const hits = (e: PointerEvent) => Math.hypot(e.clientX - hitX, e.clientY - hitY) < hitR;

    const onMove = (e: PointerEvent) => {
      tRY = (e.clientX / window.innerWidth - 0.5) * 0.7;
      tRX = (e.clientY / window.innerHeight - 0.5) * 0.4;
      setOver(hits(e));
      wake(0.9); // long enough for the 0.07 lerp to arrive at the new tilt
    };
    const doPress = () => {
      wake(3.2); // the longest thing a press starts is a mini key's flight, at ~2.2s
      thock();
      window.dispatchEvent(new CustomEvent("tasta:press"));
      if (!reduce) {
        burst(14 + Math.floor(Math.random() * 8));
        gsap.killTweensOf(cam);
        gsap.timeline()
          .to(cam, { kick: 1, duration: 0.06, ease: "power2.in" })
          .to(cam, { kick: 0, duration: 1.1, ease: "elastic.out(1, 0.35)" });
      }
      // Down hard, back up on a spring: a rubber dome would be linear, this one has a stem.
      gsap.killTweensOf(key);
      gsap.timeline()
        .to(key, { press: 1, duration: 0.05, ease: "power2.in" })
        .to(key, { press: 0, duration: 0.9, ease: "elastic.out(1, 0.42)" });

      // Two waves, the second a beat behind, so one press reads as an impact and not a bubble.
      for (const [delay, from, to, alpha] of [[0, 0.45, 3, 0.34], [0.13, 0.3, 2.1, 0.2]] as const) {
        const ring = rings[ringAt++ % rings.length];
        const mat = ring.material as THREE.MeshBasicMaterial;
        gsap.killTweensOf([ring.scale, mat]);
        ring.position.x = group.position.x;
        ring.scale.setScalar(from);
        mat.opacity = 0;
        gsap.to(ring.scale, { x: to, y: to, z: to, duration: 1.15, delay, ease: "power2.out" });
        gsap.fromTo(mat, { opacity: alpha }, { opacity: 0, duration: 1.15, delay, ease: "power2.out" });
      }

      gsap.killTweensOf(flashMat);
      flashMat.opacity = 0.85;
      gsap.to(flashMat, { opacity: 0, duration: 0.5, ease: "power2.out" });
    };
    const onDown = (e: PointerEvent) => {
      if (hits(e)) doPress();
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.repeat) return;
      doPress();
    };
    if (!coarse) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);

    const section = host.closest("section") ?? host;
    const st = reduce
      ? null
      : ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (s) => {
            scrollP = s.progress;
            wake(0.7); // scrub keeps moving after the wheel stops
          },
        });

    // Coming back needs a frame of its own: the drawing buffer is not preserved, so whatever was
    // on the canvas when the loop went quiet may be gone by the time the key is on screen again.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake(0.6);
    });
    io.observe(host);
    const onShow = () => !document.hidden && wake(0.3);
    document.addEventListener("visibilitychange", onShow);

    const baseLen = camera.position.length();
    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return; // a hidden pane measures 0×0 and would publish NaN
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // The canvas is full-bleed so a burst has the whole hero to fly through instead of being cut
      // off at a column's edge. The key is put where that column used to hold it — 72% across on a
      // desktop, 28% down on a phone — by sliding the frustum, not by moving anything in the scene.
      const wide = w >= 1024;
      camera.setViewOffset(w, h, w / 2 - (wide ? w * 0.72 : w * 0.5), h / 2 - (wide ? h * 0.5 : h * 0.28), w, h);
      // Distance still follows the old layout box (56% column / 44vh band) so the cap keeps its
      // size, rescaled because pixel size goes with the canvas height and the canvas grew.
      const boxW = wide ? w * 0.56 : w, boxH = wide ? h : h * 0.44;
      const box = boxW / boxH;
      const k = (boxW >= window.innerWidth * 0.9 ? 1.15 : box < 1.15 ? 1.45 : box < 1.6 ? 1.2 : 1) * (h / boxH);
      camera.position.setLength(baseLen * k);
      camBase.copy(camera.position);
      camera.updateProjectionMatrix();
      // Measure once here too: a press can land before the first frame in a backgrounded tab.
      // Both matrices by hand — until the first render the camera's inverse is still identity.
      camera.updateMatrixWorld();
      group.updateMatrixWorld();
      measureHit();
      // Paint before the browser does. ResizeObserver runs after this frame's rAF callbacks, so the
      // tick's render already happened and setSize just cleared the drawing buffer — without this
      // the key is missing from the very next paint. One blank frame per observed resize is the
      // flicker you see dragging the window, and on a phone every time the URL bar changes 100dvh.
      renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const tick = (time: number, delta: number) => {
      if (!visible) return;
      const dt = Math.min(delta, 50) / 1000;
      awake = Math.max(0, awake - dt);
      // The bob is faded out, not switched off: cut a sine at its peak and the key jumps. Paced by
      // dt, not per frame, or the fade outlasts the animation it belongs to on a slow display.
      const want = awake > 0 && !reduce && !soft ? 1 : 0;
      idleAmp += (want - idleAmp) * Math.min(1, dt * 4);
      if (want === 0 && idleAmp < 0.002) idleAmp = 0;
      if (!awake && !idleAmp) return; // settled — nothing to draw, and nothing to measure
      stepMinis(dt);
      camera.position.copy(camBase);
      camera.position.y -= cam.kick * 0.22;
      camera.lookAt(0, -cam.kick * 0.1, 0);
      const idle = Math.sin(time * 1.1) * 0.035 * idleAmp;
      group.rotation.x += (tRX - group.rotation.x) * 0.07;
      group.rotation.y += (tRY + Math.sin(time * 0.5) * 0.08 * idleAmp - group.rotation.y) * 0.07;
      group.position.y = -key.press * 0.26 - scrollP * 1.4 + idle;
      group.position.x = scrollP * 0.6;
      renderer.render(scene, camera);
      measureHit();
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      st?.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onShow);
      gsap.killTweensOf(key);
      gsap.killTweensOf(cam);
      setOver(false);
      minis.dispose();
      blueMinis.dispose();
      (blueMinis.material as THREE.Material).dispose();
      renderer.dispose();
      cap.geometry.dispose();
      (cap.material as THREE.Material).dispose();
      legend.geometry.dispose();
      ringGeo.dispose();
      for (const ring of rings) (ring.material as THREE.Material).dispose();
      flashMat.dispose();
      legendMap.dispose();
      (legend.material as THREE.Material).dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
