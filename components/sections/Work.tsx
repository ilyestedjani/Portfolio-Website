import { ArrowUpRight, Boxes, BrainCircuit, ChartScatter, Github, Network, ScanEye, Workflow } from "lucide-react";
import Section from "@/components/ui/Section";
import { featured, projects, skills } from "@/data/site";

const logos = [["c", "C"], ["python", "Python"], ["java", "Java"], ["numpy", "NumPy"]];
const tools = [["git", "Git"], ["github", "GitHub"], ["vscode", "VS Code"]];
const Logo = ({ id }: { id: string }) => (<span className="grid size-14 place-items-center rounded-xl bg-white"><img src={`/logos/${id}.svg`} alt="" width={34} height={34} loading="lazy" /></span>);

const icons = { "Data structures": Network, Algorithms: Workflow, "Object-oriented programming": Boxes, "Artificial intelligence": BrainCircuit, "Machine learning": ChartScatter, "Computer vision": ScanEye };

export default function Work() {
  return (<>
    <Section id="skills" title="Skills">
      {[logos, tools].map((set, i) => (
        <ul key={i} aria-label={i ? "Tools" : "Programming"} className="mb-6 flex flex-wrap gap-x-10 gap-y-4">{set.map(([id, name]) => (
          <li key={id} className="flex items-center gap-3 font-display text-lg"><Logo id={id} />{name}</li>))}</ul>))}
      <dl className="mt-12 grid gap-8 sm:grid-cols-2">{["Computer science", "Areas of interest"].map((k) => (
        <div key={k}><dt className="font-display text-lg text-accent">{k}</dt><dd><ul className="mt-4 space-y-3">{skills[k].map((s) => { const Icon = icons[s as keyof typeof icons]; return (<li key={s} className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-accent ring-1 ring-fg/10"><Icon size={22} aria-hidden /></span>{s}</li>); })}</ul></dd></div>))}</dl>
    </Section>
    <Section id="projects" title="Projects">
      <a href={featured.demo} target="_blank" rel="noreferrer" className="group block rounded-3xl bg-surface p-7 ring-1 ring-fg/10 transition hover:ring-accent sm:p-12">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-5xl font-bold sm:text-7xl">{featured.title}</h3>
          <ArrowUpRight className="size-9 shrink-0 text-accent transition group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>
        <p className="mt-6 max-w-md text-lg text-muted">{featured.description}</p>
        <p className="mt-8 text-sm">{featured.tech.join(", ")}</p>
        <span className="mt-2 block font-medium text-accent">Visit the live project</span>
      </a>
      <ul className="mt-6 divide-y divide-fg/10">{projects.map((p) => (
        <li key={p.title}><a href={p.repo} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-5 transition-colors hover:text-accent">
          <span><span className="block font-display text-xl">{p.title}</span><span className="text-sm text-muted">{p.description}</span></span>
          <Github className="shrink-0" size={20} aria-label="GitHub repository" />
        </a></li>))}</ul>
    </Section>
  </>);
}
