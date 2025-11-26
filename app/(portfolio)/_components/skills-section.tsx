"use client";

import {
    Code,
    Database,
    Server,
    Cloud,
    Terminal,
    Palette,
    Workflow,
    Layers,
} from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useMemo, useState } from "react";
import type { SkillCategory } from "./types";
import TechScroll from "./tech-scroll";
import SpotlightCard from "@/components/ui/spotlight-card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

const skillCategories: SkillCategory[] = [
    {
        title: "Java Platform",
        icon: Code,
        skills: [
            "Core Java & OOP mastery",
            "Collections & concurrency",
            "Testing (JUnit, Mockito)",
            "Modern build tooling (Maven/Gradle)",
            "Design patterns for maintainable code",
        ],
        color: "from-amber-500 to-rose-500",
    },
    {
        title: "Web Experience",
        icon: Palette,
        skills: [
            "Semantic HTML + accessibility",
            "Responsive layouts with CSS & Flexbox",
            "React & Next.js (App Router)",
            "TypeScript-first components",
            "Tailwind CSS design systems",
            "Progressive enhancement mindset",
        ],
        color: "from-blue-500 to-cyan-500",
    },
    {
        title: "Spring Boot Delivery",
        icon: Server,
        skills: [
            "RESTful API design",
            "Spring Security + JWT",
            "MyBatis & data validation",
            "Thymeleaf templating",
            "Observability & logging",
        ],
        color: "from-emerald-500 to-lime-500",
    },
    {
        title: "Cloud-Native Spring",
        icon: Cloud,
        skills: [
            "Spring Cloud microservices",
            "Reactive Spring WebFlux",
            "Service discovery & gateway",
            "Config server + feature flags",
            "Resiliency patterns (circuit breakers)",
            "Messaging & async workflows",
        ],
        color: "from-purple-500 to-pink-500",
    },
    {
        title: "Data Layer",
        icon: Database,
        skills: [
            "PostgreSQL & relational modelling",
            "Query optimization",
            "JPA & Hibernate tuning",
        ],
        color: "from-indigo-500 to-blue-600",
    },
    {
        title: "Tooling & DX",
        icon: Terminal,
        skills: [
            "Dockerized environments",
            "Figma collaboration",
            "Laravel prototyping",
            "Documentation-first workflows",
        ],
        color: "from-teal-500 to-cyan-500",
    },
];

const featuredStacks = [
    {
        title: "API Specialist",
        detail: "Designing human-friendly contracts backed by rigorous testing.",
    },
    {
        title: "DX Advocate",
        detail: "Building tooling so teams ship faster without cutting corners.",
    },
    {
        title: "UI Steward",
        detail: "Translating brand tone into accessible, resilient interfaces.",
    },
];

const additionalCapability = {
    title: "ADDITIONAL",
    description: "Docker, Version Control (GitHub, GitLab) and UI/UX (Figma)",
};

const deliveryMetrics = [
    { value: "12+", label: "production launches", detail: "from dashboards to APIs" },
    { value: "4", label: "frameworks bridged", detail: "Java, Spring, Next.js, Laravel" },
    { value: "∞", label: "learning loops", detail: "ship → measure → iterate" },
];

const focusTracks = [
    {
        title: "System thinking",
        description: "Making sure every layer (UI, API, data) tells the same story.",
    },
    {
        title: "Operational calm",
        description: "Guardrails, dashboards, and feedback so launches stay boring.",
    },
];

const categoryDescriptions: Record<string, string> = {
    "Java Platform": "Solid foundations for anything JVM-based.",
    "Web Experience": "Crafting front-ends that feel intentional, not templated.",
    "Spring Boot Delivery": "Keeping APIs expressive and secure without drama.",
    "Cloud-Native Spring": "Scaling services while keeping observability in sight.",
    "Data Layer": "Relational thinking that keeps reporting honest.",
    "Tooling & DX": "The glue work that keeps teams aligned.",
};

const SCROLL_MARGIN = "-120px";

const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: "easeOut" },
    },
};

