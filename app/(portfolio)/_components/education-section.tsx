"use client";

import { motion, type Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import Image from "next/image";

const SCROLL_MARGIN = "-100px";

const educationData = [
    {
        period: "2018 - 2022",
        institution: "ROYAL UNIVERSITY OF PHNOM PENH",
        description: "Certificated in Bachelor Degree of Computer Science. Gained comprehensive knowledge in software development, algorithms, data structures, and computer science fundamentals.",
        color: "from-blue-500 to-cyan-500",
    },
    {
        period: "2024 - 2025",
        institution: "KOREA SOFTWARE HRD CENTER",
        description: "Completed intensive training programs including Basic Course and Spring Advanced Course. Enhanced skills in enterprise-level Java development, Spring Framework, and modern software architecture.",
        color: "from-purple-500 to-pink-500",
    },
];

const highlightStats = [
    { value: "4+", label: "Years of University", accent: "from-primary-500/10 to-primary-500/30" },
    { value: "10+", label: "Major Projects", accent: "from-purple-500/10 to-purple-500/30" },
    { value: "A", label: "Academic Standing", accent: "from-emerald-500/10 to-emerald-500/30" },
];

const collageImages = [
    {
        src: "/images/education/library.jpg",
        alt: "Collaborative learning",
        className: "absolute top-0 right-0 w-[70%] h-[45%] rounded-2xl md:rounded-[32px] z-30",
        initial: { opacity: 0, rotate: -5, y: -30 },
        animate: { rotate: -2 },
        delay: 0.4,
    },
    {
        src: "/images/education/book.jpg",
        alt: "Graduation moment",
        className: "absolute bottom-4 left-0 w-[55%] h-[48%] rounded-2xl md:rounded-[32px] z-20",
        initial: { opacity: 0, rotate: 5, y: 30 },
        animate: { rotate: 3 },
        delay: 0.6,
    },
    {
        src: "/images/education/laptop.jpg",
        alt: "Study setup",
        className: "absolute bottom-0 right-2 w-[52%] h-[42%] rounded-2xl md:rounded-[32px] z-10",
        initial: { opacity: 0, rotate: -3, y: 30 },
        animate: { rotate: -1 },
        delay: 0.8,
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

export default function EducationSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: SCROLL_MARGIN });
    const memoizedStats = useMemo(() => highlightStats, []);
    const memoizedImages = useMemo(() => collageImages, []);

    return (
        <section
            id="education"
            className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-primary-50/20 dark:to-primary-950/20 overflow-hidden"
            ref={ref}
        >
            {/* Soft gradient ring background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-40 right-10 w-72 h-72 rounded-full bg-primary-500/10 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-purple-500/10 blur-[150px]" />
            </div>

            <div className="container mx-auto max-w-7xl relative z-10">
                {/* Section Header */}
                <motion.div
                    className="mb-10 sm:mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                        <div>
                            <p className="text-sm uppercase tracking-[0.4em] text-primary-500 font-semibold mb-3">Academic Timeline</p>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3">
                                Education
                            </h2>
                            <div className="h-1 w-24 bg-gradient-to-r from-primary-500 via-primary-400 to-primary-500 rounded-full" />
                        </div>
                        <motion.p
                            className="text-base sm:text-lg text-foreground/70 max-w-xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            A journey of continuous learning through universities and professional training programs that shaped my problem-solving mindset and engineering approach.
                        </motion.p>
                    </div>
                </motion.div>

                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start">
                    {/* Left Column - Text Content */}
                    <motion.div
                        className="space-y-8 sm:space-y-10"
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        {educationData.map((education, index) => (
                            <motion.div
                                key={education.institution}
                                variants={itemVariants}
                                className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-white/[0.01] dark:from-card/70 dark:to-card/30 backdrop-blur-xl p-5 sm:p-7 shadow-[0_25px_80px_rgba(15,23,42,0.15)] overflow-hidden"
                            >
                                <div className="absolute inset-y-6 left-3 w-[2px] bg-gradient-to-b from-primary-500/40 to-transparent rounded-full opacity-60" />
                                <div className="flex items-start gap-5 relative z-10">
                                    <div className="space-y-3">
                                        <motion.div
                                            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-500 text-xs font-semibold uppercase tracking-wider"
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                                            transition={{ delay: index * 0.2 + 0.2 }}
                                        >
                                            <span>{education.period}</span>
                                        </motion.div>

                                        <motion.h3
                                            className="text-2xl sm:text-2xl font-semibold text-foreground leading-tight"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                                            transition={{ delay: index * 0.2 + 0.3 }}
                                        >
                                            {education.institution}
                                        </motion.h3>

                                        <motion.p
                                            className="text-base text-foreground/70 leading-relaxed"
                                            initial={{ opacity: 0 }}
                                            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                                            transition={{ delay: index * 0.2 + 0.4 }}
                                        >
                                            {education.description}
                                        </motion.p>
                                    </div>
                                </div>

                                <motion.div
                                    className="mt-6 h-px w-full bg-gradient-to-r from-primary-500/0 via-primary-500/30 to-primary-500/0"
                                    initial={{ scaleX: 0 }}
                                    animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                                    transition={{ delay: index * 0.2 + 0.6, duration: 0.8 }}
                                />
                            </motion.div>
                        ))}

                        {/* Highlight Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {memoizedStats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] dark:from-card/90 dark:to-card/40 backdrop-blur-xl p-4 sm:p-5 shadow-[0_20px_60px_rgba(14,165,233,0.15)]"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                                >
                                    <div className={`inline-flex items-center justify-center px-2 py-1 rounded-full bg-gradient-to-r ${stat.accent} text-xs font-semibold text-primary-600 dark:text-primary-300 mb-3`}>
                                        Highlights
                                    </div>
                                    <div className="text-2xl sm:text-3xl font-extrabold text-foreground">{stat.value}</div>
                                    <p className="text-xs sm:text-sm text-foreground/70">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column - Image Collage */}
                    <motion.div
                        className="relative h-[420px] xs:h-[480px] md:h-[620px] lg:h-[720px] md:ml-6 w-full"
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        {/* Abstract Geometric Shapes Background */}
                        <div className="absolute inset-0 -z-10">
                            <motion.div
                                className="absolute top-10 right-10 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl"
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.3, 0.5, 0.3],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            <motion.div
                                className="absolute bottom-20 left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
                                animate={{
                                    scale: [1, 1.3, 1],
                                    opacity: [0.2, 0.4, 0.2],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 1,
                                }}
                            />
                        </div>

                        {/* Mobile fallback simple image */}
                        <div className="absolute inset-0 md:hidden rounded-[32px] overflow-hidden shadow-2xl border border-white/10">
                            <Image
                                src="/images/education/library.jpg"
                                alt="Learning environment"
                                fill
                                className="object-cover"
                                sizes="100vw"
                                priority
                            />
                        </div>

                        {/* Desktop Collage */}
                        <div className="hidden md:block relative w-full h-full">
                            {memoizedImages.map((image, index) => (
                                <motion.div
                                    key={image.alt}
                                    className={`${image.className} overflow-hidden shadow-2xl border border-white/10 bg-card`}
                                    initial={{ opacity: 0, ...(image.initial as Record<string, number>) }}
                                    animate={
                                        isInView
                                            ? { opacity: 1, ...(image.animate as Record<string, number>) }
                                            : { opacity: 0, ...(image.initial as Record<string, number>) }
                                    }
                                    transition={{ duration: 0.9, delay: image.delay }}
                                    whileHover={{ rotate: 0, scale: 1.04, zIndex: 40 }}
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 1024px) 70vw, 45vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                                </motion.div>
                            ))}

                            {/* Floating badge */}
                            <motion.div
                                className="absolute top-10 left-0 bg-white/80 dark:bg-card/80 backdrop-blur-xl border border-white/40 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3"
                                initial={{ opacity: 0, y: -10 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                                transition={{ delay: 1, duration: 0.6 }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold">A+</div>
                                <div>
                                    <p className="text-xs text-foreground/60">Dean&apos;s List</p>
                                    <p className="text-sm font-semibold text-foreground">Top 10% of Class</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

