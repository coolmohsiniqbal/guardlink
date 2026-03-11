"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── Timeline Steps ── */
const STEPS = [
    {
        num: "01",
        title: "Officer Reports Alert",
        desc: "Incident recorded by witnessing security officer on the GuardLink network",
        detail: "A security officer on patrol identifies and reports a live incident directly from the field using the GuardLink mobile app. GPS location, incident type, suspect description, and photographic evidence are captured instantly.",
        color: "#22C55E",
        dimColor: "rgba(34,197,94,0.12)",
        borderColor: "rgba(34,197,94,0.25)",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?w=560&h=380&fit=crop&crop=center&q=80",
        imageAlt: "Security officer reporting incident on mobile device",
    },
    {
        num: "02",
        title: "Zone Officers Alerted",
        desc: "Nearby security officers alerted with incident and suspect details",
        detail: "All officers in the same zone and adjacent zones receive instant push notifications with full incident details — suspect description, direction of travel, and severity level — enabling coordinated response within seconds.",
        color: "#D97706",
        dimColor: "rgba(217,119,6,0.12)",
        borderColor: "rgba(217,119,6,0.25)",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=560&h=380&fit=crop&crop=center&q=80",
        imageAlt: "Multiple officers receiving alert notifications",
    },
    {
        num: "03",
        title: "Police Dashboard Live",
        desc: "Law enforcement able to view incident details in real time",
        detail: "Police command centres have a dedicated dashboard showing all active incidents in real time. Full details including CCTV stills, officer positions, and incident progression are available at a glance for informed decision-making.",
        color: "#3B82F6",
        dimColor: "rgba(59,130,246,0.12)",
        borderColor: "rgba(59,130,246,0.25)",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=560&h=380&fit=crop&crop=center&q=80",
        imageAlt: "Police command dashboard showing live incidents",
    },
    {
        num: "04",
        title: "Suspect Apprehended",
        desc: "Suspect arrested based on intelligence shared on the network",
        detail: "With real-time intelligence flowing between security officers and law enforcement, response times are slashed. Suspects are identified, tracked, and apprehended using the shared network of connected operatives across the zone.",
        color: "#EF4444",
        dimColor: "rgba(239,68,68,0.12)",
        borderColor: "rgba(239,68,68,0.25)",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
        image: "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?w=560&h=380&fit=crop&crop=center&q=80",
        imageAlt: "Law enforcement apprehending suspect",
    },
];

