"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Hero-র পেছনের 3D দৃশ্য: ঢেউ খেলানো বেগুনি "blob" + ভাসমান কণা।
 * শুধু ডেস্কটপে (≥1024px, মাউস আছে, reduced-motion বন্ধ) চলে — মোবাইলে অফ।
 */
const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  varying vec3 vNormal;
  varying float vDisp;
  void main() {
    vec3 p = position;
    float d = sin(p.x * 1.8 + uTime * 0.9) * sin(p.y * 2.1 + uTime * 1.1) * sin(p.z * 1.6 + uTime * 0.7);
    d += 0.5 * sin(p.y * 4.0 + uTime * 1.7) * sin(p.x * 3.0 - uTime);
    vDisp = d;
    p += normal * d * uAmp;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uColor2;
  varying vec3 vNormal;
  varying float vDisp;
  void main() {
    float fres = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 2.2);
    vec3 base = mix(vec3(0.03, 0.02, 0.07), uColor, smoothstep(-0.6, 0.9, vDisp) * 0.55);
    vec3 col = base + uColor2 * fres * 1.4;
    gl_FragColor = vec4(col, 0.95);
  }
`;

export default function ThreeBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !ref.current) return;
    const el = ref.current;
    let w = el.clientWidth;
    let h = el.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(w, h);
    renderer.domElement.style.opacity = "0";
    renderer.domElement.style.transition = "opacity 1.6s ease";
    el.appendChild(renderer.domElement);
    requestAnimationFrame(() => (renderer.domElement.style.opacity = "1"));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100);
    camera.position.z = 6;

    // blob
    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.32 },
      uColor: { value: new THREE.Color("#8b5cf6") },
      uColor2: { value: new THREE.Color("#c4b5fd") },
    };
    const blob = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.7, 64),
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true })
    );
    const group = new THREE.Group();
    group.add(blob);

    // wire shell
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.5, 2),
      new THREE.MeshBasicMaterial({ color: "#8b5cf6", wireframe: true, transparent: true, opacity: 0.08 })
    );
    group.add(wire);
    scene.add(group);

    // particles
    const count = 1400;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 8;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      pos[i * 3 + 2] = r * Math.cos(ph) - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: "#a78bfa", size: 0.025, transparent: true, opacity: 0.7, depthWrite: false })
    );
    scene.add(particles);

    const layout = () => {
      group.position.x = w > 1280 ? 2.6 : 2.1;
    };
    layout();

    // interaction
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove);

    const onResize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      layout();
    };
    window.addEventListener("resize", onResize);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      uniforms.uTime.value = t;
      const scroll = Math.min(window.scrollY / window.innerHeight, 1);
      uniforms.uAmp.value = 0.32 + scroll * 0.35 + Math.abs(mouse.x) * 0.08;
      blob.rotation.y = t * 0.12 + mouse.x * 0.6;
      blob.rotation.x = mouse.y * 0.4;
      wire.rotation.y = -t * 0.05;
      wire.rotation.z = t * 0.03;
      group.position.y = scroll * 1.5 + Math.sin(t * 0.6) * 0.08;
      group.scale.setScalar(1 - scroll * 0.25);
      particles.rotation.y = t * 0.015 + mouse.x * 0.08;
      particles.rotation.x = mouse.y * 0.05;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [enabled]);

  return <div ref={ref} aria-hidden className="absolute inset-0 z-0" />;
}
