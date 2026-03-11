"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eye, Bell, Shield, CheckCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── Timeline data ── */
const ENTRIES = [
    {
        icon: Eye,
        title: "Incident Recorded",
        subtitle: "Step 01 — Detection",
        description:
            "A witnessing security officer on the GuardLink network records the incident instantly from their mobile device, capturing time, location, and full incident details.",
        items: [
            "One-tap incident logging from the GuardLink mobile app",
            "Automatic timestamp and GPS location captured",
            "Photo and voice note attachments supported",
            "Incident visible across the network immediately",
        ],
        cta: { label: "See It In Action", href: "#" },
    },
    {
        icon: Bell,
        title: "Officers Alerted",
        subtitle: "Step 02 — Network Response",
        description:
            "Nearby security officers on the GuardLink network are instantly alerted with full incident details and suspect description, enabling immediate coordinated response.",
        items: [
            "Push alert sent to all officers within the zone",
            "Suspect description and incident type shared instantly",
            "Officers can acknowledge and mark themselves responding",
            "Live map shows all active units and their positions",
        ],
    },
    {
        icon: Shield,
        title: "Law Enforcement Informed",
        subtitle: "Step 03 — Intelligence Sharing",
        description:
            "Law enforcement are able to view full incident details in real time through the GuardLink command dashboard, arriving on scene fully briefed before they get there.",
        items: [
            "Live incident feed accessible to authorised law enforcement",
            "Full timeline of events with officer notes attached",
            "Suspect details, photos and last known location shared",
            "No delays — intelligence flows the moment it is logged",
        ],
    },
    {
        icon: CheckCircle,
        title: "Suspect Arrested",
        subtitle: "Step 04 — Resolution",
        description:
            "Acting on intelligence shared across the GuardLink network, law enforcement make a swift arrest — a direct result of real-time coordination between security officers on the ground.",
        items: [
            "Faster response times due to pre-arrival intelligence",
            "Full incident audit trail retained for evidence",
            "Outcome logged and shared back across the network",
            "Case file exportable for court and compliance use",
        ],
    },
];