export default function HowItWorksTimeline() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            /* ── Animate the vertical timeline line growing ── */
            if (lineRef.current) {
                gsap.fromTo(
                    lineRef.current,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 60%",
                            end: "bottom 40%",
                            scrub: 1,
                        },
                    }
                );
            }

            /* ── Animate each step ── */
            stepsRef.current.forEach((step, i) => {
                if (!step) return;

                const leftContent = step.querySelector(".timeline-left");
                const rightContent = step.querySelector(".timeline-right");
                const dot = step.querySelector(".timeline-dot");
                const connector = step.querySelector(".timeline-connector");

                /* Dot pulse in */
                if (dot) {
                    gsap.fromTo(
                        dot,
                        { scale: 0, opacity: 0 },
                        {
                            scale: 1,
                            opacity: 1,
                            duration: 0.4,
                            ease: "back.out(1.7)",
                            scrollTrigger: {
                                trigger: step,
                                start: "top 75%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }

                /* Connector line draw */
                if (connector) {
                    gsap.fromTo(
                        connector,
                        { scaleX: 0 },
                        {
                            scaleX: 1,
                            duration: 0.3,
                            delay: 0.15,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: step,
                                start: "top 75%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }

                /* Left text slides in */
                if (leftContent) {
                    gsap.fromTo(
                        leftContent,
                        { x: -60, opacity: 0 },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 0.6,
                            delay: 0.2,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: step,
                                start: "top 75%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }

                /* Right image slides in */
                if (rightContent) {
                    gsap.fromTo(
                        rightContent,
                        { x: 60, opacity: 0 },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 0.6,
                            delay: 0.35,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: step,
                                start: "top 75%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
            {/* Background texture */}
            <div className="absolute inset-0 diagonal-texture pointer-events-none opacity-30" />

            {/* Section header */}
            <div className="max-w-7xl mx-auto px-6 mb-20">
                <div className="text-center">
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
                        style={{ background: "rgba(34,197,94,0.08)", color: "#22C55E", border: "1px solid rgba(34,197,94,0.2)" }}
                    >
                        How It Works
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white-soft tracking-tight mb-4" style={{ letterSpacing: "-0.02em" }}>
                        From Alert to Arrest
                    </h2>
                    <p className="text-steel text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        A seamless chain of intelligence connecting security officers and law enforcement in real time.
                    </p>
                </div>
            </div>

            {/* Timeline */}
            <div className="max-w-6xl mx-auto px-6 relative">
                {/* Vertical line (center spine) */}
                <div
                    className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block"
                    style={{ background: "rgba(30,46,34,0.5)" }}
                />
                {/* Animated growing line */}
                <div
                    ref={lineRef}
                    className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 origin-top hidden md:block"
                    style={{ background: "rgba(34,197,94,0.3)" }}
                />

                {/* Steps */}
                <div className="flex flex-col gap-24 md:gap-32">
                    {STEPS.map((step, i) => (
                        <div
                            key={step.num}
                            ref={(el) => { stepsRef.current[i] = el; }}
                            className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-12 items-center"
                        >
                            {/* ── LEFT: Text content ── */}
                            <div className="timeline-left md:text-right">
                                <div className="inline-flex items-center gap-3 mb-4 md:flex-row-reverse">
                                    <span
                                        className="font-mono text-sm font-bold tracking-wider"
                                        style={{ color: step.color }}
                                    >
                                        STEP {step.num}
                                    </span>
                                    <span
                                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                                        style={{ background: step.dimColor, border: `1px solid ${step.borderColor}` }}
                                        dangerouslySetInnerHTML={{ __html: step.icon.replace('width="24"', 'width="16"').replace('height="24"', 'height="16"') }}
                                    />
                                </div>

                                <h3
                                    className="text-xl md:text-2xl font-bold text-white-soft mb-3"
                                    style={{ letterSpacing: "-0.01em" }}
                                >
                                    {step.title}
                                </h3>

                                {/* Bracketed sentence — the key description */}
                                <div
                                    className="rounded-lg px-4 py-3 mb-4 md:ml-auto"
                                    style={{
                                        background: step.dimColor,
                                        border: `1px solid ${step.borderColor}`,
                                        maxWidth: "420px",
                                    }}
                                >
                                    <p
                                        className="text-sm font-medium leading-relaxed"
                                        style={{ color: step.color }}
                                    >
                                        {step.desc}
                                    </p>
                                </div>

                                <p className="text-steel text-sm leading-relaxed max-w-md md:ml-auto">
                                    {step.detail}
                                </p>
                            </div>

                            {/* ── CENTER: Timeline dot + connector ── */}
                            <div className="hidden md:flex flex-col items-center relative" style={{ width: "48px" }}>
                                {/* Connector line left */}
                                <div
                                    className="timeline-connector absolute top-1/2 right-full h-px origin-right"
                                    style={{ width: "24px", background: step.borderColor }}
                                />
                                {/* Dot */}
                                <div
                                    className="timeline-dot relative z-10 w-12 h-12 rounded-full flex items-center justify-center"
                                    style={{
                                        background: step.dimColor,
                                        border: `2px solid ${step.borderColor}`,
                                        boxShadow: `0 0 20px ${step.dimColor}`,
                                    }}
                                >
                                    <span
                                        className="font-mono text-xs font-bold"
                                        style={{ color: step.color }}
                                    >
                                        {step.num}
                                    </span>
                                </div>
                                {/* Connector line right */}
                                <div
                                    className="timeline-connector absolute top-1/2 left-full h-px origin-left"
                                    style={{ width: "24px", background: step.borderColor }}
                                />
                            </div>

                            {/* ── RIGHT: Image ── */}
                            <div className="timeline-right">
                                <div
                                    className="rounded-2xl overflow-hidden relative group"
                                    style={{
                                        border: `1px solid ${step.borderColor}`,
                                        boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${step.dimColor}`,
                                    }}
                                >
                                    <img
                                        src={step.image}
                                        alt={step.imageAlt}
                                        className="w-full h-56 md:h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* Dark gradient overlay */}
                                    <div
                                        className="absolute inset-0 pointer-events-none"
                                        style={{
                                            background: `linear-gradient(135deg, rgba(8,12,10,0.5), rgba(8,12,10,0.2)), linear-gradient(to top, rgba(8,12,10,0.7) 0%, transparent 40%)`,
                                        }}
                                    />

                                    {/* Step badge on image */}
                                    <div
                                        className="absolute top-3 left-3 px-3 py-1 rounded-md font-mono text-xs font-bold tracking-wider"
                                        style={{
                                            background: "rgba(8,12,10,0.7)",
                                            backdropFilter: "blur(8px)",
                                            color: step.color,
                                            border: `1px solid ${step.borderColor}`,
                                        }}
                                    >
                                        {step.num} / 04
                                    </div>

                                    {/* Bottom caption */}
                                    <div className="absolute bottom-0 left-0 right-0 px-4 py-3">
                                        <p
                                            className="text-xs font-medium"
                                            style={{ color: "rgba(226,232,240,0.7)" }}
                                        >
                                            {step.title}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
