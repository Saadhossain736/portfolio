"use client";
import { useT } from "@/lib/prefs";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderCode } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "BornoWear",
    category: "E-Commerce",
    description:
      "A modern e-commerce platform featuring product browsing, advanced filtering, shopping cart, secure checkout and a complete shopping experience.",
    image: "/images/projects/bornowear.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Creative Portfolio",
    category: "Portfolio Website",
    description:
      "A visually engaging developer portfolio with smooth animations, modern layouts and responsive design.",
    image: "/images/projects/portfolio.png",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "TaskFlow",
    category: "Productivity App",
    description:
      "A task management application designed to organize daily activities, track progress and improve productivity.",
    image: "/images/projects/taskflow.png",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Modern Business",
    category: "Business Website",
    description:
      "A clean and professional business website with engaging sections, responsive layouts and intuitive navigation.",
    image: "/images/projects/business.png",
    technologies: ["Next.js", "TypeScript", "CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

function ProjectLinks({
  liveUrl,
  githubUrl,
}: {
  liveUrl: string;
  githubUrl: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Link
        href={liveUrl}
        target="_blank"
        aria-label="View live project"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/70 text-muted-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <ExternalLink className="h-4 w-4" />
      </Link>

      <Link
        href={githubUrl}
        target="_blank"
        aria-label="View source code"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/70 text-muted-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <FaGithub className="h-4 w-4" />
      </Link>
    </div>
  );
}

export default function Projects() {
  const t = useT();
  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32"
    >

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t("Featured")}{" "}
              <span className="">
                {t("Projects")}
              </span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-muted-foreground sm:text-lg">
              {t("A collection of projects that showcase my skills, creativity and passion for building digital experiences.")}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FolderCode className="h-4 w-4 text-primary" />
            {t("Selected Projects")}
          </div>
        </motion.div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/50 backdrop-blur-xl"
        >
          <div className="grid lg:grid-cols-2">
            {/* Project Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-muted lg:aspect-auto lg:min-h-[430px]">
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/30 to-transparent" />

              <Image
                onError={(e) => (e.currentTarget.style.display = "none")}
                src={featuredProject.image}
                alt={featuredProject.title}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <span className="absolute left-5 top-5 z-20 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                {t("Featured Project")}
              </span>
            </div>

            {/* Project Details */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <span className="text-sm font-semibold text-primary">
                {featuredProject.category}
              </span>

              <h3 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {t(featuredProject.title)}
              </h3>

              <p className="mt-5 leading-8 text-muted-foreground">
                {t(featuredProject.description)}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {featuredProject.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-border bg-background/70 px-3 py-2 text-xs font-medium text-muted-foreground"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex items-center justify-between border-t border-border/70 pt-6">
                <span className="text-sm text-muted-foreground">
                  {t("Explore Project")}
                </span>

                <ProjectLinks
                  liveUrl={featuredProject.liveUrl}
                  githubUrl={featuredProject.githubUrl}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Projects */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-border/70 bg-card/50 transition-all duration-300 hover:border-primary/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60" />

                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold tracking-tight">
                    {t(project.title)}
                  </h3>

                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group- group-hover:translate-x-1 group-hover:text-primary" />
                </div>

                <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">
                  {t(project.description)}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-border/70 pt-5">
                  <ProjectLinks
                    liveUrl={project.liveUrl}
                    githubUrl={project.githubUrl}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
