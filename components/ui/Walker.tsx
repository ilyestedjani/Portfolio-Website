"use client";
import { useEffect, useRef } from "react";
import { avatarMarkup } from "./avatarMarkup";

const SPEED = 260; // pixels per second

// The avatar walks along the bottom of the screen toward the viewer's pointer.
export default function Walker() {
  const track = useRef<HTMLDivElement>(null);
  const walker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = track.current, el = walker.current;
    if (!area || !el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = () => area.clientWidth - el.offsetWidth;
    let x = max(), goal = x, last = 0, trail = 0, frame = 0;

    const draw = () => { el.style.transform = `translateX(${x}px)`; };
    const bit = () => {
      const s = document.createElement("span");
      s.className = "bit";
      s.textContent = ["1", "10", "010101", "101010"][Math.floor(Math.random() * 4)];
      s.style.left = `${x + el.offsetWidth / 2}px`;
      s.onanimationend = () => s.remove();
      area.appendChild(s);
    };
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const gap = goal - x;
      const walking = Math.abs(gap) > 2;
      el.classList.toggle("walking", walking);
      if (walking) {
        x += Math.sign(gap) * Math.min(Math.abs(gap), SPEED * dt);
        el.dataset.dir = gap < 0 ? "left" : "right";
        if (now - trail > 220) { trail = now; bit(); }
        draw();
        frame = requestAnimationFrame(step);
      } else frame = 0;
    };
    const follow = (e: PointerEvent) => {
      goal = Math.min(Math.max(e.clientX - el.offsetWidth / 2, 0), max());
      if (still) { x = goal; draw(); }
      else if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    };
    const resize = () => { x = Math.min(x, max()); goal = x; draw(); };

    draw();
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={track} aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-28 sm:h-40">
      <div ref={walker} data-dir="left" className="walker absolute bottom-1 left-0">
        <svg viewBox="60 30 270 405" className="h-28 w-auto sm:h-40" dangerouslySetInnerHTML={{ __html: avatarMarkup }} />
      </div>
    </div>
  );
}
