"use client";
import { useT } from "@/lib/prefs";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  Send,
  User,
  ArrowUpRight,
  LoaderCircle,
  Sparkles,
  MessageSquare,
} from "lucide-react";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject cannot exceed 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000, "Message cannot exceed 5000 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    title: "Email Me",
    value: "saadhosssan@gmail.com",
    href: "mailto:saadhosssan@gmail.com",
    icon: Mail,
    description: "Drop me an email anytime",
  },
  {
    title: "WhatsApp",
    value: "+8801925973736",
    href: "https://wa.me/8801925973736",
    icon: MessageCircle,
    description: "Let's have a quick conversation",
  },
];

export default function Contact() {
  const t = useT();
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result: {
        success?: boolean;
        message?: string;
      } = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message.");
      }

      setStatus({
        type: "success",
        message: result.message || "Message sent successfully!",
      });

      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-20 sm:px-8 lg:py-24">
      {/* Background Decorations */}

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
            <Sparkles className="h-4 w-4" />
            {t("Get In Touch")}
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Let's Work{" "}
            <span className="">
              {t("Together")}
            </span>
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground sm:text-lg">
            {t("Have a project in mind or need a website for your business? I'd love to hear from you. Let's create something great together.")}
          </p>
        </motion.div>

        {/* Contact Content */}
        <div className="mt-14 grid items-start gap-8 lg:mt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <div>
              <span className="text-sm font-semibold text-primary">
                CONTACT INFORMATION
              </span>

              <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                {t("Let's Talk About Your Project")}
              </h3>

              <p className="mt-4 max-w-md leading-8 text-muted-foreground">
                Whether you need a new website, want to improve an existing
                one, or just have a question, feel free to reach out.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="mt-9 space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    target={
                      item.title === "WhatsApp" ? "_blank" : undefined
                    }
                    rel={
                      item.title === "WhatsApp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary/[0.03]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-muted-foreground">
                        {t(item.title)}
                      </p>

                      <p className="mt-1 break-all font-semibold">
                        {item.value}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {t(item.description)}
                      </p>
                    </div>

                    <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group- group-hover:translate-x-1 group-hover:text-primary" />
                  </motion.a>
                );
              })}
            </div>

            {/* Availability Card */}
            <div className="mt-7 rounded-2xl border border-border/70 bg-gradient-to-br from-primary/[0.08] to-primary/[0.08] p-5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
                </div>

                <p className="font-semibold">Open to New Opportunities</p>
              </div>

              <p className="mt-2 pl-6 text-sm leading-6 text-muted-foreground">
                Have an interesting project? I'm always happy to discuss
                new ideas and collaborations.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 shadow-xl shadow-black/5 sm:p-8 lg:p-9"
          >
            {/* Form Decoration */}

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MessageSquare className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {t("Send Me a Message")}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t("I'd love to hear from you.")}
                  </p>
                </div>
              </div>

              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mt-8 space-y-5"
                noValidate
              >
                {/* Name & Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Controller
                    name="name"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="name">
                          {t("Your Name")}
                        </FieldLabel>

                        <div className="relative">
                          <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                          <Input
                            {...field}
                            id="name"
                            placeholder="John Doe"
                            autoComplete="name"
                            aria-invalid={fieldState.invalid}
                            className="h-12 rounded-xl border-border/70 bg-background/60 pl-10 transition-colors focus-visible:border-primary"
                          />
                        </div>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="email">
                          {t("Your Email")}
                        </FieldLabel>

                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                          <Input
                            {...field}
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            autoComplete="email"
                            aria-invalid={fieldState.invalid}
                            className="h-12 rounded-xl border-border/70 bg-background/60 pl-10 transition-colors focus-visible:border-primary"
                          />
                        </div>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                {/* Subject */}
                <Controller
                  name="subject"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="subject">
                        {t("Subject")}
                      </FieldLabel>

                      <Input
                        {...field}
                        id="subject"
                        placeholder="Project Inquiry"
                        aria-invalid={fieldState.invalid}
                        className="h-12 rounded-xl border-border/70 bg-background/60 transition-colors focus-visible:border-primary"
                      />

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Message */}
                <Controller
                  name="message"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="message">
                        {t("Your Message")}
                      </FieldLabel>

                      <Textarea
                        {...field}
                        id="message"
                        rows={5}
                        placeholder={t("Tell me about your project...")}
                        aria-invalid={fieldState.invalid}
                        className="min-h-36 resize-none rounded-xl border-border/70 bg-background/60 transition-colors focus-visible:border-primary"
                      />

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Status Message */}
                {status && (
                  <p
                    role={status.type === "success" ? "status" : "alert"}
                    className={`rounded-xl border p-3 text-sm ${
                      status.type === "success"
                        ? "border-green-500/20 bg-green-500/10 text-green-600"
                        : "border-destructive/20 bg-destructive/10 text-destructive"
                    }`}
                  >
                    {status.message}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {form.formState.isSubmitting ? (
                    <>
                      Sending...
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      {t("Send Message")}
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
