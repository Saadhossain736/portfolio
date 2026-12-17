"use client";
import { useT, usePrefs, accents } from "@/lib/prefs";
import Link from "next/link";
import { useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const t = useT();
  const { lang, accent, toggleLang, setAccent } = usePrefs();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="fixed top-0 z-50 w-full border border-border/50 bg-background/70 shadow-sm transition-all duration-300">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="#home" className="text-2xl font-bold tracking-tight">
          Saad<span className="text-primary">.</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {t(link.label)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {(Object.keys(accents) as (keyof typeof accents)[]).map((a) => (
              <button key={a} aria-label={`${a} color`} aria-pressed={accent === a} onClick={() => setAccent(a)} style={{ background: accents[a] }} className={`h-4 w-4 rounded-full ${accent === a ? "ring-2 ring-foreground/60 ring-offset-2 ring-offset-background" : ""}`} />
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={toggleLang}>{lang === "en" ? "বাং" : "EN"}</Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun className="hidden h-5 w-5 dark:block" />
            <Moon className="block h-5 w-5 dark:hidden" />
          </Button>

          <Button
            nativeButton={false}
            className="hidden lg:inline-flex"
            render={
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
              />
            }
          >
            {t("Hire Me")}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background/95 px-5 py-5 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {t(link.label)}
              </Link>
            ))}

            <Button
              nativeButton={false}
              render={<Link href="#contact" />}
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("Hire Me")}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
