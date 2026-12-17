"use client";
import { useT } from "@/lib/prefs";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Layout,
  Sparkles,
  Terminal,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    number: "01",
    title: "Clean Code",
    description:
      "Writing clean, maintainable and reusable code that makes projects easier to scale.",
  },
  {
    icon: Layout,
    number: "02",
    title: "Responsive Design",
    description:
      "Building modern interfaces that look and work great across different screen sizes.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "User Experience",
    description:
      "Creating intuitive and engaging digital experiences with attention to every detail.",
  },
];

export default function About() {
  const t = useT();
  return (
    <section id="about" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {t("A Little About")} <span className="">{t("Me")}</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Main About Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-7 sm:p-10 lg:col-span-2"
          >

            <div className="relative">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {t("Who I Am")}
              </div>

              <h3 className="max-w-2xl text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-4xl">
                {t("Turning ideas into")}{" "}
                <span className="text-primary">{t("meaningful")}</span>{" "}
                {t("digital experiences.")}
              </h3>

              <div className="mt-7 max-w-2xl space-y-4 text-base leading-8 text-muted-foreground">
                <p>
                  {t("I'm Saad Hossain, a Front-End Developer passionate about building modern, responsive and user-friendly web experiences. I focus on creating clean interfaces that combine thoughtful design with functional development.")}
                </p>

                <p>
                  {t("I enjoy turning ideas into interactive digital experiences, writing maintainable code and continuously improving my development skills.")}
                </p>
              </div>

              <div className="mt-9 flex items-center gap-2 text-sm font-medium text-primary">
                {t("More About My Journey")}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group- group-hover:translate-x-1" />
              </div>
            </div>
          </motion.div>

          {/* Developer Mindset Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-primary/10 via-card/70 to-primary/10 p-7 sm:p-9"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                <Terminal className="h-7 w-7" />
              </div>

              <h3 className="mt-8 text-2xl font-bold">
                {t("My Development Mindset")}
              </h3>

              <p className="mt-4 leading-7 text-muted-foreground">
                {t("Good development is more than just writing code. It’s about solving problems, paying attention to details and creating experiences people enjoy using.")}
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-border/60 pt-5">
              <span className="text-sm text-muted-foreground">
                {t("Always learning")}
              </span>
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
          </motion.div>
        </div>

        {/* Highlight Cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {highlights.map(({ icon: Icon, number, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group rounded-2xl border border-border/70 bg-card/50 p-7 transition-all duration-300 hover:border-primary/40 hover:bg-card/80"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>

                <span className="text-sm font-medium text-muted-foreground/50">
                  {number}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-semibold">{t(title)}</h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {t(description)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
