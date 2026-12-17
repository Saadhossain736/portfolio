"use client";
import { useT } from "@/lib/prefs";
import { motion } from "framer-motion";
import {
  MonitorSmartphone,
  Code2,
  PanelsTopLeft,
  MousePointerClick,
  ShoppingCart,
  RefreshCw,
  UserRound,
  Building2,
  Bug,
  Sparkles,
  Settings,
  ClipboardCheck,
} from "lucide-react";

const services = [
  {
    title: "Responsive Website Development",
    description:
      "Building modern websites that adapt smoothly to mobile, tablet and desktop screens.",
    icon: MonitorSmartphone,
  },
  {
    title: "Frontend Development",
    description:
      "Developing interactive and user-friendly web interfaces with modern frontend technologies.",
    icon: Code2,
  },
  {
    title: "Figma to Website",
    description:
      "Turning Figma designs into responsive and pixel-conscious web interfaces.",
    icon: PanelsTopLeft,
  },
  {
    title: "Landing Page Development",
    description:
      "Creating engaging landing pages for products, businesses and marketing campaigns.",
    icon: MousePointerClick,
  },
  {
    title: "E-Commerce Frontend",
    description:
      "Building modern online store interfaces with product listings and shopping experiences.",
    icon: ShoppingCart,
  },
  {
    title: "Website Redesign & Improvement",
    description:
      "Improving existing websites with modern layouts, better usability and responsive design.",
    icon: RefreshCw,
  },
  {
    title: "Portfolio Website Development",
    description:
      "Creating professional personal portfolios to showcase skills, work and achievements.",
    icon: UserRound,
  },
  {
    title: "Business Website Development",
    description:
      "Developing professional websites that help businesses present their services online.",
    icon: Building2,
  },
  {
    title: "Website Bug Fixing",
    description:
      "Identifying and fixing frontend issues, layout problems and interface bugs.",
    icon: Bug,
  },
  {
    title: "Website Animation",
    description:
      "Adding smooth animations and interactive effects to improve user experience.",
    icon: Sparkles,
  },
  {
    title: "Website Maintenance",
    description:
      "Updating website content, fixing issues and keeping existing interfaces maintained.",
    icon: Settings,
  },
  {
    title: "Form Development & Validation",
    description:
      "Creating user-friendly forms with input handling and proper validation.",
    icon: ClipboardCheck,
  },
];

export default function Services() {
  const t = useT();
  return (
    <section
      id="services"
      className="relative overflow-hidden px-5 py-16 sm:px-8 lg:py-20"
    >

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            My <span className="">{t("Services")}</span>
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            {t("I help turn ideas into modern, responsive and user-friendly web experiences through thoughtful frontend development.")}
          </p>
        </motion.div>

        {/* Compact Services Grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: (index % 3) * 0.07,
                }}
                className="group flex gap-4 rounded-2xl border border-border/70 bg-card/40 p-4 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-card/80 hover:shadow-lg sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-[15px] font-semibold leading-6 tracking-tight">
                    {t(service.title)}
                  </h3>

                  <p className="mt-1.5 text-xs leading-6 text-muted-foreground sm:text-[13px]">
                    {t(service.description)}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
