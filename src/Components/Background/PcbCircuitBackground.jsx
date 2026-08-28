// import React, { useEffect, useRef } from 'react';

// /**
//  * PcbCircuitBackground
//  * ---------------------
//  * The dense PCB variant — snapped-grid traces, chips, decorative vias,
//  * ambient "standby current" pulses, and a sparse handful of tracking
//  * servo turrets. Same dark palette and API as CircuitBoardBackground
//  * and ServoSwarmBackground, so all three are drop-in interchangeable.
//  *
//  * Usage:
//  *   <PcbCircuitBackground>
//  *     <YourNavbar />
//  *     <YourHero />
//  *   </PcbCircuitBackground>
//  *
//  * No props are required; it renders demo content on its own so you
//  * can preview it standalone.
//  */

// const COLORS = {
//   dormant: (a) => `rgba(138,164,178,${a})`,
//   copper: '#d99a5b',
//   cyan: '#5eeaf0',
//   blue: '#4a9eff',
// };

// const GRID = 24;
// const REACT_DIST = 150;

// function clamp(v, min, max) {
//   return Math.max(min, Math.min(max, v));
// }
// function smoothBoost(dist, radius) {
//   const t = clamp(1 - dist / radius, 0, 1);
//   return t * t * (3 - 2 * t);
// }
// function lerpAngle(a, b, t) {
//   let diff = (b - a) % (Math.PI * 2);
//   if (diff > Math.PI) diff -= Math.PI * 2;
//   if (diff < -Math.PI) diff += Math.PI * 2;
//   return a + diff * t;
// }
// function distToSegment(px, py, x1, y1, x2, y2) {
//   const dx = x2 - x1;
//   const dy = y2 - y1;
//   const lenSq = dx * dx + dy * dy;
//   let t = lenSq === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / lenSq;
//   t = clamp(t, 0, 1);
//   const cx = x1 + dx * t;
//   const cy = y1 + dy * t;
//   return Math.hypot(px - cx, py - cy);
// }
// function snap(v) {
//   return Math.round(v / GRID) * GRID;
// }

// function buildBoard(width, height) {
//   const traces = [];
//   const pads = [];
//   const traceCount = Math.floor((width * height) / 32000);

//   for (let i = 0; i < traceCount; i++) {
//     let x = snap(Math.random() * width);
//     let y = snap(Math.random() * height);
//     const points = [{ x, y }];
//     const segments = 2 + Math.floor(Math.random() * 3);
//     for (let s = 0; s < segments; s++) {
//       const horizontal = Math.random() < 0.5;
//       const length = GRID * (2 + Math.floor(Math.random() * 6));
//       if (horizontal) {
//         x = snap(x + (Math.random() < 0.5 ? -length : length));
//         x = Math.max(0, Math.min(width, x));
//       } else {
//         y = snap(y + (Math.random() < 0.5 ? -length : length));
//         y = Math.max(0, Math.min(height, y));
//       }
//       points.push({ x, y });
//     }
//     traces.push({ points, flow: 0 });
//     pads.push(points[0]);
//     pads.push(points[points.length - 1]);
//   }

//   const chips = [];
//   const chipCount = Math.floor((width * height) / 150000);
//   for (let i = 0; i < chipCount; i++) {
//     const w = GRID * 3, h = GRID * 2;
//     chips.push({
//       x: snap(Math.random() * (width - w)),
//       y: snap(Math.random() * (height - h)),
//       w, h,
//       seed: Math.random() * Math.PI * 2,
//     });
//   }

//   const vias = [];
//   const viaCount = Math.floor((width * height) / 26000);
//   for (let i = 0; i < viaCount; i++) {
//     vias.push({ x: snap(Math.random() * width), y: snap(Math.random() * height) });
//   }

//   const turrets = [];
//   const turretCount = Math.floor((width * height) / 420000);
//   for (let i = 0; i < turretCount; i++) {
//     const restAngle = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
//     turrets.push({
//       baseX: Math.random() * width,
//       baseY: Math.random() * height,
//       len1: 10 + Math.random() * 6,
//       len2: 9 + Math.random() * 5,
//       angle1: restAngle,
//       angle2: restAngle,
//       restAngle,
//       ease1: 0.05 + Math.random() * 0.04,
//       ease2: 0.03 + Math.random() * 0.03,
//       idlePhaseA: Math.random() * 1000,
//       idlePhaseB: Math.random() * 1000,
//     });
//   }

