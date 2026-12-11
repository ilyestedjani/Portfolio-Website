"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { site } from "@/data/site";

const links = [["about", "About"], ["achievements", "Achievements"], ["skills", "Skills"], ["projects", "Projects"], ["contact", "Contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { io.disconnect(); window.removeEventListener("keydown", esc); };
  }, []);
  const toggle = () => {
    const light = document.documentElement.classList.toggle("light");
    try { localStorage.theme = light ? "light" : "dark"; } catch {}
  };
  return (
    <header className="sticky top-0 z-20 border-b border-fg/10 bg-bg/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-6xl items-center px-6">
        <a href="#main" aria-label={`${site.name}, home`}><img src="/logo.svg" alt="IT" width={36} height={36} /></a>
        <ul className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] flex-col gap-2 overflow-y-auto bg-bg px-6 pt-8 font-display text-3xl lg:static lg:ml-auto lg:flex lg:h-auto lg:flex-row lg:gap-8 lg:overflow-visible lg:bg-transparent lg:p-0 lg:font-sans lg:text-sm`}>
          {links.map(([id, label]) => (
            <li key={id} className="relative">
              <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined} className={`block py-2 hover:text-fg ${active === id ? "text-accent lg:text-fg" : "text-muted"}`}>{label}</a>
              {active === id && <motion.span layoutId="mark" className="absolute inset-x-0 bottom-0 hidden h-0.5 bg-accent lg:block" />}
            </li>))}
        </ul>
        <button onClick={toggle} aria-label="Switch colour theme" className="ml-auto grid size-11 place-items-center lg:ml-6">
          <Sun size={20} className="[.light_&]:hidden" /><Moon size={20} className="hidden [.light_&]:block" />
        </button>
        <button className="grid size-11 place-items-center lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  );
}
