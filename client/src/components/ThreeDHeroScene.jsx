import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Real WebGL hero: a polished gold torus-knot with studio reflections,
 * a wireframe shell, orbit rings, orbiting crystals and a particle field.
 * Reacts to the pointer, pauses when off-screen, respects reduced-motion,
 * and cleans up every GPU resource on unmount.
 */
export default function ThreeDHeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined; // WebGL unavailable — CSS glow behind it still shows
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = "hero-canvas-el";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    // Studio reflections so the metal looks like metal
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;

    const group = new THREE.Group();
    scene.add(group);

    // Hero object
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.25, 0.42, 280, 36, 2, 3),
      new THREE.MeshPhysicalMaterial({
        color: 0xffa21f,
        metalness: 1,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.5,
      })
    );
    group.add(knot);

    // Wireframe shell
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.6, 1),
      new THREE.MeshBasicMaterial({
        color: 0xffc46b,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      })
    );
    group.add(shell);

    // Orbit rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff8a2b,
      transparent: true,
      opacity: 0.75,
    });
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.3, 0.014, 8, 220),
      ringMat
    );
    ring1.rotation.x = Math.PI / 2.3;
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.9, 0.01, 8, 220),
      ringMat
    );
    ring2.rotation.set(Math.PI / 3, Math.PI / 5, 0);
    group.add(ring1, ring2);

    // Orbiting crystals
    const shardGeo = new THREE.OctahedronGeometry(0.17);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff1d6,
      metalness: 0.9,
      roughness: 0.12,
      envMapIntensity: 1.4,
    });
    const shards = [];
    for (let i = 0; i < 16; i++) {
      const mesh = new THREE.Mesh(shardGeo, shardMat);
      const s = 0.6 + Math.random() * 1.1;
      mesh.scale.setScalar(s);
      group.add(mesh);
      shards.push({
        mesh,
        radius: 3 + Math.random() * 1.6,
        speed: 0.15 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 1.6,
        spin: 0.5 + Math.random() * 1.5,
      });
    }

    // Particle field
    const COUNT = 700;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 5 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xffc46b,
        size: 0.04,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        depthWrite: false,
      })
    );
    scene.add(dust);

    // Lights
    const warm = new THREE.PointLight(0xff7a1a, 60, 25);
    warm.position.set(4, 3, 5);
    const cream = new THREE.DirectionalLight(0xfff1d6, 1.4);
    cream.position.set(-4, 3, 6);
    scene.add(warm, cream);

    // Sizing
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // Pull the camera back until the widest ring (r≈3.9) fits the canvas
      const fitZ = 4.4 / (Math.tan(THREE.MathUtils.degToRad(20)) * camera.aspect);
      camera.position.z = Math.max(10.5, Math.min(fitZ, 16));
      camera.updateProjectionMatrix();
      if (reduceMotion) renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // Pointer parallax
    const target = { x: 0, y: 0 };
    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Pause when off-screen
    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();

      knot.rotation.x = t * 0.22;
      knot.rotation.y = t * 0.32;
      shell.rotation.y = -t * 0.08;
      shell.rotation.x = t * 0.05;
      ring1.rotation.z = t * 0.18;
      ring2.rotation.z = -t * 0.12;
      dust.rotation.y = t * 0.012;
      dust.rotation.x = t * 0.006;

      shards.forEach((s) => {
        const a = t * s.speed + s.phase;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          Math.sin(a * 1.3) * s.radius * 0.35 + s.tilt,
          Math.sin(a) * s.radius
        );
        s.mesh.rotation.x = t * s.spin;
        s.mesh.rotation.y = t * s.spin * 0.7;
      });

      group.rotation.y += (target.x * 0.55 - group.rotation.y) * 0.05;
      group.rotation.x += (target.y * 0.3 - group.rotation.x) * 0.05;
      group.position.y = Math.sin(t * 0.8) * 0.14;

      renderer.render(scene, camera);
    };
    if (!reduceMotion) tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          (Array.isArray(o.material) ? o.material : [o.material]).forEach(
            (m) => m.dispose()
          );
        }
      });
      envTex.dispose();
      roomEnv.dispose?.();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="hero-canvas" ref={mountRef} aria-hidden="true" />;
}
