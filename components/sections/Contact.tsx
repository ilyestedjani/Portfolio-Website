"use client";
import { FormEvent } from "react";
import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import Section from "@/components/ui/Section";
import { site } from "@/data/site";

export default function Contact() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio message")}&body=${encodeURIComponent(body)}`;
  };
  const links = [[Mail, `mailto:${site.email}`, site.email], [Github, site.github, "GitHub"], [Linkedin, site.linkedin, "LinkedIn"], [Instagram, site.instagram, "Instagram"]] as const;
  return (
    <Section id="contact" title="Contact">
      <ul className="mb-10 flex flex-wrap gap-6">{links.map(([Icon, href, label]) => (
        <li key={label}><a href={href} className="flex items-center gap-2 hover:text-accent"><Icon size={18} />{label}</a></li>))}</ul>
      <form onSubmit={send} className="grid max-w-xl gap-4">
        <label>Name<input name="name" required autoComplete="name" className="field" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" className="field" /></label>
        <label>Message<textarea name="message" required rows={5} className="field" /></label>
        <button className="btn-primary justify-self-start">Open in email app</button>
      </form>
    </Section>
  );
}
