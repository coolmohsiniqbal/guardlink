"use client";

import React, { useRef, useMemo } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValueEvent,
} from "framer-motion";
import { Eye, Bell, Shield, CheckCircle, type LucideIcon } from "lucide-react";

/* ══════════════════════════════════════════════════════════
   COLOUR SYSTEM
   ══════════════════════════════════════════════════════════ */
interface StepColour {
    accent: string;
    glow: string;
    tint: string;
    iconBg: string;
}

const COLOURS: StepColour[] = [
    {
        accent: "#DC2626",
        glow: "rgba(220,38,38,0.08)",
        tint: "rgba(220,38,38,0.15)",
        iconBg: "rgba(220,38,38,0.12)",
    },
    {
        accent: "#D97706",
        glow: "rgba(217,119,6,0.08)",
        tint: "rgba(217,119,6,0.15)",
        iconBg: "rgba(217,119,6,0.12)",
    },
    {
        accent: "#1D4ED8",
        glow: "rgba(29,78,216,0.08)",
        tint: "rgba(29,78,216,0.15)",
        iconBg: "rgba(29,78,216,0.12)",
    },
    {
        accent: "#22C55E",
        glow: "rgba(34,197,94,0.08)",
        tint: "rgba(34,197,94,0.15)",
        iconBg: "rgba(34,197,94,0.12)",
    },
];

/* ══════════════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════════════ */
interface Step {
    icon: LucideIcon;
    num: string;
    heading: string;
    description: string;
    image: string;
}

const STEPS: Step[] = [
    {
        icon: Eye,
        num: "01",
        heading: "Incident Recorded",
        description:
            "A security officer instantly logs the incident from their mobile — time, location, and full details captured on the GuardLink network.",
        image:
            "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200",
    },
    {
        icon: Bell,
        num: "02",
        heading: "Officers Nearby Alerted",
        description:
            "Nearby officers receive an instant alert with suspect details and incident type, enabling immediate coordinated response.",
        image:
            "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=1200",
    },
    {
        icon: Shield,
        num: "03",
        heading: "Law Enforcement Informed",
        description:
            "Law enforcement view live incident details via the GuardLink dashboard — fully briefed before they arrive on scene.",
        image:
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200",
    },
    {
        icon: CheckCircle,
        num: "04",
        heading: "Suspect Arrested",
        description:
            "Swift arrest made using real-time intelligence shared across the GuardLink network between officers on the ground.",
        image:
            "https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=1200",
    },
];

const TOTAL = STEPS.length;

/* ══════════════════════════════════════════════════════════
   MOBILE STEP
   ══════════════════════════════════════════════════════════ */
