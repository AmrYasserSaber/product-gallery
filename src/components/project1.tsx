"use client";

import { motion, useInView } from "framer-motion";
import { ChevronDown, Code2, Download, Mail, MapPin } from "lucide-react";
import { useRef, type ReactNode } from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const profile = {
  firstName: "Amr",
  lastName: "Yasser",
  displayName: "Amr Yasser",
  initials: "AY",
  title: "Full-Stack Software Engineer",
  tagline:
    "I build clear, accessible web interfaces and enjoy shipping small tools that solve real problems.",
  email: "amr.yassr.2@gmail.com",
  location: "Cairo, Egypt",
} as const;

const heroStack = [
  { label: "Python", iconClass: "fa-brands fa-python" },
  { label: "TypeScript", iconClass: "fa-brands fa-js" },
  { label: "FastAPI", iconClass: "fa-solid fa-bolt" },
  { label: "Laravel", iconClass: "fa-brands fa-laravel" },
  { label: "React", iconClass: "fa-brands fa-react" },
  { label: "Next.js", iconClass: "fa-brands fa-react", accent: "next" as const },
  { label: "Docker", iconClass: "fa-brands fa-docker" },
  { label: "PostgreSQL", iconClass: "fa-solid fa-database" },
] as const;

const socialLinks = [
  {
    href: "https://www.facebook.com/",
    iconClass: "fa-brands fa-facebook-f",
    label: "Facebook",
  },
  {
    href: "https://twitter.com/",
    iconClass: "fa-brands fa-x-twitter",
    label: "Twitter / X",
  },
  {
    href: "https://www.linkedin.com/",
    iconClass: "fa-brands fa-linkedin-in",
    label: "LinkedIn",
  },
  {
    href: "https://github.com/",
    iconClass: "fa-brands fa-github",
    label: "GitHub",
  },
] as const;

const skills = [
  "Python",
  "TypeScript",
  "FastAPI",
  "Laravel",
  "React",
  "Next.js",
  "Docker",
  "PostgreSQL",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Git",
  "REST APIs",
] as const;

const education = [
  {
    school: "Information Technology Institute (ITI)",
    program: "Open Source Application Development",
    period: "2025 — 2026",
    detail:
      "Intensive track covering modern frontend, collaboration workflows, and community-driven software.",
  },
] as const;

const FadeUpOnScroll = ({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

function SocialIconLinks({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "onDark";
}) {
  const defaultChip =
    variant === "default"
      ? "border-cyan-500/30 bg-cyan-950/45 text-cyan-100 hover:border-cyan-400/50 hover:bg-cyan-900/55"
      : "";

  const onDark =
    variant === "onDark"
      ? "border-cyan-500/25 bg-slate-900/70 text-slate-100 hover:border-cyan-400/45 hover:bg-slate-800/90"
      : "";

  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-2 sm:justify-start",
        className,
      )}
      aria-label="Social profiles"
    >
      {socialLinks.map((s) => (
        <li key={s.label}>
          <Button
            asChild
            variant="outline"
            size="icon"
            className={cn("size-10 rounded-full", onDark, defaultChip)}
          >
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
            >
              <span className={cn("text-base leading-none", s.iconClass)} aria-hidden />
            </a>
          </Button>
        </li>
      ))}
    </ul>
  );
}


