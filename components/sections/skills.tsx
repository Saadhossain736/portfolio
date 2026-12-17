"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useT } from "@/lib/prefs";

const tabs: Record<string, string[]> = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Redux Toolkit", "TanStack Query", "Zustand", "React Hook Form", "Zod"],
  Styling: ["Tailwind CSS", "Bootstrap", "shadcn/ui", "Material UI", "Framer Motion", "CSS Animations", "Flexbox & Grid"],
  Backend: ["Node.js", "Express.js", "MongoDB", "Supabase", "PostgreSQL", "Authentication"],
  Tools: ["Git", "GitHub", "VS Code", "npm", "pnpm", "Postman", "Vercel", "Chrome DevTools"],
};

export default function Skills() {
  const t = useT();
  const [active, setActive] = useState("Frontend");
  return (
    <section id="skills" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("Technical Skills")}</h2>
        <div className="mt-8 inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-border bg-card p-1">
          {Object.keys(tabs).map((name) => (
            <button key={name} aria-pressed={active === name} onClick={() => setActive(name)} className={`relative rounded-full px-4 py-2 text-sm font-medium ${active === name ? "text-primary-foreground" : "text-muted-foreground"}`}>
              {active === name && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative">{name}</span>
            </button>
          ))}
        </div>
        <ul key={active} className="mt-8 flex flex-wrap justify-center gap-3">
          {tabs[active].map((skill, i) => (
            <motion.li key={skill} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
              {skill}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