function MobileStep({ step, index }: { step: Step; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 90%", "start 50%"],
    });
    const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
    const Icon = step.icon;
    const c = COLOURS[index];

    return (
        <motion.div ref={ref} style={{ opacity, y }} className="mb-16 last:mb-0">
            {/* Image */}
            <div className="relative w-full h-[50vh] overflow-hidden mx-4 rounded-xl" style={{ width: "calc(100% - 2rem)" }}>
                <img
                    src={step.image}
                    alt={step.heading}
                    className="w-full h-full object-cover"
                />
                {/* Colour tint */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: c.tint,
                        mixBlendMode: "color-dodge",
                        opacity: 0.6,
                    }}
                />
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(to top, #080C0A 0%, transparent 40%)",
                    }}
                />
            </div>

            {/* Content */}
            <div className="px-6 pt-6">
                <span
                    className="block mb-3 text-[11px] font-bold tracking-[0.14em] uppercase"
                    style={{
                        fontFamily: "JetBrains Mono, monospace",
                        color: c.accent,
                    }}
                >
                    STEP {step.num} / 0{TOTAL}
                </span>
                <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                    style={{
                        background: c.iconBg,
                    }}
                >
                    <Icon size={20} style={{ color: c.accent }} />
                </div>
                <h3
                    className="text-2xl font-extrabold mb-3"
                    style={{ color: "#E2E8F0", letterSpacing: "-0.02em" }}
                >
                    {step.heading}
                </h3>
                <p
                    className="text-sm leading-[1.7] max-w-xs"
                    style={{ color: "#94A3B8" }}
                >
                    {step.description}
                </p>
            </div>
        </motion.div>
    );
}

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function HowItWorksTimeline() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const [stepProgress, setStepProgress] = React.useState(0);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    /* Map overall scroll to active step + per-step progress */
    useMotionValueEvent(scrollYProgress, "change", (v) => {
        const adjusted = Math.max(0, Math.min(1, (v - 0.08) / 0.84));
        const raw = adjusted * TOTAL;
        const idx = Math.min(TOTAL - 1, Math.floor(raw));
        const progress = raw - idx;
        setActiveIndex(idx);
        setStepProgress(Math.min(1, progress));
    });

    /* Line progress */
    const lineProgress = useTransform(scrollYProgress, [0.08, 0.92], [0, 1]);

    /* Current step colours */
    const c = COLOURS[activeIndex];

    return (
        <section
            style={{ background: "#080C0A" }}
            className="relative w-screen -ml-[calc((100vw-100%)/2)]"
        >
            {/* ── Intro header ── */}
            <div className="pt-32 pb-16 px-6 text-center">
                <h2
                    className="text-4xl md:text-5xl font-extrabold mb-4"
                    style={{ color: "#E2E8F0", letterSpacing: "-0.03em" }}
                >
                    From Incident to Arrest
                </h2>
                <p
                    className="text-base mt-4 max-w-lg mx-auto"
                    style={{ color: "#94A3B8" }}
                >
                    See how GuardLink connects every officer on the ground.
                </p>
            </div>

            {/* ── MOBILE layout ── */}
            <div className="md:hidden px-0 pb-24">
                {STEPS.map((step, i) => (
                    <MobileStep key={i} step={step} index={i} />
                ))}
            </div>

            {/* ── DESKTOP parallax scroll ── */}
            <div
                ref={sectionRef}
                className="hidden md:block relative"
                style={{ height: "500vh" }}
            >
                <div className="sticky top-0 h-screen w-full flex">
                    {/* ════════ LEFT COLUMN ════════ */}
                    <div
                        className="w-1/2 h-full flex items-center relative overflow-hidden transition-all duration-[600ms] ease-in-out"
                        style={{ background: "#080C0A" }}
                    >
                        {/* Background glow — radial gradient per step */}
                        <div
                            className="absolute inset-0 pointer-events-none transition-all duration-[600ms] ease-in-out"
                            style={{
                                background: `radial-gradient(ellipse at bottom left, ${c.glow} 0%, transparent 70%)`,
                            }}
                        />

                        {/* Vertical connector line (background track) */}
                        <div
                            className="absolute left-12 top-[15%] bottom-[15%] w-px"
                            style={{ background: "#1E2E22" }}
                        />
                        {/* Coloured progress fill */}
                        <motion.div
                            className="absolute left-12 top-[15%] w-px origin-top transition-colors duration-[600ms] ease-in-out"
                            style={{
                                background: c.accent,
                                height: "70%",
                                scaleY: lineProgress,
                                boxShadow: `0 0 6px ${c.glow}`,
                            }}
                        />

                        {/* Step dots */}
                        {STEPS.map((_, i) => {
                            const dotTop = 15 + (70 / (TOTAL - 1)) * i;
                            const isActive = i <= activeIndex;
                            const isCurrent = i === activeIndex;
                            const dotColour = COLOURS[i].accent;

                            return (
                                <div
                                    key={i}
                                    className="absolute left-12 -translate-x-1/2 z-10"
                                    style={{ top: `${dotTop}%` }}
                                >
                                    {/* Pulse ring for active dot */}
                                    {isCurrent && (
                                        <div
                                            className="absolute -inset-2 rounded-full animate-ping"
                                            style={{
                                                background: dotColour,
                                                opacity: 0.2,
                                                animationDuration: "2s",
                                            }}
                                        />
                                    )}
                                    <div
                                        className="w-3 h-3 rounded-full border-2 transition-all duration-[600ms] ease-in-out relative"
                                        style={{
                                            background: isActive ? dotColour : "#080C0A",
                                            borderColor: isActive ? dotColour : "#1E2E22",
                                            boxShadow: isCurrent
                                                ? `0 0 12px ${dotColour}40`
                                                : "none",
                                        }}
                                    />
                                </div>
                            );
                        })}

                        {/* Step content — crossfade */}
                        <div className="relative pl-24 pr-8 w-full">
                            {STEPS.map((step, i) => {
                                const Icon = step.icon;
                                const isActive = i === activeIndex;
                                const sc = COLOURS[i];

                                return (
                                    <div
                                        key={i}
                                        className="absolute inset-0 flex items-center pl-24 pr-8 transition-all duration-[600ms] ease-in-out"
                                        style={{
                                            opacity: isActive ? 1 : 0,
                                            transform: isActive
                                                ? "translateY(0)"
                                                : i < activeIndex
                                                    ? "translateY(-30px)"
                                                    : "translateY(30px)",
                                            pointerEvents: isActive ? "auto" : "none",
                                        }}
                                    >
                                        <div className="max-w-md">
                                            {/* Step label */}
                                            <span
                                                className="block mb-4 text-[11px] font-bold tracking-[0.14em] uppercase"
                                                style={{
                                                    fontFamily:
                                                        "JetBrains Mono, monospace",
                                                    color: sc.accent,
                                                }}
                                            >
                                                STEP {step.num} / 0{TOTAL}
                                            </span>

                                            {/* Icon */}
                                            <div
                                                className="w-10 h-10 rounded-lg flex items-center justify-center mb-5 transition-all duration-[600ms] ease-in-out"
                                                style={{
                                                    background: sc.iconBg,
                                                }}
                                            >
                                                <Icon
                                                    size={20}
                                                    style={{ color: sc.accent }}
                                                />
                                            </div>

                                            {/* Heading */}
                                            <h3
                                                className="text-3xl lg:text-4xl font-extrabold mb-4"
                                                style={{
                                                    color: "#E2E8F0",
                                                    letterSpacing: "-0.02em",
                                                    lineHeight: 1.15,
                                                }}
                                            >
                                                {step.heading}
                                            </h3>

                                            {/* Description */}
                                            <p
                                                className="text-sm leading-[1.7] max-w-xs mb-6"
                                                style={{ color: "#94A3B8" }}
                                            >
                                                {step.description}
                                            </p>

                                            {/* Progress bar */}
                                            <div
                                                className="h-px w-full max-w-xs"
                                                style={{ background: "#1E2E22" }}
                                            >
                                                <div
                                                    className="h-full transition-[width] duration-100 ease-linear"
                                                    style={{
                                                        width: isActive
                                                            ? `${stepProgress * 100}%`
                                                            : i < activeIndex
                                                                ? "100%"
                                                                : "0%",
                                                        background: sc.accent,
                                                        boxShadow: `0 0 8px ${sc.accent}40`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ════════ RIGHT COLUMN — padded rounded image ════════ */}
                    <div
                        className="w-1/2 h-full relative flex items-center justify-center"
                        style={{ background: "#080C0A" }}
                    >
                        {/* Padded image container */}
                        <div
                            className="relative w-full h-[calc(100vh-4rem)] mx-6 rounded-xl overflow-hidden"
                            style={{ margin: "0 1.5rem" }}
                        >
                            {/* Image layers — crossfade + slide */}
                            {STEPS.map((step, i) => {
                                const isActive = i === activeIndex;
                                const isPast = i < activeIndex;

                                return (
                                    <div
                                        key={i}
                                        className="absolute inset-0 transition-all duration-[600ms] ease-in-out"
                                        style={{
                                            opacity: isActive ? 1 : 0,
                                            transform: isActive
                                                ? "translateY(0)"
                                                : isPast
                                                    ? "translateY(-8%)"
                                                    : "translateY(8%)",
                                            zIndex: isActive ? 2 : 1,
                                        }}
                                    >
                                        <img
                                            src={step.image}
                                            alt={step.heading}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                );
                            })}

                            {/* Colour tint overlay — transitions per step */}
                            <div
                                className="absolute inset-0 pointer-events-none z-10 transition-all duration-[600ms] ease-in-out"
                                style={{
                                    background: c.tint,
                                    mixBlendMode: "color-dodge",
                                    opacity: 0.6,
                                }}
                            />

                            {/* Left edge gradient */}
                            <div
                                className="absolute inset-0 pointer-events-none z-10"
                                style={{
                                    background:
                                        "linear-gradient(to right, #080C0A 0%, transparent 40%)",
                                }}
                            />

                            {/* Bottom gradient */}
                            <div
                                className="absolute inset-0 pointer-events-none z-10"
                                style={{
                                    background:
                                        "linear-gradient(to top, #080C0A 0%, transparent 40%)",
                                }}
                            />

                            {/* Top gradient */}
                            <div
                                className="absolute inset-0 pointer-events-none z-10"
                                style={{
                                    background:
                                        "linear-gradient(to bottom, #080C0A 0%, transparent 20%)",
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
