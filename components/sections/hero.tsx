"use client";
import { useT } from "@/lib/prefs";
import { useEffect, useState } from "react";
import { FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Saadhossain736",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/saad-hossain-7784012a4/?skipRedirect=true",
    icon: FaLinkedin,
  },
];

const titles = ["Front-End Developer", "Web Developer", "UI Developer", "React & Next.js Developer"];

function Typing() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = titles[i];
  useEffect(() => {
    const full = !deleting && n === word.length;
    const id = setTimeout(() => {
      if (full) setDeleting(true);
      else if (deleting && n === 0) { setDeleting(false); setI((i + 1) % titles.length); }
      else setN(n + (deleting ? -1 : 1));
    }, full ? 1600 : deleting ? 40 : 85);
    return () => clearTimeout(id);
  }, [n, deleting, i, word]);
  return (
    <h2 className="mt-5 min-h-[2.5em] text-2xl text-primary sm:min-h-[1.4em] sm:text-3xl" aria-label={titles.join(", ")}>
      <span aria-hidden>{word.slice(0, n)}<span className="animate-pulse">|</span></span>
    </h2>
  );
}

export default function Hero() {
  const t = useT();
  return (
    <section id="home" className="overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:flex lg:min-h-screen lg:items-center">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {t("Available for work")}
          </p>
          <h1 className="mt-6 text-6xl font-semibold leading-[0.95] tracking-tighter sm:text-8xl">
            Saad Hossain
          </h1>
          <Typing />
          <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
            {t("I build responsive, user-friendly websites with Next.js and React, with close attention to clean design.")}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="#projects" className="rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90">
              {t("View my work")}
            </Link>
            <Link href="#contact" className="rounded-full border border-border px-7 py-3.5 font-semibold transition-colors hover:border-primary">
              {t("Contact me")}
            </Link>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="ml-1 p-2 text-muted-foreground transition-colors hover:text-primary">
                <Icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="relative mx-auto aspect-square w-[82%] max-w-sm">
          <div className="absolute -inset-3 animate-[spin_8s_linear_infinite] rounded-full bg-[conic-gradient(var(--primary),transparent_35%,var(--primary)_60%,transparent_90%)] motion-reduce:animate-none" />
          <div className="absolute inset-0 overflow-hidden rounded-full border-8 border-background bg-muted">
            <Image src="/images/profile.jpeg" alt="Saad Hossain" fill priority sizes="384px" className="object-cover object-top" />
          </div>
          <div className="pointer-events-none absolute -inset-7 animate-[spin_24s_linear_infinite] motion-reduce:animate-none">
            {[FaReact, SiNextdotjs, SiTailwindcss, SiTypescript].map((Icon, i) => (
              <div key={i} className="absolute inset-0" style={{ rotate: `${i * 90 + 45}deg` }}>
                <span style={{ rotate: `${-(i * 90 + 45)}deg` }} className="absolute left-1/2 top-0 -ml-5 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-primary shadow-md">
                  <Icon className="h-5 w-5 animate-[spin_24s_linear_infinite_reverse] motion-reduce:animate-none" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
