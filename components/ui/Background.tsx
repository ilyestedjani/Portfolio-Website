"use client";
import { useEffect, useRef } from "react";

// A drifting neural network that links to the pointer.
export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0, mouse = { x: -999, y: -999 };
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const nw = window.innerWidth, nh = window.innerHeight, changed = nw !== w;
      w = nw; h = nh; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (changed) nodes = Array.from({ length: Math.min(80, Math.round((w * h) / 16000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const rgb = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().split(" ").join(",");
      const line = (a: { x: number; y: number }, b: { x: number; y: number }, max: number) => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > max) return;
        ctx.strokeStyle = `rgba(${rgb},${0.22 * (1 - d / max)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      };
      ctx.fillStyle = `rgba(${rgb},0.4)`;
      nodes.forEach((n, i) => {
        if (!still) { n.x = (n.x + n.vx + w) % w; n.y = (n.y + n.vy + h) % h; }
        ctx.beginPath(); ctx.arc(n.x, n.y, 1.6, 0, 7); ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) line(n, nodes[j], 130);
        line(n, mouse, 190);
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    const resize = () => { size(); if (still) draw(); };
    const move = (e: PointerEvent) => { mouse = { x: e.clientX, y: e.clientY }; };
    size(); draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