//   return { traces, pads, chips, vias, turrets };
// }

// export default function PcbCircuitBackground({ children, className = '', style = {} }) {
//   const wrapperRef = useRef(null);
//   const canvasRef = useRef(null);
//   const worldRef = useRef({ traces: [], pads: [], chips: [], vias: [], turrets: [] });
//   const ambientPulsesRef = useRef([]);
//   const mouseRef = useRef({ x: -9999, y: -9999, active: false });
//   const rafRef = useRef(null);

//   useEffect(() => {
//     const wrapper = wrapperRef.current;
//     const canvas = canvasRef.current;
//     if (!wrapper || !canvas) return undefined;

//     const ctx = canvas.getContext('2d');
//     ctx.lineCap = 'round';
//     ctx.lineJoin = 'round';

//     const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

//     function setup() {
//       const { width, height } = wrapper.getBoundingClientRect();
//       const dpr = Math.min(window.devicePixelRatio || 1, 2);
//       canvas.width = Math.max(1, Math.floor(width * dpr));
//       canvas.height = Math.max(1, Math.floor(height * dpr));
//       canvas.style.width = `${width}px`;
//       canvas.style.height = `${height}px`;
//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       worldRef.current = buildBoard(width, height);
//       ambientPulsesRef.current = [];
//     }

//     setup();
//     const ro = new ResizeObserver(() => setup());
//     ro.observe(wrapper);

//     function handleMove(e) {
//       const rect = wrapper.getBoundingClientRect();
//       mouseRef.current.x = e.clientX - rect.left;
//       mouseRef.current.y = e.clientY - rect.top;
//       mouseRef.current.active = true;
//     }
//     function handleLeave() {
//       mouseRef.current.active = false;
//     }
//     wrapper.addEventListener('pointermove', handleMove);
//     wrapper.addEventListener('pointerleave', handleLeave);

//     let lastTime = performance.now();
//     let lastAmbientSpawn = 0;

//     function spawnAmbientPulse(now, traces) {
//       if (!traces.length) return;
//       const trace = traces[(Math.random() * traces.length) | 0];
//       const seg = Math.floor(Math.random() * (trace.points.length - 1));
//       ambientPulsesRef.current.push({ trace, seg, t: 0, speed: 0.45 + Math.random() * 0.35 });
//       lastAmbientSpawn = now;
//     }

//     function frame(now) {
//       const dt = Math.min((now - lastTime) / 1000, 0.05);
//       lastTime = now;
//       const k = clamp(dt * 60, 0, 2);
//       const { traces, pads, chips, vias, turrets } = worldRef.current;
//       const width = wrapper.clientWidth;
//       const height = wrapper.clientHeight;
//       const mouse = mouseRef.current;

//       ctx.clearRect(0, 0, width, height);

//       // decorative vias
//       for (const v of vias) {
//         ctx.beginPath();
//         ctx.arc(v.x, v.y, 1, 0, Math.PI * 2);
//         ctx.fillStyle = COLORS.dormant(0.12);
//         ctx.fill();
//       }

//       // chips
//       for (const c of chips) {
//         const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
//         const dist = mouse.active ? Math.hypot(mouse.x - cx, mouse.y - cy) : Infinity;
//         const boost = mouse.active ? smoothBoost(dist, REACT_DIST) : 0;
//         const flicker = reducedMotion ? 0.12 : 0.12 + 0.08 * Math.sin(now / 900 + c.seed);
//         const glow = clamp(flicker + boost, 0, 0.9);

//         ctx.strokeStyle = boost > 0.15 ? `rgba(94,234,240,${0.25 + glow * 0.5})` : `rgba(217,154,91,${0.2 + glow * 0.4})`;
//         ctx.lineWidth = 1;
//         if (boost > 0.15) {
//           ctx.shadowColor = COLORS.cyan;
//           ctx.shadowBlur = 8 * boost;
//         }
//         ctx.strokeRect(c.x, c.y, c.w, c.h);
//         ctx.shadowBlur = 0;