/* ── Timeline Entry Card ── */
function TimelineEntry({
    entry,
    index,
    isActive,
}: {
    entry: (typeof ENTRIES)[0];
    index: number;
    isActive: boolean;
}) {
    const Icon = entry.icon;

    return (
        <div className="timeline-entry relative grid grid-cols-[40px_1fr] md:grid-cols-[40px_1fr] gap-6 md:gap-8 pb-16 last:pb-0">
            {/* ── Spine: icon circle + connector ── */}
            <div className="flex flex-col items-center">
                {/* Icon circle */}
                <div
                    className="timeline-dot relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-500"
                    style={{
                        background: isActive ? "#22C55E" : "#162018",
                        border: isActive
                            ? "2px solid #22C55E"
                            : "2px solid #1E2E22",
                        boxShadow: isActive
                            ? "0 0 20px rgba(34,197,94,0.3), 0 0 40px rgba(34,197,94,0.1)"
                            : "none",
                    }}
                >
                    <Icon
                        size={18}
                        className="transition-colors duration-500"
                        style={{ color: isActive ? "#080C0A" : "#94A3B8" }}
                    />
                </div>

                {/* Connector line */}
                {index < ENTRIES.length - 1 && (
                    <div className="timeline-connector flex-1 w-px mt-3 relative">
                        <div
                            className="absolute inset-0"
                            style={{ background: "#1E2E22" }}
                        />
                        <div
                            className="absolute inset-0 origin-top transition-transform duration-700"
                            style={{
                                background: "rgba(34,197,94,0.4)",
                                transform: isActive ? "scaleY(1)" : "scaleY(0)",
                            }}
                        />
                    </div>
                )}
            </div>

            {/* ── Card content ── */}
            <div
                className="timeline-card rounded-xl overflow-hidden transition-all duration-500"
                style={{
                    background: "#0F1510",
                    border: isActive
                        ? "1px solid #22C55E"
                        : "1px solid #1E2E22",
                    boxShadow: isActive
                        ? "0 0 30px rgba(34,197,94,0.08), 0 8px 32px rgba(0,0,0,0.3)"
                        : "0 4px 16px rgba(0,0,0,0.2)",
                }}
            >
                <div className="p-6 md:p-8">
                    {/* Subtitle */}
                    <span
                        className="inline-block mb-3 text-[11px] font-bold tracking-[0.12em] uppercase"
                        style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: "#22C55E",
                        }}
                    >
                        {entry.subtitle}
                    </span>

                    {/* Title */}
                    <h3
                        className="text-xl md:text-2xl font-extrabold mb-3"
                        style={{
                            color: "#E2E8F0",
                            letterSpacing: "-0.01em",
                        }}
                    >
                        {entry.title}
                    </h3>

                    {/* Description */}
                    <p
                        className="text-sm md:text-[15px] leading-relaxed mb-6"
                        style={{ color: "#94A3B8" }}
                    >
                        {entry.description}
                    </p>

                    {/* Bullet items */}
                    <ul className="space-y-3 mb-6">
                        {entry.items.map((item, i) => (
                            <li
                                key={i}
                                className="timeline-item flex items-start gap-3 text-sm"
                                style={{ color: "#94A3B8" }}
                            >
                                <span
                                    className="w-1.5 h-1.5 rounded-full mt-[7px] shrink-0"
                                    style={{ background: "#22C55E" }}
                                />
                                {item}
                            </li>
                        ))}
                    </ul>

                    {/* CTA button (only on entry 1) */}
                    {entry.cta && (
                        <a
                            href={entry.cta.href}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:brightness-110"
                            style={{
                                background: "#1B4FD8",
                                color: "#FFFFFF",
                            }}
                        >
                            {entry.cta.label}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ── Main Component ── */
export default function HowItWorksTimeline() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const entriesRef = useRef<(HTMLDivElement | null)[]>([]);
    const [activeIndex, setActiveIndex] = useState(-1);

    useEffect(() => {
        const ctx = gsap.context(() => {
            /* ── Section header animation ── */
            const header = sectionRef.current?.querySelector(".timeline-header");
            if (header) {
                gsap.fromTo(
                    header,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: header,
                            start: "top 85%",
                            toggleActions: "play none none none",
                        },
                    }
                );
            }

            /* ── Each entry: staggered reveal + activate on scroll ── */
            const entryEls = sectionRef.current?.querySelectorAll(".timeline-entry");
            entryEls?.forEach((entry, i) => {
                const dot = entry.querySelector(".timeline-dot");
                const card = entry.querySelector(".timeline-card");
                const items = entry.querySelectorAll(".timeline-item");

                /* Dot scale in */
                if (dot) {
                    gsap.fromTo(
                        dot,
                        { scale: 0, opacity: 0 },
                        {
                            scale: 1,
                            opacity: 1,
                            duration: 0.5,
                            ease: "back.out(1.7)",
                            scrollTrigger: {
                                trigger: entry,
                                start: "top 78%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }

                /* Card slide up */
                if (card) {
                    gsap.fromTo(
                        card,
                        { y: 50, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.6,
                            delay: 0.15,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: entry,
                                start: "top 78%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }

                /* List items stagger in */
                if (items.length) {
                    gsap.fromTo(
                        items,
                        { x: -20, opacity: 0 },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 0.4,
                            stagger: 0.08,
                            delay: 0.35,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: entry,
                                start: "top 78%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }

                /* Set active state when entry scrolls into center */
                ScrollTrigger.create({
                    trigger: entry,
                    start: "top 60%",
                    end: "bottom 40%",
                    onEnter: () => setActiveIndex((prev) => Math.max(prev, i)),
                    onEnterBack: () => setActiveIndex(i),
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative py-24 md:py-32 overflow-hidden"
            style={{ background: "#080C0A" }}
        >
            {/* Subtle background texture */}
            <div className="absolute inset-0 diagonal-texture pointer-events-none opacity-20" />

            {/* ── Header ── */}
            <div className="timeline-header max-w-3xl mx-auto px-6 mb-16 md:mb-20 text-center">
                <span
                    className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase mb-6"
                    style={{
                        fontFamily: "JetBrains Mono, monospace",
                        background: "rgba(34,197,94,0.08)",
                        color: "#22C55E",
                        border: "1px solid rgba(34,197,94,0.2)",
                    }}
                >
                    The Process
                </span>
                <h2
                    className="text-3xl md:text-5xl font-extrabold mb-5"
                    style={{
                        color: "#E2E8F0",
                        letterSpacing: "-0.025em",
                        lineHeight: 1.15,
                    }}
                >
                    How GuardLink Works
                </h2>
                <p
                    className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
                    style={{ color: "#94A3B8" }}
                >
                    From incident to arrest — GuardLink connects every officer on
                    the ground in real time, sharing intelligence across the network
                    the moment it matters most.
                </p>
            </div>

            {/* ── Timeline entries ── */}
            <div className="max-w-2xl mx-auto px-6">
                {ENTRIES.map((entry, i) => (
                    <div
                        key={i}
                        ref={(el) => {
                            entriesRef.current[i] = el;
                        }}
                    >
                        <TimelineEntry
                            entry={entry}
                            index={i}
                            isActive={i <= activeIndex}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
