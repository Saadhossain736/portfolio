"use client";
import { useT } from "@/lib/prefs";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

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

export default function Footer() {
  const t = useT();
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-border/60">
      {/* Background Decorations */}

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Main Footer */}
        <div className="grid gap-10 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">

          {/* Brand */}
          <div>
            <Link
              href="#home"
              className="group inline-flex items-center text-3xl font-bold tracking-tight"
            >
              Saad
              <span className="">
                .
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              I'm a Front-End Developer passionate about creating
              modern, responsive and user-friendly web experiences.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-card/50 text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-lg hover:shadow-primary/10"
                  >
                    <Icon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              {t("Quick Links")}
            </h3>

            <nav
              aria-label="Footer navigation"
              className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4"
            >
              {navigationLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                >
                  <span className="h-1 w-1 rounded-full bg-primary/50 transition-all duration-200 group-hover:scale-150 group-hover:bg-primary" />
                  {t(link.label)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Let's Connect */}
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                {t("Let's Connect")}
              </h3>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-7 text-muted-foreground">
              Have an idea or a project in mind? Let's work together
              and build something meaningful.
            </p>

            <Link
              href="#contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-primary/30"
            >
              {t("Get In Touch")}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-border/60 py-6 sm:flex-row">
          <p className="text-center text-xs text-muted-foreground sm:text-sm">
            © 2026 Saad Hossain. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-4 py-2.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary sm:text-sm"
          >
            {t("Back to Top")}
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-" />
          </button>
        </div>
      </div>
    </footer>
  );
}