//         for (let px = c.x + 6; px < c.x + c.w; px += 8) {
//           ctx.beginPath();
//           ctx.moveTo(px, c.y);
//           ctx.lineTo(px, c.y - 4);
//           ctx.moveTo(px, c.y + c.h);
//           ctx.lineTo(px, c.y + c.h + 4);
//           ctx.strokeStyle = `rgba(217,154,91,${0.15 + glow * 0.25})`;
//           ctx.stroke();
//         }
//       }

//       // traces
//       for (const trace of traces) {
//         let dist = Infinity;
//         if (mouse.active) {
//           for (let i = 0; i < trace.points.length - 1; i++) {
//             const a = trace.points[i], b = trace.points[i + 1];
//             const d = distToSegment(mouse.x, mouse.y, a.x, a.y, b.x, b.y);
//             if (d < dist) dist = d;
//           }
//         }
//         const near = mouse.active && dist < REACT_DIST;
//         const strength = near ? 1 - dist / REACT_DIST : 0;

//         ctx.beginPath();
//         ctx.moveTo(trace.points[0].x, trace.points[0].y);
//         for (let i = 1; i < trace.points.length; i++) {
//           ctx.lineTo(trace.points[i].x, trace.points[i].y);
//         }

//         if (near) {
//           trace.flow += 0.6;
//           ctx.setLineDash([6, 6]);
//           ctx.lineDashOffset = -trace.flow;
//           ctx.strokeStyle = `rgba(94,234,240,${0.25 + strength * 0.65})`;
//           ctx.lineWidth = 1.5;
//           ctx.shadowColor = COLORS.cyan;
//           ctx.shadowBlur = 6 * strength;
//         } else {
//           ctx.setLineDash([]);
//           ctx.strokeStyle = COLORS.dormant(0.14);
//           ctx.lineWidth = 1;
//           ctx.shadowBlur = 0;
//         }
//         ctx.stroke();
//         ctx.setLineDash([]);
//         ctx.shadowBlur = 0;
//       }

//       // ambient standby pulses (skipped under reduced-motion)
//       if (!reducedMotion && now - lastAmbientSpawn > 260 && ambientPulsesRef.current.length < 28) {
//         spawnAmbientPulse(now, traces);
//       }
//       ambientPulsesRef.current = ambientPulsesRef.current.filter((p) => {
//         p.t += p.speed * dt;
//         if (p.t >= 1) return false;
//         const a = p.trace.points[p.seg];
//         const b = p.trace.points[p.seg + 1];
//         const t0 = Math.max(0, p.t - 0.12);
//         ctx.beginPath();
//         ctx.moveTo(a.x + (b.x - a.x) * t0, a.y + (b.y - a.y) * t0);
//         ctx.lineTo(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t);
//         ctx.strokeStyle = 'rgba(217,154,91,0.9)';
//         ctx.lineWidth = 2;
//         ctx.shadowColor = COLORS.copper;
//         ctx.shadowBlur = 8;
//         ctx.stroke();
//         ctx.shadowBlur = 0;
//         return true;
//       });

//       // pads
//       for (const p of pads) {
//         const dist = mouse.active ? Math.hypot(p.x - mouse.x, p.y - mouse.y) : Infinity;
//         const near = mouse.active && dist < REACT_DIST;
//         const strength = near ? 1 - dist / REACT_DIST : 0;

//         ctx.beginPath();
//         ctx.arc(p.x, p.y, near ? 2 + strength * 2 : 1.6, 0, Math.PI * 2);
//         if (near) {
//           ctx.fillStyle = `rgba(94,234,240,${0.4 + strength * 0.6})`;
//           ctx.shadowColor = COLORS.cyan;
//           ctx.shadowBlur = 8 * strength;
//         } else {
//           ctx.fillStyle = 'rgba(217,154,91,0.35)';
//           ctx.shadowBlur = 0;
//         }
//         ctx.fill();
//         ctx.shadowBlur = 0;
//       }

//       // sparse servo turrets tracking the cursor
//       for (const t of turrets) {
//         let target;
//         if (mouse.active) {
//           target = Math.atan2(mouse.y - t.baseY, mouse.x - t.baseX);
//         } else if (!reducedMotion) {
//           target = t.restAngle + Math.sin(now / 2000 + t.idlePhaseA) * 0.16 + Math.cos(now / 2600 + t.idlePhaseB) * 0.1;
//         } else {
//           target = t.restAngle;
//         }

