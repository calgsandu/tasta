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

export function KeycapScene({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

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
    const legend = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 1.6),
      new THREE.MeshBasicMaterial({ map: legendTexture(), transparent: true, depthWrite: false })
    );
    legend.rotation.x = -Math.PI / 2;
    legend.position.y = H / 2 + 0.003;
    group.add(cap, legend);
    scene.add(group);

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
    let tRX = 0, tRY = 0, press = 0, pressTarget = 0, scrollP = 0, visible = true;

    const onMove = (e: PointerEvent) => {
      tRY = (e.clientX / window.innerWidth - 0.5) * 0.7;
      tRX = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    const doPress = () => {
      pressTarget = 1;
      thock();
      window.setTimeout(() => (pressTarget = 0), 130);
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey) return;
      doPress();
    };
    if (!coarse) window.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerdown", doPress);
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
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const tick = (time: number) => {
      if (!visible) return;
      const idle = reduce ? 0 : Math.sin(time * 1.1) * 0.035;
      group.rotation.x += (tRX - group.rotation.x) * 0.07;
      group.rotation.y += (tRY + (reduce ? 0 : Math.sin(time * 0.5) * 0.08) - group.rotation.y) * 0.07;
      press += (pressTarget - press) * 0.3;
      group.position.y = -press * 0.26 - scrollP * 1.4 + idle;
      group.position.x = scrollP * 0.6;
      renderer.render(scene, camera);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      st?.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      host.removeEventListener("pointerdown", doPress);
      renderer.dispose();
      cap.geometry.dispose();
      (cap.material as THREE.Material).dispose();
      legend.geometry.dispose();
      (legend.material as THREE.MeshBasicMaterial).map?.dispose();
      (legend.material as THREE.Material).dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
