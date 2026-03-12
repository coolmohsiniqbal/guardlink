"use client";

import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValueEvent,
} from "framer-motion";
import PhoneMockup from "./PhoneMockup";
import PhoneMockupAlert from "./PhoneMockupAlert";
import LaptopMockup from "./LaptopMockup";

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
    const [calloutStep2, setCalloutStep2] = React.useState(0);
    const [hasEntered, setHasEntered] = React.useState(false);
    const [introOpacity, setIntroOpacity] = React.useState(1);
    const [typeProgress, setTypeProgress] = React.useState(0);
    const [subtitleOpacity, setSubtitleOpacity] = React.useState(0);

    const HERO_TITLE = "From Incident to Arrest";
    const HERO_SUBTITLE = "See how GuardLink connects every officer on the ground.";

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    /*
     * Scroll phases:
     *  0–8%   → Typewriter: heading characters reveal
     *  8–11%  → Subtitle fades in, hold
     * 11–15%  → Hero fades out + slides up
     * 15–100% → Timeline steps
     */
    useMotionValueEvent(scrollYProgress, "change", (v) => {
        /* Phase 1: Typewriter (0–8%) */
        const typeProg = Math.min(1, Math.max(0, v / 0.08));
        setTypeProgress(typeProg);

        /* Phase 2: Subtitle fade-in (8–11%) */
        const subProg = Math.min(1, Math.max(0, (v - 0.08) / 0.03));
        setSubtitleOpacity(subProg);

        /* Phase 3: Hero fades out (11–15%) */
        const fadeOutProg = Math.min(1, Math.max(0, (v - 0.11) / 0.04));
        setIntroOpacity(1 - fadeOutProg);

        /* Phase 4: Timeline steps (15–100%) */
        const TIMELINE_START = 0.15;
        const adjusted = Math.max(0, Math.min(1, (v - TIMELINE_START) / (1 - TIMELINE_START - 0.04)));
        const raw = adjusted * TOTAL;
        const idx = Math.min(TOTAL - 1, Math.floor(raw));
        setActiveIndex(idx);

        /* Mark section as entered once hero fades away */
        if (v > TIMELINE_START && !hasEntered) setHasEntered(true);

        /* Callout appears partway into step 1 */
        if (idx === 0) {
            const stepLocal = raw - Math.floor(raw);
            setCalloutStep(stepLocal > 0.2 ? 1 : 0);
        }
        /* Callout appears partway into step 2 */
        if (idx === 1) {
            const stepLocal = raw - Math.floor(raw);
            setCalloutStep2(stepLocal > 0.2 ? 1 : 0);
        }
    });

    /* Current step colours */
    const c = COLOURS[activeIndex];

    return (
        <section
            style={{ background: "#080C0A" }}
            className="relative w-screen -ml-[calc((100vw-100%)/2)]"
        >
            {/* Intro header is now inside the sticky scroll section */}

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
                style={{ height: "700vh" }}
            >
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    {/* ── Full-screen intro hero — typewriter + fade out ── */}
                    <div
                        className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none"
                        style={{
                            opacity: introOpacity,
                            transform: `translateY(${(1 - introOpacity) * -60}px)`,
                        }}
                    >
                        {/* Typewriter heading */}
                        <h2
                            style={{
                                color: "#ffffff",
                                fontWeight: 700,
                                letterSpacing: "-0.04em",
                                lineHeight: 1.05,
                                fontSize: "clamp(48px, 7vw, 96px)",
                                textAlign: "center",
                                maxWidth: "900px",
                                padding: "0 24px",
                            }}
                        >
                            {/* Visible characters */}
                            <span>{HERO_TITLE.slice(0, Math.round(typeProgress * HERO_TITLE.length))}</span>
                            {/* Blinking cursor — only show while typing */}
                            {typeProgress < 1 && (
                                <span
                                    style={{
                                        display: "inline-block",
                                        width: "3px",
                                        height: "0.85em",
                                        background: "#22C55E",
                                        marginLeft: "2px",
                                        verticalAlign: "baseline",
                                        animation: "blink-cursor 0.7s step-end infinite",
                                    }}
                                />
                            )}
                            {/* Invisible remainder — reserves space to prevent layout shift */}
                            <span style={{ visibility: "hidden" }}>{HERO_TITLE.slice(Math.round(typeProgress * HERO_TITLE.length))}</span>
                        </h2>

                        {/* Subtitle — fades in after typing completes */}
                        <p
                            style={{
                                color: "rgba(255,255,255,0.5)",
                                fontSize: "clamp(16px, 1.5vw, 22px)",
                                marginTop: "20px",
                                textAlign: "center",
                                maxWidth: "500px",
                                padding: "0 24px",
                                opacity: subtitleOpacity,
                                transform: `translateY(${(1 - subtitleOpacity) * 10}px)`,
                            }}
                        >
                            {HERO_SUBTITLE}
                        </p>
                    </div>

                    {/* ── Timeline columns ── */}
                    <div className="w-full h-full flex" style={{ opacity: hasEntered ? 1 : 0, transition: "opacity 0.6s ease-out" }}>
                    {/* ════════ LEFT COLUMN ════════ */}
                    <div
                        className="w-1/2 h-full flex items-start relative overflow-hidden transition-all duration-[600ms] ease-in-out"
                        style={{ background: "#080C0A" }}
                    >
                        {/* Background glow */}
                        <div
                            className="absolute inset-0 pointer-events-none transition-all duration-[600ms] ease-in-out"
                            style={{
                                background: `radial-gradient(ellipse at bottom left, ${c.glow} 0%, transparent 70%)`,
                            }}
                        />

                        {/* Step content — crossfade, top-aligned */}
                        <div className="relative pl-16 pr-8 w-full pt-[clamp(120px,18vh,200px)]">
                            {STEPS.map((step, i) => {
                                const isActive = i === activeIndex;
                                /* Step 1 needs hasEntered for initial entrance animation */
                                const isVisible = isActive && (i > 0 || hasEntered);

                                return (
                                    <div
                                        key={i}
                                        className="absolute inset-0 flex items-start pl-16 pr-8 pt-[clamp(120px,18vh,200px)] transition-all duration-[800ms] ease-out"
                                        style={{
                                            opacity: isVisible ? 1 : 0,
                                            transform: isVisible
                                                ? "translateY(0)"
                                                : i < activeIndex
                                                    ? "translateY(-30px)"
                                                    : "translateY(40px)",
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

                    {/* ════════ RIGHT COLUMN — matching padding ════════ */}
                    <div
                        className="w-1/2 h-full relative flex items-center justify-center pt-[40px] pb-8 pl-6 pr-16"
                        style={{ background: "#080C0A" }}
                    >
                        {/* ── Step 1: PhoneMockup with callouts ── */}
                        <div
                            className="absolute inset-0 flex items-center justify-center transition-all duration-[800ms] ease-out pt-[40px] pb-8 pl-6 pr-16"
                            style={{
                                opacity: activeIndex === 0 && hasEntered ? 1 : 0,
                                transform: activeIndex === 0 && hasEntered ? "translateY(0) scale(1)" : activeIndex > 0 ? "translateY(-8%) scale(0.97)" : "translateY(30px) scale(0.97)",
                                zIndex: activeIndex === 0 ? 3 : 1,
                                pointerEvents: activeIndex === 0 ? "auto" : "none",
                            }}
                        >
                            <PhoneMockup calloutStep={calloutStep} />
                        </div>

                        {/* ── Step 2: PhoneMockupAlert with callouts ── */}
                        <div
                            className="absolute inset-0 flex items-center justify-center transition-all duration-[600ms] ease-in-out pt-[40px] pb-8 pl-6 pr-16"
                            style={{
                                opacity: activeIndex === 1 ? 1 : 0,
                                transform: activeIndex === 1 ? "translateY(0)" : activeIndex < 1 ? "translateY(8%)" : "translateY(-8%)",
                                zIndex: activeIndex === 1 ? 3 : 1,
                                pointerEvents: activeIndex === 1 ? "auto" : "none",
                            }}
                        >
                            <PhoneMockupAlert calloutStep={calloutStep2} />
                        </div>

                        {/* ── Step 3: LaptopMockup with dashboard ── */}
                        <div
                            className="absolute inset-0 flex items-center justify-center transition-all duration-[800ms] ease-out pt-[40px] pb-8 pl-6 pr-16"
                            style={{
                                opacity: activeIndex === 2 ? 1 : 0,
                                transform: activeIndex === 2 ? "translateY(0)" : activeIndex < 2 ? "translateY(8%)" : "translateY(-8%)",
                                zIndex: activeIndex === 2 ? 3 : 1,
                                pointerEvents: activeIndex === 2 ? "auto" : "none",
                            }}
                        >
                            <LaptopMockup />
                        </div>

                        {/* ── Step 4: Image container ── */}
                        <div
                            className="relative w-full h-[calc(100vh-16rem)] rounded-xl overflow-hidden transition-all duration-[600ms] ease-in-out"
                            style={{
                                boxShadow: `0 0 40px ${c.glow}, 0 8px 32px rgba(0,0,0,0.4)`,
                                opacity: activeIndex > 2 ? 1 : 0,
                            }}
                        >
                            {/* Image layers — step 4 only */}
                            {STEPS.map((step, i) => {
                                if (i <= 2) return null; // Steps 1-3 use custom mockups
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