//         if (reducedMotion) {
//           t.angle1 = target;
//           t.angle2 = target;
//         } else {
//           t.angle1 = lerpAngle(t.angle1, target, t.ease1 * k);
//           t.angle2 = lerpAngle(t.angle2, t.angle1, t.ease2 * k);
//         }

//         const elbowX = t.baseX + Math.cos(t.angle1) * t.len1;
//         const elbowY = t.baseY + Math.sin(t.angle1) * t.len1;
//         const tipX = elbowX + Math.cos(t.angle2) * t.len2;
//         const tipY = elbowY + Math.sin(t.angle2) * t.len2;
//         const dist = mouse.active ? Math.hypot(tipX - mouse.x, tipY - mouse.y) : Infinity;
//         const boost = mouse.active ? smoothBoost(dist, REACT_DIST) : 0;

//         ctx.save();
//         ctx.translate(t.baseX, t.baseY);
//         ctx.rotate(Math.PI / 4);
//         ctx.fillStyle = `rgba(217,154,91,${0.3 + boost * 0.3})`;
//         ctx.fillRect(-2, -2, 4, 4);
//         ctx.restore();

//         ctx.beginPath();
//         ctx.moveTo(t.baseX, t.baseY);
//         ctx.lineTo(elbowX, elbowY);
//         ctx.lineTo(tipX, tipY);
//         ctx.strokeStyle = `rgba(150,178,192,${0.3 + boost * 0.4})`;
//         ctx.lineWidth = 1.2;
//         if (boost > 0.15) {
//           ctx.shadowColor = COLORS.cyan;
//           ctx.shadowBlur = 6 * boost;
//         }
//         ctx.stroke();
//         ctx.shadowBlur = 0;

//         ctx.beginPath();
//         ctx.arc(tipX, tipY, 1.8 + boost * 1.6, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(94,234,240,${0.35 + boost * 0.55})`;
//         ctx.shadowColor = COLORS.cyan;
//         ctx.shadowBlur = 4 + boost * 8;
//         ctx.fill();
//         ctx.shadowBlur = 0;
//       }

//       rafRef.current = requestAnimationFrame(frame);
//     }

//     rafRef.current = requestAnimationFrame(frame);

//     return () => {
//       cancelAnimationFrame(rafRef.current);
//       ro.disconnect();
//       wrapper.removeEventListener('pointermove', handleMove);
//       wrapper.removeEventListener('pointerleave', handleLeave);
//     };
//   }, []);

//   return (
//     <div
//       ref={wrapperRef}
//       className={`pcb-wrap ${className}`}
//       style={{
//         position: 'relative',
//         minHeight: '100vh',
//         width: '100%',
//         overflow: 'hidden',
//         background: 'linear-gradient(160deg, #070a0e 0%, #0c131b 55%, #090d12 100%)',
//         ...style,
//       }}
//     >
//       <style>{`
//         .pcb-wrap * { box-sizing: border-box; }
//         .pcb-canvas { position: absolute; inset: 0; display: block; pointer-events: none; }
//         .pcb-vignette {
//           position: absolute; inset: 0; pointer-events: none;
//           background: radial-gradient(ellipse at center, transparent 45%, rgba(4,6,8,0.65) 100%);
//         }
//         .pcb-content { position: relative; z-index: 10; }
//         .pcb-demo { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: clamp(24px, 6vw, 96px); font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; }
//         .pcb-eyebrow {
//           display: inline-flex; align-items: center; gap: 8px; width: fit-content;
//           font-family: ui-monospace, "JetBrains Mono", "SFMono-Regular", monospace;
//           font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;
//           color: #8fd8dd; margin-bottom: 20px;
//         }
//         .pcb-dot {
//           width: 6px; height: 6px; border-radius: 50%; background: #5eeaf0;
//           box-shadow: 0 0 8px #5eeaf0; animation: pcb-blink 1.8s ease-in-out infinite;
//         }
//         @media (prefers-reduced-motion: reduce) { .pcb-dot { animation: none; } }
//         @keyframes pcb-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
//         .pcb-title {
//           font-size: clamp(32px, 5.5vw, 64px); line-height: 1.05; font-weight: 600;
//           color: #e9eef2; max-width: 100%; margin: 0 0 18px 0; letter-spacing: -0.01em;
//         }
//         .pcb-sub {
//           font-size: clamp(15px, 1.6vw, 18px); line-height: 1.6; color: #96a3ad;
//           max-width: 100ch; margin: 0 0 32px 0;
//         }
//         .pcb-cta {
//           width: fit-content; padding: 12px 22px; font-size: 14px; font-weight: 600;
//           color: #e9eef2; background: rgba(255,255,255,0.03);
//           border: 1px solid rgba(94,234,240,0.32); border-radius: 6px;
//           cursor: pointer; transition: border-color 0.2s, background 0.2s, transform 0.2s;
//         }
//         .pcb-cta:hover { border-color: rgba(94,234,240,0.75); background: rgba(94,234,240,0.06); transform: translateY(-1px); }
//         .pcb-cta:focus-visible { outline: 2px solid #5eeaf0; outline-offset: 3px; }
//         .pcb-meta {
//           margin-top: 28px; font-family: ui-monospace, "JetBrains Mono", monospace;
//           font-size: 12px; color: #55636d;
//         }
//       `}</style>

