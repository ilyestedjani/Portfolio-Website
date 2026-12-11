import Section from "@/components/ui/Section";
import { achievements, education, languages } from "@/data/site";

export default function Profile() {
  const [first, ...rest] = achievements;
  return (<>
    <Section id="about" title="About me">
      <p className="max-w-2xl font-display text-2xl leading-snug sm:text-3xl">I’m a second-year Computer Science student at the University of El Oued, passionate about Artificial Intelligence, software development, and entrepreneurship.</p>
      <p className="mt-6 max-w-xl text-muted">My goal is to explore and advance emerging technologies to create innovative solutions that empower Deaf and hard-of-hearing people, improve accessibility, and break communication barriers.</p>
      <p className="mt-4 max-w-xl text-muted">I believe technology should create opportunities for everyone, without limitations.</p>
      <p className="mt-6 text-sm text-accent">Languages: {languages.join(", ")}</p>
      <ul className="mt-12 divide-y divide-fg/10 border-y border-fg/10">{education.map(([t, w, d]) => (
        <li key={t} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto]"><div><h3 className="text-lg font-semibold">{t}</h3><p className="text-muted">{w}</p></div><p className="text-sm text-accent">{d}</p></li>))}</ul>
    </Section>
    <Section id="achievements" title="Achievements">
      <h3 className="text-4xl font-semibold leading-tight sm:text-6xl">{first[0]}</h3>
      <p className="mt-4 text-lg text-accent">{first[1]}</p>
      {rest.map(([t, d]) => (<div key={t} className="mt-10 border-l-2 border-accent pl-5"><h3 className="text-xl font-semibold">{t}</h3><p className="text-muted">{d}</p></div>))}
    </Section>
  </>);
}
