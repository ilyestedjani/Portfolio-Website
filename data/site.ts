export const site = {
  name: "Ilyes Tedjani",
  headline: "Computer Science Student | Software Developer",
  intro: "I build software and explore artificial intelligence, with the aim of making technology accessible to everyone.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  email: "ilyestedjani06@gmail.com",
  github: "https://github.com/ilyestedjani",
  linkedin: "https://www.linkedin.com/in/ilyes-tedjani/",
  instagram: "https://www.instagram.com/ilyes.tedjani/",
};
export const achievements = [
  ["National first place, Hearing Disability Category", "Algerian Baccalaureate 2025."],
  ["Recognised at a presidential ceremony", "Honoured for the Baccalaureate result."],
];
export const education = [
  ["Bachelor’s degree in Computer Science", "University of El Oued", "Second year, in progress"],
  ["Algerian Baccalaureate", "Algeria", "2025"],
];
export const skills: Record<string, string[]> = {
  Programming: ["C", "Python", "Java"],
  "Computer science": ["Data structures", "Algorithms", "Object-oriented programming"],
  "Areas of interest": ["Artificial intelligence", "Machine learning", "Computer vision"],
  Tools: ["Git", "GitHub", "VS Code"],
};
export const languages = ["Arabic", "English", "French"];
type Project = { title: string; description: string; tech: string[]; repo?: string; demo?: string };
const gh = site.github;
export const featured: Project = { title: "PARTIVO", description: "My car parts project, also known as PiecesDZ. It is online and open to visit.", tech: ["Google Sites", "Google Apps Script"], demo: "https://sites.google.com/view/piecesdz" };
export const projects: Project[] = [
  { title: "SM2 Lab 1", description: "Python lab work.", tech: ["Python"], repo: `${gh}/sm2-lab1-ilyestedjani` },
  { title: "My first project", description: "An early experiment in C.", tech: ["C"], repo: `${gh}/myfirstproject` },
];
