import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { bg: v("bg"), surface: v("surface"), fg: v("fg"), muted: v("muted"), accent: v("accent") },
    fontFamily: { display: ["'Bricolage Grotesque Variable'", "sans-serif"], sans: ["'Instrument Sans Variable'", "sans-serif"] },
  } },
} satisfies Config;