function HeroTechIcon({ item }: { item: (typeof heroStack)[number] }) {
  if ("accent" in item && item.accent === "next") {
    return (
      <div className="flex flex-col items-center gap-2 text-center">
        <Badge
          variant="outline"
          className="flex size-12 items-center justify-center rounded-xl border-cyan-500/30 bg-slate-900/80 p-0 text-lg font-black tracking-tighter text-cyan-300 shadow-inner shadow-cyan-500/10 sm:size-14 sm:text-xl"
          aria-hidden
        >
          N
        </Badge>
        <span className="max-w-[4.5rem] text-[0.65rem] font-medium leading-tight text-cyan-200/65 sm:text-xs">
          {item.label}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <Badge
        variant="outline"
        className="flex size-12 items-center justify-center rounded-xl border-cyan-500/25 bg-slate-900/70 p-0 text-lg text-cyan-200/95 shadow-[0_0_24px_-8px_rgba(34,211,238,0.35)] sm:size-14 sm:text-xl"
        aria-hidden
      >
        <span className={item.iconClass} />
      </Badge>
      <span className="max-w-[4.5rem] text-[0.65rem] font-medium leading-tight text-cyan-200/65 sm:text-xs">
        {item.label}
      </span>
    </div>
  );
}

interface Project1Props {
  className?: string;
}

const Project1 = ({ className }: Project1Props) => {
  return (
    <div
      className={cn(
        "dark relative min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_90%_55%_at_50%_-15%,rgba(34,211,238,0.14),transparent_52%),radial-gradient(ellipse_70%_45%_at_100%_20%,rgba(6,182,212,0.08),transparent_50%),radial-gradient(ellipse_60%_40%_at_0%_80%,rgba(34,211,238,0.06),transparent_45%)] text-slate-100",
        className,
      )}
    >
      <a
        href="#bio"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to bio
      </a>

      <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-slate-950/90 text-slate-100 shadow-[0_1px_0_0_rgba(34,211,238,0.08)] backdrop-blur-md">
        <div className="container mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <Button asChild variant="ghost" className="h-auto px-2 text-slate-100 hover:bg-cyan-950/40 hover:text-cyan-200">
            <a href="#">{profile.displayName}</a>
          </Button>
          <nav
            className="hidden items-center gap-1 sm:flex"
            aria-label="Page sections"
          >
            {(
              [
                ["#bio", "Bio"],
                ["#skills", "Skills"],
                ["#education", "Education"],
                ["#contact", "Contact"],
              ] as const
            ).map(([href, label]) => (
              <Button
                key={href}
                asChild
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:bg-cyan-950/35 hover:text-cyan-300"
              >
                <a href={href}>{label}</a>
              </Button>
            ))}
            </nav>
          </div>
        </header>

      <aside className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
        <Card className="pointer-events-auto gap-1 border-cyan-500/25 bg-slate-900/90 p-2 py-2 shadow-[0_0_32px_-8px_rgba(34,211,238,0.25)] shadow-black/30 backdrop-blur-sm ring-1 ring-cyan-500/20">
          <CardContent className="flex flex-col gap-1 px-1">
            <nav className="flex flex-col gap-1" aria-label="Social links sidebar">
              {socialLinks.map((s) => (
                <Button
                  key={s.label}
                  asChild
                  variant="ghost"
                  size="icon"
                  className="text-slate-200 hover:bg-cyan-950/50 hover:text-cyan-200"
                >
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <span className={cn("text-lg", s.iconClass)} aria-hidden />
                  </a>
                </Button>
              ))}
            </nav>
          </CardContent>
        </Card>
      </aside>

      <main>
        <section
          className="relative flex min-h-[calc(100dvh-3.5rem)] flex-col overflow-hidden border-b border-cyan-900/40 bg-slate-950"
          aria-labelledby="hero-heading"
        >
          <img
            src="/images/hero-banner.png"
            alt=""
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.28]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/92 to-slate-900/88" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_70%_-10%,rgba(34,211,238,0.12),transparent_55%)]" />

          <div className="container relative z-10 mx-auto flex min-h-0 flex-1 max-w-6xl flex-col justify-center px-4 py-8 pb-24 pt-6 sm:py-10 xl:pr-16">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 xl:gap-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-center lg:justify-end"
              >
                <div className="relative isolate w-full max-w-[min(100%,20rem)] sm:max-w-[22rem]">
                  <div
                    className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-br from-cyan-400/35 via-blue-500/20 to-transparent opacity-90 blur-2xl"
                    aria-hidden
                  />
                  <div className="relative aspect-square rounded-full ring-[3px] ring-cyan-400/55 ring-offset-4 ring-offset-slate-950 shadow-[0_0_64px_-12px_rgba(34,211,238,0.55)]">
                    <Avatar className="size-full max-h-none max-w-none rounded-full border-0 shadow-none after:hidden">
                      <AvatarImage
                        src="/images/amr-portrait.png"
                        alt={`${profile.displayName} — professional portrait`}
                        className="object-cover object-[center_15%]"
                      />
                      <AvatarFallback className="bg-cyan-950 text-2xl text-cyan-200">
                        {profile.initials}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center space-y-8 text-center lg:items-start lg:text-left"
              >
                <div className="space-y-4">
                  <Badge
                    variant="outline"
                    className="border-cyan-500/40 bg-slate-900/50 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-cyan-400/95 uppercase"
                  >
                    Portfolio
                  </Badge>
                  <h1
                    id="hero-heading"
                    className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[3.35rem] xl:leading-[1.05]"
                  >
                    <span className="text-white">{profile.firstName}</span>{" "}
                    <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      {profile.lastName}
                    </span>
                  </h1>
                  <p className="text-lg text-cyan-50/90 sm:text-xl">{profile.title}</p>
                  <p className="mx-auto max-w-xl text-pretty text-base leading-relaxed text-cyan-100/55 lg:mx-0">
                    {profile.tagline}
                  </p>
                  <p className="flex items-center justify-center gap-2 text-sm text-cyan-200/65 lg:justify-start">
                    <MapPin className="size-4 shrink-0 text-cyan-500/80" aria-hidden />
                    {profile.location}
                  </p>
                </div>

                <div className="w-full max-w-xl space-y-4">
                  <p className="text-xs font-medium tracking-widest text-cyan-500/75 uppercase">
                    Tech I work with
                  </p>
                  <ul className="grid grid-cols-4 gap-3 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-4 lg:justify-start">
                    {heroStack.map((item) => (
                      <li key={item.label} className="flex justify-center sm:block">
                        <HeroTechIcon item={item} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full border border-cyan-400/30 bg-gradient-to-r from-cyan-600 to-teal-600 px-7 text-white shadow-[0_0_28px_-6px_rgba(34,211,238,0.45)] hover:from-cyan-500 hover:to-teal-500"
                  >
                    <a href="#bio">Read more</a>
                  </Button>
                  <SocialIconLinks variant="onDark" className="lg:hidden" />
                </div>

                <Card className="w-full max-w-xl border-cyan-500/35 bg-slate-900/60 py-3 shadow-inner shadow-cyan-950/50 ring-1 ring-cyan-500/25 backdrop-blur-sm">
                  <CardContent className="flex items-start gap-3 px-4 py-0 sm:items-center">
                    <Code2 className="mt-0.5 size-5 shrink-0 text-cyan-400 sm:mt-0" aria-hidden />
                    <p className="text-left text-sm leading-relaxed text-cyan-100/75">
                      Building{" "}
                      <span className="font-medium text-cyan-200/95">Scalable</span>
                      <span className="text-cyan-500/90"> · </span>
                      <span className="font-medium text-cyan-200/95">Robust</span>
                      <span className="text-cyan-500/90"> · </span>
                      <span className="font-medium text-cyan-200/95">User-centric</span>{" "}
                      solutions
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <Button
              asChild
              variant="ghost"
              size="sm"
              className="absolute bottom-6 left-1/2 h-auto -translate-x-1/2 flex-col gap-1 text-cyan-600/80 hover:bg-transparent hover:text-cyan-300 sm:bottom-8"
            >
              <a href="#bio" aria-label="Scroll to bio">
                <span className="text-[0.65rem] font-medium tracking-[0.25em] text-cyan-600/90 uppercase">
                  Scroll
                </span>
                <ChevronDown className="size-5 motion-safe:animate-bounce" />
              </a>
            </Button>
          </div>
        </section>

        <section
          id="bio"
          className="scroll-mt-16 border-b border-cyan-900/35 py-16 sm:py-20"
          aria-labelledby="bio-heading"
        >
          <div className="container mx-auto max-w-6xl px-4">
            <FadeUpOnScroll>
              <Card className="gap-0 overflow-hidden border-cyan-800/35 bg-slate-900/40 p-0 py-0 ring-1 ring-cyan-500/20">
                <div className="grid lg:grid-cols-[minmax(0,240px)_1fr] lg:items-stretch xl:grid-cols-[minmax(0,260px)_1fr_auto]">
                  <div className="relative min-h-[280px] border-cyan-900/40 sm:min-h-[320px] lg:min-h-full lg:border-r">
                    <img
                      src="/images/amr-portrait.png"
                      alt=""
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-[center_12%] lg:rounded-tl-xl lg:rounded-bl-xl"
                      width={640}
                      height={800}
                    />
                  </div>

                  <CardHeader className="gap-4 border-cyan-900/35 px-6 py-8 lg:border-r xl:border-r">
                    <CardTitle
                      id="bio-heading"
                      className="bg-gradient-to-r from-white to-cyan-200/95 bg-clip-text text-2xl tracking-tight text-transparent sm:text-3xl"
                    >
                      About me
                    </CardTitle>
                    <CardDescription className="max-w-prose text-base leading-relaxed text-cyan-100/65">
                      I care about readable code, thoughtful UX, and learning in public. This site
                      is a snapshot of what I&apos;m studying and building—swap the copy, links, and
                      CV file in{" "}
                      <code className="rounded border border-cyan-800/50 bg-cyan-950/50 px-1.5 py-0.5 text-sm text-cyan-100">
                        public/AmrYasserSaber.pdf
                      </code>{" "}
                      to match your story.
                    </CardDescription>
                    <CardDescription className="max-w-prose text-base leading-relaxed text-cyan-100/65">
                      When I&apos;m not coding, I&apos;m usually sketching side projects, reading
                      docs, or collaborating with peers on small features that ship.
                    </CardDescription>
                  </CardHeader>

                  <CardFooter className="flex flex-col justify-center gap-3 border-cyan-900/40 border-t bg-cyan-950/25 px-6 py-8 lg:col-span-2 lg:flex-row lg:items-center lg:border-t-0 xl:col-span-1 xl:flex-col xl:items-stretch xl:border-t-0 xl:border-l xl:bg-cyan-950/15">
                    <Button
                      asChild
                      size="lg"
                      className="w-full gap-2 border border-cyan-400/25 bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-[0_0_24px_-6px_rgba(34,211,238,0.35)] hover:from-cyan-500 hover:to-teal-500 sm:w-auto xl:w-full"
                    >
                      <a href="/AmrYasserSaber.pdf" download="AmrYasserSaber.pdf">
                        <Download className="size-4" aria-hidden />
                        Download CV
                      </a>
                    </Button>
                  </CardFooter>
                </div>
              </Card>
            </FadeUpOnScroll>
          </div>
        </section>

        <section
          id="skills"
          className="scroll-mt-16 border-b border-cyan-900/35 py-16 sm:py-20"
          aria-labelledby="skills-heading"
        >
          <div className="container mx-auto max-w-6xl px-4">
            <FadeUpOnScroll>
              <Card className="border-transparent bg-transparent py-0 shadow-none ring-0">
                <CardHeader className="px-0 pb-2">
                  <CardTitle
                    id="skills-heading"
                    className="bg-gradient-to-r from-white to-cyan-200/90 bg-clip-text text-2xl tracking-tight text-transparent sm:text-3xl"
                  >
                    Skills
                  </CardTitle>
                  <CardDescription className="text-cyan-100/60">
                    Tools and technologies I use regularly on projects.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 pt-4">
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <li key={skill}>
                        <Badge
                          variant="outline"
                          className="border-cyan-500/35 bg-cyan-950/40 px-3 py-1.5 text-sm font-medium text-cyan-100 hover:border-cyan-400/50 hover:bg-cyan-900/50"
                        >
                          {skill}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </FadeUpOnScroll>
          </div>
        </section>

        <section
          id="education"
          className="scroll-mt-16 border-b border-cyan-900/35 py-16 sm:py-20"
          aria-labelledby="education-heading"
        >
          <div className="container mx-auto max-w-6xl px-4">
            <FadeUpOnScroll>
              <h2
                id="education-heading"
                className="mb-8 bg-gradient-to-r from-white to-cyan-200/90 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:mb-10 sm:text-3xl"
              >
                Education
              </h2>
            </FadeUpOnScroll>
            <ul className="space-y-6">
              {education.map((item, i) => (
                <FadeUpOnScroll key={item.school} delay={0.06 * i}>
                  <li>
                    <Card className="border-cyan-800/35 bg-slate-900/35 ring-1 ring-cyan-500/15">
                      <CardHeader className="border-b border-cyan-900/40 pb-4">
                        <CardTitle className="text-lg text-cyan-50 sm:text-xl">{item.school}</CardTitle>
                        <CardDescription className="text-cyan-100/60">{item.program}</CardDescription>
                        <CardAction>
                          <Badge
                            variant="outline"
                            className="border-cyan-500/40 font-normal tracking-wide text-cyan-200 uppercase"
                          >
                            {item.period}
                          </Badge>
                        </CardAction>
                      </CardHeader>
                      <CardContent>
                        <p className="max-w-prose text-sm leading-relaxed text-cyan-100/55 sm:text-base">
                          {item.detail}
                        </p>
                      </CardContent>
                    </Card>
                  </li>
                </FadeUpOnScroll>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="scroll-mt-16 border-t border-cyan-900/40 bg-cyan-950/20 py-14"
        aria-labelledby="contact-heading"
      >
        <div className="container mx-auto max-w-6xl px-4">
          <FadeUpOnScroll>
            <Card className="border-cyan-800/40 bg-slate-900/45 shadow-[0_0_40px_-12px_rgba(34,211,238,0.12)] ring-1 ring-cyan-500/20">
              <CardHeader>
                <CardTitle
                  id="contact-heading"
                  className="bg-gradient-to-r from-white to-cyan-200/90 bg-clip-text text-2xl tracking-tight text-transparent"
                >
                  Contact
                </CardTitle>
                <CardDescription className="text-cyan-100/60">
                  Prefer email? Reach out and I&apos;ll get back as soon as I can.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  asChild
                  variant="link"
                  className="h-auto justify-start gap-2 px-0 text-lg font-medium text-cyan-400 hover:text-cyan-300"
                >
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-5 shrink-0" aria-hidden />
                    {profile.email}
                  </a>
                </Button>
                <SocialIconLinks />
              </CardContent>
              <Separator className="bg-cyan-800/35" />
              <CardFooter className="justify-center border-0 bg-transparent py-4 sm:justify-start">
                <p className="text-xs text-cyan-200/50">
                  © {new Date().getFullYear()} {profile.displayName}. Built with React & Vite.
                </p>
              </CardFooter>
            </Card>
          </FadeUpOnScroll>
        </div>
      </footer>
    </div>
  );
};

export { Project1 };