const getSpotlightColor = (colorClass: string): `rgba(${number}, ${number}, ${number}, ${number})` => {
    if (colorClass.includes("amber")) return "rgba(245, 158, 11, 0.45)";
    if (colorClass.includes("blue")) return "rgba(59, 130, 246, 0.45)";
    if (colorClass.includes("emerald") || colorClass.includes("lime")) return "rgba(16, 185, 129, 0.45)";
    if (colorClass.includes("purple")) return "rgba(168, 85, 247, 0.5)";
    if (colorClass.includes("indigo")) return "rgba(99, 102, 241, 0.5)";
    if (colorClass.includes("teal")) return "rgba(20, 184, 166, 0.5)";
    return "rgba(14, 165, 233, 0.45)";
};

export default function SkillsSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: SCROLL_MARGIN });
    const [selectedCategory, setSelectedCategory] = useState<SkillCategory | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const memoizedCategories = useMemo(() => skillCategories, []);

    const handleViewDetails = (category: SkillCategory) => {
        setSelectedCategory(category);
        setIsDialogOpen(true);
    };

    return (
        <section
            id="skills"
            ref={ref}
            className="relative overflow-hidden py-14 sm:py-18 md:py-24 px-4 sm:px-6 lg:px-8"
        >
            <div className="container mx-auto max-w-7xl relative z-10">
                <motion.div
                    className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] items-start"
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                >
                    <div className="rounded-3xl border border-primary-500/20 bg-gradient-to-br from-primary-500/15 via-primary-500/5 to-transparent p-6 sm:p-8">
                        <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/20 bg-primary-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary-600 dark:text-primary-400">
                            <Layers className="h-3.5 w-3.5" /> Skills in context
                        </span>
                        <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                            Systems thinking meets{" "}
                            <span className="bg-gradient-to-r from-primary-500 via-primary-400 to-primary-600 bg-clip-text text-transparent">
                                shipped software
                            </span>
                        </h2>
                        <p className="mt-4 text-base sm:text-lg text-foreground/70 max-w-2xl">
                            Every skill below comes from solving real problems—shipping features, debugging outages, and
                            pairing with teams. This is the toolbox I reach for when reliability and clarity matter.
                        </p>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {focusTracks.map((focus) => (
                                <div
                                    key={focus.title}
                                    className="cursor-target rounded-2xl border border-border/50 bg-gradient-to-br from-muted/30 to-muted/10 p-4"
                                >
                                    <p className="text-sm font-semibold text-foreground">{focus.title}</p>
                                    <p className="mt-2 text-sm text-foreground/70">{focus.description}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                            {featuredStacks.map((stack) => (
                                <div
                                    key={stack.title}
                                    className="cursor-target rounded-2xl border border-border/40 bg-white/60 dark:bg-card/60 p-4 shadow-sm"
                                >
                                    <p className="text-xs font-semibold uppercase tracking-wide text-foreground/70">
                                        {stack.title}
                                    </p>
                                    <p className="mt-1.5 text-sm text-foreground/80">{stack.detail}</p>
                                </div>
                            ))}
                        </div>
                        <div className="cursor-target mt-8 rounded-2xl border border-primary-500/20 bg-white/70 p-4 shadow-sm dark:bg-card/70">
                            <div className="flex items-start gap-3">
                                <div className="rounded-xl bg-primary-500/15 p-2.5 text-primary-500">
                                    <Workflow className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary-600 dark:text-primary-300">
                                        {additionalCapability.title}
                                    </p>
                                    <p className="mt-1 text-sm text-foreground/80">
                                        {additionalCapability.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="mt-14 grid gap-6 md:grid-cols-2"
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {memoizedCategories.map((category, index) => {
                        const Icon = category.icon;
                        const spotlightColor = getSpotlightColor(category.color);

                        return (
                            <motion.article
                                key={category.title}
                                variants={cardVariants}
                                custom={index}
                                className="h-full cursor-target"
                                transition={{ delay: 0.05 * index }}
                            >
                                <SpotlightCard className="h-full" spotlightColor={spotlightColor}>
                                    <div className="h-full rounded-3xl border border-border/40 bg-gradient-to-br from-card/90 via-card/70 to-card/60 p-6">
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className={`rounded-2xl bg-gradient-to-br ${category.color} p-3 text-white shadow-lg`}>
                                                    <Icon className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                                                    <p className="text-sm text-foreground/60">
                                                        {categoryDescriptions[category.title] ?? "Stack insight"}
                                                    </p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleViewDetails(category)}
                                                className="rounded-full border border-border/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-foreground/70 transition hover:border-primary-500/40 hover:text-primary-600"
                                            >
                                                Full stack
                                            </button>
                                        </div>
                                        <ul className="mt-6 space-y-3">
                                            {category.skills.slice(0, 4).map((skill, skillIndex) => (
                                                <li
                                                    key={skill}
                                                    className="flex items-start gap-3 rounded-2xl border border-border/30 bg-background/80 p-3"
                                                >
                                                    <span className="text-xs font-semibold text-foreground/50">
                                                        {String(skillIndex + 1).padStart(2, "0")}
                                                    </span>
                                                    <p className="text-sm text-foreground/80">{skill}</p>
                                                </li>
                                            ))}
                                            {category.skills.length > 4 && (
                                                <li className="text-xs uppercase tracking-[0.2em] text-foreground/40">
                                                    +{category.skills.length - 4} more in the drawer
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                </SpotlightCard>
                            </motion.article>
                        );
                    })}
                </motion.div>

                <motion.div
                    className="mt-16 rounded-[32px] border border-border/40 bg-gradient-to-br from-muted/50 via-background to-background/90 p-6 sm:p-10 shadow-xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="flex flex-col gap-4 text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-foreground/40">
                            Working toolbox
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                            Tooling should feel hand-picked, not AI-generated
                        </h3>
                        <p className="mx-auto max-w-3xl text-base text-foreground/70">
                            These are the logos that scroll by when I’m pairing or whiteboarding. They’re part of
                            day-to-day habits, not a copy‑paste badge wall.
                        </p>
                    </div>
                    <div className="mt-8 rounded-3xl border border-border/30 bg-card/70 p-4">
                        <TechScroll />
                    </div>
                </motion.div>

                <motion.div
                    className="mt-10 flex flex-col items-center text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.35 }}
                >
                    <div className="inline-flex items-center gap-3 rounded-full border border-border/40 bg-background/80 px-6 py-3 text-sm font-medium text-foreground/70 shadow-sm">
                        <span role="img" aria-hidden="true">
                            ✍🏼
                        </span>
                        Currently documenting a Spring + Next.js starter so teams can move from prototype to prod in a weekend.
                    </div>
                </motion.div>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl border border-border/50 bg-card/95 backdrop-blur-xl">
                    {selectedCategory && (
                        <>
                            <DialogHeader className="space-y-2">
                                <div className="flex items-center gap-4">
                                    <div className={`rounded-2xl bg-gradient-to-br ${selectedCategory.color} p-3 text-white shadow-lg`}>
                                        {(() => {
                                            const Icon = selectedCategory.icon;
                                            return <Icon className="h-6 w-6" />;
                                        })()}
                                    </div>
                                    <div>
                                        <DialogTitle className="text-2xl font-semibold text-foreground">
                                            {selectedCategory.title}
                                        </DialogTitle>
                                        <DialogDescription className="text-sm text-foreground/60">
                                            Full stack view · updated continuously
                                        </DialogDescription>
                                    </div>
                                </div>
                            </DialogHeader>
                            <ul className="mt-6 space-y-3">
                                {selectedCategory.skills.map((skill) => (
                                    <li
                                        key={skill}
                                        className="flex items-center gap-3 rounded-2xl border border-border/30 bg-background/80 p-3"
                                    >
                                        <div className={`h-2 w-2 rounded-full bg-gradient-to-br ${selectedCategory.color}`} />
                                        <p className="text-sm text-foreground">{skill}</p>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}
