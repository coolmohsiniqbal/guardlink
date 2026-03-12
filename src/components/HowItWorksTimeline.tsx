"use client";

import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValueEvent,
} from "framer-motion";
import PhoneMockup from "./PhoneMockup";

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
        glow: "rgba(220,38,38,0.14)",
        tint: "rgba(220,38,38,0.28)",
        iconBg: "rgba(220,38,38,0.20)",
    },
    {
        accent: "#D97706",
        glow: "rgba(217,119,6,0.14)",
        tint: "rgba(217,119,6,0.28)",
        iconBg: "rgba(217,119,6,0.20)",
    },
    {
        accent: "#1D4ED8",
        glow: "rgba(29,78,216,0.14)",
        tint: "rgba(29,78,216,0.28)",
        iconBg: "rgba(29,78,216,0.20)",
    },
    {
        accent: "#22C55E",
        glow: "rgba(34,197,94,0.14)",
        tint: "rgba(34,197,94,0.28)",
        iconBg: "rgba(34,197,94,0.20)",
    },
];

/* ══════════════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════════════ */
interface Step {
    num: string;
    heading: string;
    description: string;
    image: string;
}

const STEPS: Step[] = [
    {
        num: "01",
        heading: "Incident Recorded",
        description:
            "A security officer instantly logs the incident from their mobile — time, location, and full details captured on the GuardLink network.",
        image:
            "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200",
    },
    {
        num: "02",
        heading: "Officers Nearby Alerted",
        description:
            "Nearby officers receive an instant alert with suspect details and incident type, enabling immediate coordinated response.",
        image:
            "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=1200",
    },
    {
        num: "03",
        heading: "Law Enforcement Informed",
        description:
            "Law enforcement view live incident details via the GuardLink dashboard — fully briefed before they arrive on scene.",
        image:
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200",
    },
    {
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
    const c = COLOURS[index];

    return (
        <motion.div ref={ref} style={{ opacity, y }} className="mb-16 last:mb-0">
            {/* Image */}
            <div
                className="relative w-full h-[50vh] overflow-hidden mx-4 rounded-xl"
                style={{
                    width: "calc(100% - 2rem)",
                }}
            >
                <img
                    src={step.image}
                    alt={step.heading}
                    className="w-full h-full object-cover"
                />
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
                    style={{
                        display: "block",
                        fontSize: "14px",
                        fontWeight: 700,
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "rgba(255,255,255,0.3)",
                        letterSpacing: "-0.02em",
                        marginBottom: "6px",
                    }}
                >
                    {step.num}
                </span>
                <h3
                    className="text-2xl mb-3"
                    style={{
                        color: "#ffffff",
                        fontWeight: 700,
                        letterSpacing: "-0.04em",
                    }}
                >
                    {step.heading}
                </h3>
                <p
                    className="text-base leading-[1.7] max-w-sm"
                    style={{ color: "rgba(255,255,255,0.5)" }}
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
    const [calloutStep, setCalloutStep] = React.useState(0);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    /* Map overall scroll to active step + callout sub-progress */
    useMotionValueEvent(scrollYProgress, "change", (v) => {
        const adjusted = Math.max(0, Math.min(1, (v - 0.08) / 0.84));
        const raw = adjusted * TOTAL;
        const idx = Math.min(TOTAL - 1, Math.floor(raw));
        setActiveIndex(idx);

        /* Callout appears partway into step 1 */
        if (idx === 0) {
            const stepLocal = raw - Math.floor(raw);
            setCalloutStep(stepLocal > 0.2 ? 1 : 0);
        }
    });

    /* Current step colours */
    const c = COLOURS[activeIndex];

    /* ── Industry-standard spacing tokens ── */
    const CONTAINER_MAX = "1280px";      /* max-width for content (standard: 1200–1440px) */
    const GUTTER = "clamp(24px, 5vw, 80px)";  /* responsive side padding */
    const COL_GAP = "clamp(32px, 4vw, 64px)"; /* gap between left & right columns */

    return (
        <section
            style={{ background: "#080C0A" }}
            className="relative w-screen -ml-[calc((100vw-100%)/2)]"
        >
            {/* ── Intro header ── */}
            <div
                className="pt-40 pb-16 text-center"
                style={{
                    maxWidth: CONTAINER_MAX,
                    margin: "0 auto",
                    padding: `160px ${GUTTER} 64px`,
                }}
            >
                <h2
                    className="text-4xl md:text-6xl mb-4"
                    style={{
                        color: "#ffffff",
                        fontWeight: 700,
                        letterSpacing: "-0.04em",
                        lineHeight: 1.1,
                    }}
                >
                    From Incident to Arrest
                </h2>
                <p
                    className="text-lg mt-4 max-w-lg mx-auto"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                >
                    See how GuardLink connects every officer on the ground.
                </p>
            </div>

            {/* ── MOBILE layout ── */}
            <div className="md:hidden pb-24" style={{ padding: `0 ${GUTTER} 96px` }}>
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
                <div className="sticky top-0 h-screen w-full flex items-center justify-center">
                    {/* Centred max-width container */}
                    <div
                        style={{
                            width: "100%",
                            maxWidth: CONTAINER_MAX,
                            height: "100%",
                            margin: "0 auto",
                            padding: `0 ${GUTTER}`,
                            display: "flex",
                            gap: COL_GAP,
                        }}
                    >
                    {/* ════════ LEFT COLUMN ════════ */}
                    <div
                        className="h-full flex items-start relative overflow-hidden transition-all duration-[600ms] ease-in-out"
                        style={{ background: "#080C0A", flex: "1 1 50%" }}
                    >
                        {/* Background glow */}
                        <div
                            className="absolute inset-0 pointer-events-none transition-all duration-[600ms] ease-in-out"
                            style={{
                                background: `radial-gradient(ellipse at bottom left, ${c.glow} 0%, transparent 70%)`,
                            }}
                        />

                        {/* Step content — crossfade, top-aligned */}
                        <div className="relative w-full pt-[clamp(120px,18vh,200px)]">
                            {STEPS.map((step, i) => {
                                const isActive = i === activeIndex;

                                return (
                                    <div
                                        key={i}
                                        className="absolute inset-0 flex items-start pt-[clamp(120px,18vh,200px)] transition-all duration-[600ms] ease-in-out"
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
                                        <div className="max-w-lg">
                                            {/* Step number — above heading, bold, light */}
                                            <span
                                                className="transition-all duration-[600ms] ease-in-out"
                                                style={{
                                                    display: "block",
                                                    fontSize: "16px",
                                                    fontWeight: 700,
                                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                                    color: "rgba(255,255,255,0.25)",
                                                    letterSpacing: "-0.02em",
                                                    marginBottom: "10px",
                                                }}
                                            >
                                                {step.num}
                                            </span>

                                            {/* Heading */}
                                            <h3
                                                className="text-3xl lg:text-5xl mb-5"
                                                style={{
                                                    color: "#ffffff",
                                                    fontWeight: 700,
                                                    letterSpacing: "-0.04em",
                                                    lineHeight: 1.1,
                                                }}
                                            >
                                                {step.heading}
                                            </h3>

                                            {/* Description */}
                                            <p
                                                className="text-base lg:text-lg leading-[1.7] max-w-md"
                                                style={{ color: "rgba(255,255,255,0.5)" }}
                                            >
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ════════ RIGHT COLUMN ════════ */}
                    <div
                        className="h-full relative flex items-center justify-center"
                        style={{ background: "#080C0A", flex: "1 1 50%", padding: "40px 0 32px" }}
                    >
                        {/* ── Step 1: PhoneMockup with callouts ── */}
                        <div
                            className="absolute inset-0 flex items-center justify-center transition-all duration-[600ms] ease-in-out"
                            style={{
                                opacity: activeIndex === 0 ? 1 : 0,
                                transform: activeIndex === 0 ? "translateY(0)" : "translateY(-8%)",
                                zIndex: activeIndex === 0 ? 3 : 1,
                                pointerEvents: activeIndex === 0 ? "auto" : "none",
                                padding: "40px 0 32px",
                            }}
                        >
                            <PhoneMockup calloutStep={calloutStep} />
                        </div>

                        {/* ── Steps 2–4: Image container ── */}
                        <div
                            className="relative w-full h-[calc(100vh-12rem)] rounded-xl overflow-hidden transition-all duration-[600ms] ease-in-out"
                            style={{
                                boxShadow: `0 0 40px ${c.glow}, 0 8px 32px rgba(0,0,0,0.4)`,
                                opacity: activeIndex > 0 ? 1 : 0,
                            }}
                        >
                            {/* Image layers — crossfade + slide (steps 2-4 only) */}
                            {STEPS.map((step, i) => {
                                if (i === 0) return null; // Step 1 uses PhoneMockup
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

                            {/* Colour tint overlay */}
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
            </div>
        </section>
    );
}
