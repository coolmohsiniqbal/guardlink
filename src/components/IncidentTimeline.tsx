"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const STEPS = [
    {
        num: "01",
        title: "INCIDENT RECORDED",
        description:
            "A security officer instantly logs the incident from their mobile device. Essential details, including time, severity, and GPS coordinates, are captured directly on the GuardLink network in seconds.",
        colorGlow: "rgba(220,38,38,0.5)",
    },
    {
        num: "02",
        title: "OFFICERS ALERTED",
        description:
            "A perimeter alert is broadcast. Nearby officers receive an instant push notification highlighting suspect details, incident type, and an optimal path to the scene.",
        colorGlow: "rgba(217,119,6,0.5)",
    },
    {
        num: "03",
        title: "LAW ENFORCEMENT LIVE VIEW",
        description:
            "Simultaneously, law enforcement gains access to the live incident feed via the GuardLink web dashboard. Command centers are fully briefed before their units even arrive on scene.",
        colorGlow: "rgba(29,78,216,0.5)",
    },
    {
        num: "04",
        title: "SUSPECT APPREHENDED",
        description:
            "A swift arrest is made. Real-time intelligence shared across the GuardLink network ensures safety, reduces response times, and builds an indisputable chain of evidence.",
        colorGlow: "rgba(34,197,94,0.5)",
    },
];

export default function IncidentTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const sections = gsap.utils.toArray<HTMLElement>(".timeline-step");
        
        // Setup master scrub timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
            },
        });

        // 1. TEXT FADES
        sections.forEach((section) => {
            gsap.fromTo(section, 
                { opacity: 0.1 }, 
                {
                    opacity: 1,
                    scrollTrigger: {
                        trigger: section,
                        start: "top center",
                        end: "bottom center",
                        scrub: true,
                        toggleActions: "play reverse play reverse",
                    }
                }
            );
        });

        // 2. MOCKUP SCRUB SEQUENCE
        tl.fromTo(
            "#mockup-alert",
            { y: 300, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
        )
        // Background phone shrinks slightly when alert comes in
        .to("#mockup-base", { scale: 0.95, y: -20, duration: 1, opacity: 0.5 }, "<")
        
        // Both phones slide away, big Web UI scales in
        .to(["#mockup-base", "#mockup-alert"], { y: 600, opacity: 0, duration: 1.5, ease: "power3.in" })
        .fromTo(
            "#mockup-web",
            { scale: 0.8, opacity: 0, y: 100 },
            { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power3.out" },
            "<"
        )
        // STEP 3 to 4: Web UI fades and Police Image scales in
        .to("#mockup-web", { scale: 0.8, opacity: 0, y: -100, duration: 1, ease: "power2.in" })
        .fromTo(
            "#mockup-arrest",
            { opacity: 0, scale: 1.1, y: 50 },
            { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: "power3.out" },
            "<"
        )
        // Final "Resolved" glow
        .fromTo(
            "#success-glow",
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 1, ease: "power1.inOut" },
            "-=0.5"
        );
    }, { scope: containerRef });

    return (
        <section
            ref={containerRef}
            className="relative w-screen -ml-[calc((100vw-100%)/2)] bg-base-dark text-text-primary"
        >
            {/* Header */}
            <div className="pt-32 pb-48 text-center max-w-4xl mx-auto px-6 relative z-10 bg-base-dark border-t border-white/5">
                <span className="text-accent-blue font-mono text-sm tracking-widest uppercase mb-4 block">
                    Integrated Flow
                </span>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                    Incident to Arrest
                </h2>
                <p className="text-xl text-text-muted">
                    Watch how information moves from the ground to the command center seamlessly.
                </p>
            </div>

            {/* GSAP Wrapper */}
            <div className="relative flex max-w-7xl mx-auto items-start">
                
                {/* LEFT: Scrolling Text */}
                <div className="w-1/2 relative py-[20vh] px-12 z-20">
                    {STEPS.map((step, i) => (
                        <div 
                            key={`step-${i}`} 
                            className="timeline-step h-[200vh] flex flex-col justify-center pr-12"
                        >
                            <span 
                                className="font-mono text-xs tracking-[0.2em] border rounded-full px-4 py-1.5 w-max mb-6 block"
                                style={{ 
                                    borderColor: step.colorGlow, 
                                    color: step.colorGlow,
                                    backgroundColor: step.colorGlow.replace('0.5', '0.05')
                                }}
                            >
                                PHASE {step.num}
                            </span>
                            <h3 className="text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                                {step.title}
                            </h3>
                            <p className="text-lg lg:text-xl leading-relaxed text-white/50">
                                {step.description}
                            </p>
                        </div>
                    ))}
                    {/* Extra padding at bottom to allow last text to reach top before unpinning */}
                    <div className="h-[100vh]" />
                </div>

                {/* RIGHT: Sticky Mockups */}
                <div className="w-1/2 relative">
                    {/* The sticky container */}
                    <div className="sticky top-[15vh] h-[70vh] w-full flex items-center justify-center p-8">
                        
                        <div className="relative w-full h-full max-w-[500px] flex items-center justify-center">

                            {/* Glow */}
                            <div 
                                id="success-glow"
                                className="absolute z-0 w-[120%] h-[120%] bg-green-500/20 rounded-[40px] blur-[80px] pointer-events-none mix-blend-screen"
                            />

                            {/* Base Phone */}
                            <img 
                                id="mockup-base"
                                src="/images/guardlink-app.png" 
                                alt="GuardLink Mobile Base" 
                                className="absolute z-20 w-auto h-[90%] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                            />

                            {/* Alert Phone Overlay */}
                            <img 
                                id="mockup-alert" 
                                src="/images/guardlink-app-alert.png" 
                                alt="GuardLink Mobile Alert" 
                                className="absolute z-30 w-auto h-[90%] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)]"
                            />

                            {/* STEP 4: Police Arrested Visual */}
                            <img 
                                id="mockup-arrest"
                                src="/images/guradlink-police-arrested.jpeg" 
                                alt="Suspect Apprehended" 
                                className="absolute z-10 w-[150%] max-w-none left-1/2 -translate-x-1/2 h-auto object-cover rounded-2xl drop-shadow-2xl border border-white/10"
                                style={{ opacity: 0 }} // Hidden initially
                            />

                            {/* Web Dashboard */}
                            <img 
                                id="mockup-web"
                                src="/images/guardlink-web.png" 
                                alt="GuardLink Web UI" 
                                className="absolute z-10 w-[150%] max-w-none left-1/2 -translate-x-1/2 h-auto object-contain drop-shadow-2xl rounded-2xl border border-white/10"
                            />

                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