//       <canvas ref={canvasRef} className="pcb-canvas" />
//       <div className="pcb-vignette" />

//       <div className="pcb-content">
//         {children ?? (
//           <div className="pcb-demo">
//             <span className="pcb-eyebrow"><span className="pcb-dot" />ASIMOV · NIT AGARTALA ROBOTICS CLUB</span>
//             <h1 className="pcb-title">Traces, chips, and a few things that move.</h1>
//             <p className="pcb-sub">
//               A denser board than usual — ambient current runs through it even when
//               you're not looking, and a few servo eyes still track you.
//             </p>
//             <button className="pcb-cta">See our builds</button>
//             <span className="pcb-meta">currently probing: sand-rover-v2 · line-follower calibration</span>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useRef } from 'react';

const GRID = 24;
const REACT_DIST = 150;
const COLORS = {
  dormant: (alpha) => `rgba(138,164,178,${alpha})`,
  copper: '#d99a5b',
  cyan: '#5eeaf0',
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const snap = (value) => Math.round(value / GRID) * GRID;

function smoothBoost(distance, radius) {
  const t = clamp(1 - distance / radius, 0, 1);
  return t * t * (3 - 2 * t);
}

function lerpAngle(from, to, amount) {
  let difference = (to - from) % (Math.PI * 2);
  if (difference > Math.PI) difference -= Math.PI * 2;
  if (difference < -Math.PI) difference += Math.PI * 2;
  return from + difference * amount;
}

function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengthSquared = dx * dx + dy * dy;
  const t = clamp(lengthSquared === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / lengthSquared, 0, 1);
  return Math.hypot(px - (x1 + dx * t), py - (y1 + dy * t));
}

function buildBoard(width, height) {
  const traces = [];
  const pads = [];
  const traceCount = Math.floor((width * height) / 32000);

  for (let index = 0; index < traceCount; index += 1) {
    let x = snap(Math.random() * width);
    let y = snap(Math.random() * height);
    const points = [{ x, y }];
    const segments = 2 + Math.floor(Math.random() * 3);

    for (let segment = 0; segment < segments; segment += 1) {
      const length = GRID * (2 + Math.floor(Math.random() * 6));
      if (Math.random() < 0.5) {
        x = clamp(snap(x + (Math.random() < 0.5 ? -length : length)), 0, width);
      } else {
        y = clamp(snap(y + (Math.random() < 0.5 ? -length : length)), 0, height);
      }
      points.push({ x, y });
    }

    traces.push({ points, flow: 0 });
    pads.push(points[0], points[points.length - 1]);
  }

  const chips = Array.from({ length: Math.floor((width * height) / 150000) }, () => {
    const w = GRID * 3;
    const h = GRID * 2;
    return { x: snap(Math.random() * (width - w)), y: snap(Math.random() * (height - h)), w, h, seed: Math.random() * Math.PI * 2 };
  });

  const vias = Array.from({ length: Math.floor((width * height) / 26000) }, () => ({
    x: snap(Math.random() * width),
    y: snap(Math.random() * height),
  }));

  const turrets = Array.from({ length: Math.floor((width * height) / 420000) }, () => {
    const restAngle = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
    return {
      baseX: Math.random() * width, baseY: Math.random() * height,
      len1: 10 + Math.random() * 6, len2: 9 + Math.random() * 5,
      angle1: restAngle, angle2: restAngle, restAngle,
      ease1: 0.05 + Math.random() * 0.04, ease2: 0.03 + Math.random() * 0.03,
      idlePhaseA: Math.random() * 1000, idlePhaseB: Math.random() * 1000,
    };
  });

  return { traces, pads, chips, vias, turrets };
}

