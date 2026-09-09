"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/lib/services";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

const H = 0.9;

/** The shift glyph is not in the display font, so the ads key is drawn, not typed. */
function drawShift(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(512, 250);
  ctx.lineTo(722, 470);
  ctx.lineTo(612, 470);
  ctx.lineTo(612, 640);
  ctx.lineTo(412, 640);
  ctx.lineTo(412, 470);
  ctx.lineTo(302, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(412, 690, 200, 90);
}

function legendTexture(char: () => string) {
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
    const glyph = char();
    if (glyph === "⇧") drawShift(ctx);
    else {
      ctx.font = "800 520px 'Bricolage Grotesque', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(glyph, 512, 530);
    }
    tex.needsUpdate = true;
  };
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  draw();
  document.fonts?.ready.then(draw);
  return { tex, draw };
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

export function KeycapScene({ className, legend = "T" }: { className?: string; legend?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const legendRef = useRef(legend);
  const redrawRef = useRef<() => void>(() => {});

  // The cap's letter is a prop, but the scene is built once: hand it over through a ref.
  useEffect(() => {
    legendRef.current = legend;
    redrawRef.current();
  }, [legend]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(-1.4, 4.4, 7.6);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    const cap = new THREE.Mesh(
      keycapGeometry(),
      new THREE.MeshStandardMaterial({ color: 0x161412, roughness: 0.58, metalness: 0.04 })
    );
    cap.castShadow = true;
    const { tex: legendMap, draw: drawLegend } = legendTexture(() => legendRef.current);
    redrawRef.current = drawLegend;
    const legend = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 1.6),
      new THREE.MeshBasicMaterial({ map: legendMap, transparent: true, depthWrite: false })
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
    });
    const flash = new THREE.Mesh(legend.geometry, flashMat);
    flash.rotation.x = -Math.PI / 2;
    flash.position.y = H / 2 + 0.005;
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

    // Only the key is clickable, not the half of the page its canvas covers. A projected disc beats
    // a raycast here: the key tilts toward the pointer, so exact mesh hits flicker at its edges.
    const probe = new THREE.Vector3();
    let hitX = 0, hitY = 0, hitR = 0, over = false;
    const measureHit = () => {
      const r = host.getBoundingClientRect();
      probe.set(0, 0, 0).applyMatrix4(group.matrixWorld).project(camera);
      hitX = r.left + (probe.x * 0.5 + 0.5) * r.width;
      hitY = r.top + (-probe.y * 0.5 + 0.5) * r.height;
      probe.set(1.4, 0, 0).applyMatrix4(group.matrixWorld).project(camera);
      hitR = Math.abs(r.left + (probe.x * 0.5 + 0.5) * r.width - hitX);
    };
    const setOver = (on: boolean) => {
      if (on === over) return;
      over = on;
      // The custom cursor already answers hover; a native pointer on top of it would be two cursors.
      if (!document.documentElement.classList.contains("has-cursor")) host.style.cursor = on ? "pointer" : "";
      document.querySelector(".cursor-key")?.classList.toggle("is-hover", on);
    };
    const hits = (e: PointerEvent) => Math.hypot(e.clientX - hitX, e.clientY - hitY) < hitR;

    const onMove = (e: PointerEvent) => {
      tRY = (e.clientX / window.innerWidth - 0.5) * 0.7;
      tRX = (e.clientY / window.innerHeight - 0.5) * 0.4;
      setOver(hits(e));
    };
    const doPress = (announce = true) => {
      thock();
      // The hero listens: every press walks the key to the next thing we do.
      if (announce) window.dispatchEvent(new CustomEvent("tasta:press"));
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
      // A service hotkey already names the service (Shortcuts fires tasta:key for it), so the cap
      // presses but stays quiet — otherwise the two would fight over which service is showing.
      const named = SERVICES.some((s) => (s.hotkey === "Shift" ? e.key === "Shift" : s.hotkey === e.key.toLowerCase()));
      doPress(!named);
    };
    if (!coarse) window.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);

    const section = host.closest("section") ?? host;
    const st = reduce
      ? null
      : ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (s) => (scrollP = s.progress),
        });

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(host);

    const baseLen = camera.position.length();
    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // Narrow hosts (tablet, half windows) would fill the frame with the key; back off. A phone,
      // where the host is the full width of the screen, only needs a little.
      const full = w >= window.innerWidth * 0.9;
      const k = full ? 1.15 : camera.aspect < 1.15 ? 1.45 : camera.aspect < 1.6 ? 1.2 : 1;
      camera.position.setLength(baseLen * k);
      camera.updateProjectionMatrix();
      // Measure once here too: a press can land before the first frame in a backgrounded tab.
      // Both matrices by hand — until the first render the camera's inverse is still identity.
      camera.updateMatrixWorld();
      group.updateMatrixWorld();
      measureHit();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const tick = (time: number) => {
      if (!visible) return;
      const idle = reduce ? 0 : Math.sin(time * 1.1) * 0.035;
      group.rotation.x += (tRX - group.rotation.x) * 0.07;
      group.rotation.y += (tRY + (reduce ? 0 : Math.sin(time * 0.5) * 0.08) - group.rotation.y) * 0.07;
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
      host.removeEventListener("pointerdown", onDown);
      gsap.killTweensOf(key);
      setOver(false);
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
