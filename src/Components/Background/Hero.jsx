import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function HeroSection({
  eyebrow = 'ASIMOV · NIT AGARTALA ROBOTICS CLUB',
  title = 'We build the machines that learn to move.',
  subtitle = 'Autonomous rovers, embedded systems, and open builds from a lab that runs on solder smoke and late-night debugging. Move your cursor across the board.',
  ctaLabel = 'See our builds',
  onCtaClick,
  meta = 'currently probing: sand-rover-v2 · line-follower calibration',
}) {
  // NOTE: this now uses a container <div> (not a <canvas>) as the mount point,
  // since renderer.domElement is appended into it — matching the vanilla JS
  // version's `container.appendChild(renderer.domElement)` pattern.
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- Scene, Camera, Renderer ---
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      35,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.4, 3.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // --- Lighting ---
    const keyLight = new THREE.DirectionalLight(0xffffff, 2);
    keyLight.position.set(2, 3, 2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x4d8cff, 1);
    fillLight.position.set(-2, 1, -1);
    scene.add(fillLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    // --- Load Model ---
    let headBone = null;
    let robotModel = null;

    const loader = new GLTFLoader();
    loader.load(
      '/robot.glb',
      (gltf) => {
        robotModel = gltf.scene;
        scene.add(robotModel);

        // ============================================================
        // ADJUST ROBOT PLACEMENT HERE
        // ------------------------------------------------------------
        // Tweak these based on how your specific model is scaled/positioned.
        // If the robot looks too big, cropped, or off-center in the circle,
        // this is the block to change — not the camera/renderer sizing
        // logic above, which only keeps the canvas synced to its container.
        robotModel.scale.set(1, 1, 1);
        robotModel.position.set(0, 0, 0);
        // ============================================================

        // Try to find a head bone for realistic tracking
        robotModel.traverse((child) => {
          if (child.isBone && /head/i.test(child.name)) {
            headBone = child;
          }
        });

        if (headBone) {
          console.log('Head bone found:', headBone.name);
        } else {
          console.log('No head bone found — will tilt whole model instead');
        }
      },
      (progress) => {
        if (progress.total) {
          console.log(
            'Loading model...',
            ((progress.loaded / progress.total) * 100).toFixed(0) + '%'
          );
        }
      },
      (error) => {
        console.error('Error loading model:', error);
      }
    );

    // --- Cursor Tracking ---
    const mouse = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      // normalize to -1..1 range, relative to container center
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const MAX_ANGLE = 0.35; // radians, clamp how far it turns

    // --- Animate ---
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (robotModel) {
        const targetY = mouse.x * MAX_ANGLE;
        const targetX = mouse.y * MAX_ANGLE * 0.5;

        if (headBone) {
          // rotate just the head bone
          headBone.rotation.y += (targetY - headBone.rotation.y) * 0.1;
          headBone.rotation.x += (targetX - headBone.rotation.x) * 0.1;
        } else {
          // fallback: tilt whole model slightly
          robotModel.rotation.y += (targetY * 0.5 - robotModel.rotation.y) * 0.1;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // --- Handle resize ---
    const handleResize = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      if (clientWidth === 0 || clientHeight === 0) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // --- Cleanup ---
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hero-outer">
      <section className="hero-wrap">
      <style>{`
        /* Outer wrapper: responsive box that is 90% width / 70% of the
           viewport height, and contains the whole hero section */
        .hero-outer {
          width: 100%;
          min-height: 100vh;
          margin: 0 auto;
          padding: 0px 15px;
          box-sizing: border-box;
        }

        .hero-wrap {
          width: 100%;
          min-height: 100vh;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          align-items: center;
          gap: 60px;
          padding: clamp(24px, 6vw, 96px);
          padding: 40px;
          font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
          position: relative;
        }

        @media (max-width: 1200px) {
          .hero-wrap {
            grid-template-columns: 1fr;
            gap: 32px;
            background: linear-gradient(
              to bottom,
              rgba(20, 24, 31, 0.8) 0%,
              rgba(20, 24, 31, 0.5) 50%,
              rgba(20, 24, 31, 0.15) 85%,
              transparent 100%
            );
          }
        }

        .hero-content {
          text-align: left;
          display: flex;
          flex-direction: column;
        }

        .hero-eyebrow {
          order: 1;
        }

        .hero-title {
          order: 2;
        }

        .hero-sub {
          order: 3;
        }

        .hero-meta {
          order: 4;
        }

        .hero-cta {
          order: 5;
        }

        .hero-eyebrow { 
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: fit-content;
          font-family: ui-monospace, "JetBrains Mono", "SFMono-Regular", monospace;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #8fd8dd;
          margin-bottom: 20px;
        }

        .hero-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #5eeaf0;
          box-shadow: 0 0 8px #5eeaf0;
          animation: hero-blink 1.8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-dot {
            animation: none;
          }
        }

        @keyframes hero-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }

        .hero-title {
          font-size: clamp(32px, 5.5vw, 64px);
          line-height: 1.05;
          font-weight: 600;
          color: #e9eef2;
          max-width: 16ch;
          margin: 0 0 18px 0;
          letter-spacing: -0.01em;
        }

        .hero-sub {
          font-size: clamp(15px, 1.6vw, 18px);
          line-height: 1.6;
          color: #96a3ad;
          max-width: 46ch;
          margin: 0 0 32px 0;
        }

        .hero-cta {
          width: fit-content;
          padding: 12px 22px;
          font-size: 14px;
          font-weight: 600;
          color: #e9eef2;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(94, 234, 240, 0.32);
          border-radius: 6px;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s, transform 0.2s;
        }

        .hero-cta:hover {
          border-color: rgba(94, 234, 240, 0.75);
          background: rgba(94, 234, 240, 0.06);
          transform: translateY(-1px);
        }

        .hero-cta:focus-visible {
          outline: 2px solid #5eeaf0;
          outline-offset: 3px;
        }

        .hero-meta {
          align-self: flex-start;
          text-align: left;
          margin: 28px 0 16px;
          font-family: ui-monospace, "JetBrains Mono", monospace;
          font-size: 12px;
          color: #55636d;
        }

        /* Robot viewer on the right */
        .hero-robot-container {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          width: min(80%, 420px);
          aspect-ratio: 1;
          margin: 0 auto;
          overflow: hidden;
          border-radius: 5%;
        }

        .hero-robot-backdrop {
          position: absolute;
          inset: 0;
          border-radius: 5%;
          background: radial-gradient(
            circle at 35% 35%%,
            rgba(94, 234, 240, 0.12),
            rgba(143, 216, 221, 0.04),
            transparent 20%
          );
          border: 0px solid rgba(94, 234, 240, 0.25);
          backdrop-filter: blur(2px);
          pointer-events: none;
          box-shadow: inset 0 0 60px rgba(94, 234, 240, 0.05);
          z-index: 1;
        }

      
        #robot-canvas-mount {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 2;
        }

        #robot-canvas-mount canvas {
          width: 100% !important;
          height: 100% !important;
          display: block;
        }

        @media (max-width: 1200px) {
          .hero-robot-container {
            max-width: 360px;
          }
        }

        @media (max-width: 768px) {
          .hero-robot-container {
            max-width: 280px;
          }
        }
      `}</style>

      <div className="hero-content">
        <span className="hero-eyebrow">
          <span className="hero-dot" />
          {eyebrow}
        </span>

        <h1 className="hero-title">{title}</h1>

        <p className="hero-sub">{subtitle}</p>

        <button className="hero-cta" onClick={onCtaClick}>
          {ctaLabel}
        </button>

        <span className="hero-meta">{meta}</span>
      </div>

      <div className="hero-robot-container">
        <div className="hero-robot-backdrop" />
        <div id="robot-canvas-mount" ref={containerRef} />
      </div>
    </section>
    </div>
  );
}