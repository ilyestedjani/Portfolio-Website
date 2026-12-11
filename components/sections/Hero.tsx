"use client";
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = { hide: { y: "105%" }, show: { y: 0, transition: { duration: 0.9, ease } } };
const fade = { hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8 } } };
export default function Hero() {
  const still = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 16);
    rx.set(((e.clientY - b.top) / b.height - 0.5) * -16);
  };
  const rest = () => { rx.set(0); ry.set(0); };
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial="hide" animate="show" transition={{ staggerChildren: 0.12 }} className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.35fr_1fr] lg:py-16">
        <div>
          <h1 aria-label={site.name} className="text-[clamp(3.75rem,13vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.04em]">
            {site.name.split(" ").map((w) => (<span key={w} aria-hidden className="block overflow-hidden pb-2"><motion.span variants={rise} className="block">{w}</motion.span></span>))}
          </h1>
          <motion.div variants={fade}>
            <p className="mt-6 font-display text-xl text-accent sm:text-2xl">{site.headline}</p>
            <p className="mt-4 max-w-md text-lg text-muted">{site.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="btn-primary">Explore My Work</a>
              <a href="#contact" className="btn-ghost">Get in touch</a>
            </div>
          </motion.div>
        </div>
        <motion.div animate={still ? undefined : { y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="mx-auto w-full max-w-sm">
          <motion.div onPointerMove={tilt} onPointerLeave={rest} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} className="relative">
            <div aria-hidden className="halo absolute -inset-3 overflow-hidden rounded-t-full" />
            <motion.img src="/ilyes.webp" alt={`Portrait of ${site.name}`} width={960} height={1200} fetchPriority="high"
              initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.2, ease, delay: 0.2 }}
              className="relative aspect-[4/5] w-full rounded-t-full object-cover" />
          </motion.div>
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}