/** A full-container PCB canvas background. Place your application inside `children`. */
export default function PcbCircuitBackground({ children, className = '', style }) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const worldRef = useRef({ traces: [], pads: [], chips: [], vias: [], turrets: [] });
  const pulsesRef = useRef([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!wrapper || !canvas || !context) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastTime = performance.now();
    let lastPulseAt = 0;

    function setup() {
      const { width, height } = wrapper.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * pixelRatio));
      canvas.height = Math.max(1, Math.floor(height * pixelRatio));
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.lineCap = 'round';
      context.lineJoin = 'round';
      worldRef.current = buildBoard(width, height);
      pulsesRef.current = [];
    }

    function draw(now) {
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const { traces, pads, chips, vias, turrets } = worldRef.current;
      const { width, height } = wrapper.getBoundingClientRect();
      const mouse = mouseRef.current;
      context.clearRect(0, 0, width, height);

      vias.forEach(({ x, y }) => {
        context.beginPath(); context.arc(x, y, 1, 0, Math.PI * 2);
        context.fillStyle = COLORS.dormant(0.12); context.fill();
      });

      chips.forEach((chip) => {
        const distance = mouse.active ? Math.hypot(mouse.x - chip.x - chip.w / 2, mouse.y - chip.y - chip.h / 2) : Infinity;
        const boost = mouse.active ? smoothBoost(distance, REACT_DIST) : 0;
        const flicker = reducedMotion ? 0.12 : 0.12 + 0.08 * Math.sin(now / 900 + chip.seed);
        const glow = clamp(flicker + boost, 0, 0.9);
        context.strokeStyle = boost > 0.15 ? `rgba(94,234,240,${0.25 + glow * 0.5})` : `rgba(217,154,91,${0.2 + glow * 0.4})`;
        context.lineWidth = 1;
        if (boost > 0.15) { context.shadowColor = COLORS.cyan; context.shadowBlur = 8 * boost; }
        context.strokeRect(chip.x, chip.y, chip.w, chip.h); context.shadowBlur = 0;
        for (let pin = chip.x + 6; pin < chip.x + chip.w; pin += 8) {
          context.beginPath(); context.moveTo(pin, chip.y); context.lineTo(pin, chip.y - 4);
          context.moveTo(pin, chip.y + chip.h); context.lineTo(pin, chip.y + chip.h + 4);
          context.strokeStyle = `rgba(217,154,91,${0.15 + glow * 0.25})`; context.stroke();
        }
      });

      traces.forEach((trace) => {
        let distance = Infinity;
        if (mouse.active) for (let index = 0; index < trace.points.length - 1; index += 1) {
          const a = trace.points[index]; const b = trace.points[index + 1];
          distance = Math.min(distance, distanceToSegment(mouse.x, mouse.y, a.x, a.y, b.x, b.y));
        }
        const near = mouse.active && distance < REACT_DIST;
        context.beginPath(); context.moveTo(trace.points[0].x, trace.points[0].y);
        trace.points.slice(1).forEach(({ x, y }) => context.lineTo(x, y));
        if (near) {
          trace.flow += 0.6; context.setLineDash([6, 6]); context.lineDashOffset = -trace.flow;
          context.strokeStyle = `rgba(94,234,240,${0.25 + (1 - distance / REACT_DIST) * 0.65})`;
          context.lineWidth = 1.5; context.shadowColor = COLORS.cyan; context.shadowBlur = 6 * (1 - distance / REACT_DIST);
        } else { context.setLineDash([]); context.strokeStyle = COLORS.dormant(0.14); context.lineWidth = 1; }
        context.stroke(); context.setLineDash([]); context.shadowBlur = 0;
      });

      if (!reducedMotion && now - lastPulseAt > 260 && pulsesRef.current.length < 28 && traces.length) {
        const trace = traces[Math.floor(Math.random() * traces.length)];
        pulsesRef.current.push({ trace, segment: Math.floor(Math.random() * (trace.points.length - 1)), t: 0, speed: 0.45 + Math.random() * 0.35 });
        lastPulseAt = now;
      }
      pulsesRef.current = pulsesRef.current.filter((pulse) => {
        pulse.t += pulse.speed * delta;
        if (pulse.t >= 1) return false;
        const a = pulse.trace.points[pulse.segment]; const b = pulse.trace.points[pulse.segment + 1];
        context.beginPath(); context.moveTo(a.x + (b.x - a.x) * Math.max(0, pulse.t - 0.12), a.y + (b.y - a.y) * Math.max(0, pulse.t - 0.12));
        context.lineTo(a.x + (b.x - a.x) * pulse.t, a.y + (b.y - a.y) * pulse.t);
        context.strokeStyle = 'rgba(217,154,91,0.9)'; context.lineWidth = 2; context.shadowColor = COLORS.copper; context.shadowBlur = 8;
        context.stroke(); context.shadowBlur = 0; return true;
      });

      pads.forEach(({ x, y }) => {
        const distance = mouse.active ? Math.hypot(x - mouse.x, y - mouse.y) : Infinity;
        const strength = distance < REACT_DIST ? 1 - distance / REACT_DIST : 0;
        context.beginPath(); context.arc(x, y, strength ? 2 + strength * 2 : 1.6, 0, Math.PI * 2);
        context.fillStyle = strength ? `rgba(94,234,240,${0.4 + strength * 0.6})` : 'rgba(217,154,91,0.35)';
        context.shadowColor = strength ? COLORS.cyan : 'transparent'; context.shadowBlur = 8 * strength;
        context.fill(); context.shadowBlur = 0;
      });

      turrets.forEach((turret) => {
        const target = mouse.active ? Math.atan2(mouse.y - turret.baseY, mouse.x - turret.baseX) : turret.restAngle + (reducedMotion ? 0 : Math.sin(now / 2000 + turret.idlePhaseA) * 0.16 + Math.cos(now / 2600 + turret.idlePhaseB) * 0.1);
        const ease = clamp(delta * 60, 0, 2);
        turret.angle1 = reducedMotion ? target : lerpAngle(turret.angle1, target, turret.ease1 * ease);
        turret.angle2 = reducedMotion ? target : lerpAngle(turret.angle2, turret.angle1, turret.ease2 * ease);
        const elbowX = turret.baseX + Math.cos(turret.angle1) * turret.len1; const elbowY = turret.baseY + Math.sin(turret.angle1) * turret.len1;
        const tipX = elbowX + Math.cos(turret.angle2) * turret.len2; const tipY = elbowY + Math.sin(turret.angle2) * turret.len2;
        const boost = mouse.active ? smoothBoost(Math.hypot(tipX - mouse.x, tipY - mouse.y), REACT_DIST) : 0;
        context.beginPath(); context.moveTo(turret.baseX, turret.baseY); context.lineTo(elbowX, elbowY); context.lineTo(tipX, tipY);
        context.strokeStyle = `rgba(150,178,192,${0.3 + boost * 0.4})`; context.lineWidth = 1.2; context.stroke();
        context.beginPath(); context.arc(tipX, tipY, 1.8 + boost * 1.6, 0, Math.PI * 2);
        context.fillStyle = `rgba(94,234,240,${0.35 + boost * 0.55})`; context.fill();
      });
    }

    const requestNextFrame = (now) => { draw(now); animationFrameRef.current = requestAnimationFrame(requestNextFrame); };
    const redraw = () => draw(performance.now());
    const onPointerMove = (event) => {
      const rect = wrapper.getBoundingClientRect();
      mouseRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
      if (reducedMotion) redraw();
    };
    const onPointerLeave = () => { mouseRef.current.active = false; if (reducedMotion) redraw(); };
    const onResize = () => { setup(); redraw(); };

    setup();
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(wrapper);
    wrapper.addEventListener('pointermove', onPointerMove);
    wrapper.addEventListener('pointerleave', onPointerLeave);
    if (reducedMotion) redraw(); else animationFrameRef.current = requestAnimationFrame(requestNextFrame);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      resizeObserver.disconnect();
      wrapper.removeEventListener('pointermove', onPointerMove);
      wrapper.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={className} style={{ position: 'relative', minHeight: '100vh', width: '100%', overflow: 'hidden', background: 'linear-gradient(160deg, #070a0e 0%, #0c131b 55%, #090d12 100%)', ...style }}>
      <canvas ref={canvasRef} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}
