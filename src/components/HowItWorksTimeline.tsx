"use client";

import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValueEvent,
} from "framer-motion";
import { Eye, Bell, Shield, CheckCircle, type LucideIcon } from "lucide-react";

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
   MOBILE STEP — vertical stack, fade in on scroll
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

    return (
        <motion.div ref={ref} style={{ opacity, y }} className="mb-16 last:mb-0">
            {/* Image */}
            <div className="relative w-full h-[50vh] overflow-hidden">
                <img
                    src={step.image}
                    alt={step.heading}
                    className="w-full h-full object-cover"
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
                        color: "#22C55E",
                    }}
                >
                    STEP {step.num} / 0{TOTAL}
                </span>
                <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                    style={{
                        background: "#162018",
                        border: "1px solid rgba(34,197,94,0.2)",
                    }}
                >
                    <Icon size={20} style={{ color: "#22C55E" }} />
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

    /* Map overall scroll → active step + per-step progress */
    useMotionValueEvent(scrollYProgress, "change", (v) => {
        /* Reserve first 10% and last 5% of scroll for entry/exit */
        const adjusted = Math.max(0, Math.min(1, (v - 0.08) / 0.84));
        const raw = adjusted * TOTAL;
        const idx = Math.min(TOTAL - 1, Math.floor(raw));
        const progress = raw - idx;
        setActiveIndex(idx);
        setStepProgress(Math.min(1, progress));
    });

    /* Motion values for left content — lead (shifts slightly earlier) */
    const contentLeadProgress = useTransform(scrollYProgress, (v) => {
        const adjusted = Math.max(0, Math.min(1, (v - 0.06) / 0.84));
        return adjusted * TOTAL;
    });

    /* Motion values for right image — lag (shifts slightly later) */
    const imagelagProgress = useTransform(scrollYProgress, (v) => {
        const adjusted = Math.max(0, Math.min(1, (v - 0.10) / 0.84));
        return adjusted * TOTAL;
    });

    /* Overall green line progress (0 → 1 across full section) */
    const lineProgress = useTransform(scrollYProgress, [0.08, 0.92], [0, 1]);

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

            {/* ── MOBILE layout (< md) ── */}
            <div className="md:hidden px-0 pb-24">
                {STEPS.map((step, i) => (
                    <MobileStep key={i} step={step} index={i} />
                ))}
            </div>

            {/* ── DESKTOP parallax scroll (≥ md) ── */}
            <div
                ref={sectionRef}
                className="hidden md:block relative"
                style={{ height: "500vh" }}
            >
                <div className="sticky top-0 h-screen w-full flex">
                    {/* ════════ LEFT COLUMN ════════ */}
                    <div
                        className="w-1/2 h-full flex items-center relative"
                        style={{ background: "#080C0A" }}
                    >
                        {/* Vertical connector line (background track) */}
                        <div
                            className="absolute left-12 top-[15%] bottom-[15%] w-px"
                            style={{ background: "#1E2E22" }}
                        />
                        {/* Green progress fill */}
                        <motion.div
                            className="absolute left-12 top-[15%] w-px origin-top"
                            style={{
                                background: "#22C55E",
                                height: "70%",
                                scaleY: lineProgress,
                                boxShadow: "0 0 6px rgba(34,197,94,0.3)",
                            }}
                        />

                        {/* Step dots on the line */}
                        {STEPS.map((_, i) => {
                            const dotTop = 15 + (70 / (TOTAL - 1)) * i;
                            const isActive = i <= activeIndex;
                            return (
                                <div
                                    key={i}
                                    className="absolute left-12 -translate-x-1/2 w-3 h-3 rounded-full border-2 transition-all duration-500 z-10"
                                    style={{
                                        top: `${dotTop}%`,
                                        background: isActive ? "#22C55E" : "#080C0A",
                                        borderColor: isActive ? "#22C55E" : "#1E2E22",
                                        boxShadow: isActive
                                            ? "0 0 10px rgba(34,197,94,0.4)"
                                            : "none",
                                    }}
                                />
                            );
                        })}

                        {/* Step content — crossfade */}
                        <div className="relative pl-24 pr-8 w-full">
                            {STEPS.map((step, i) => {
                                const Icon = step.icon;
                                const isActive = i === activeIndex;

                                return (
                                    <div
                                        key={i}
                                        className="absolute inset-0 flex items-center pl-24 pr-8 transition-all duration-500"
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
                                                    color: "#22C55E",
                                                }}
                                            >
                                                STEP {step.num} / 0{TOTAL}
                                            </span>

                                            {/* Icon */}
                                            <div
                                                className="w-10 h-10 rounded-lg flex items-center justify-center mb-5"
                                                style={{
                                                    background: "#162018",
                                                    border: "1px solid rgba(34,197,94,0.2)",
                                                }}
                                            >
                                                <Icon
                                                    size={20}
                                                    style={{ color: "#22C55E" }}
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
                                                        background: "#22C55E",
                                                        boxShadow:
                                                            "0 0 8px rgba(34,197,94,0.3)",
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ════════ RIGHT COLUMN — full bleed image ════════ */}
                    <div
                        className="w-1/2 h-full relative overflow-hidden"
                        style={{ background: "#080C0A" }}
                    >
                        {/* Image layers — crossfade + slide */}
                        {STEPS.map((step, i) => {
                            const isActive = i === activeIndex;
                            const isPast = i < activeIndex;

                            return (
                                <div
                                    key={i}
                                    className="absolute inset-0 transition-all duration-[600ms] ease-out"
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

                        {/* Left edge gradient — blends into left column */}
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

                        {/* Top subtle gradient */}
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
        </section>
    );
}
