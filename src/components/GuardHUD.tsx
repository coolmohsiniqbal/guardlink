"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { HUD_DATA } from "@/data/guardlinkData";

interface GuardHUDProps {
    scrollYProgress: MotionValue<number>;
}

export default function GuardHUD({ scrollYProgress }: GuardHUDProps) {

    // --- PHASE 1: Guard POV (0% - 25%) ---
    const p1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
    const p1Y = useTransform(scrollYProgress, [0.15, 0.25], [0, -40]);

    // --- PHASE 2: Tactical Readout (25% - 60%) ---
    const p2Opacity = useTransform(scrollYProgress, [0.22, 0.28, 0.55, 0.6], [0, 1, 1, 0]);
    const p2Scale = useTransform(scrollYProgress, [0.22, 0.28], [0.95, 1]);

    // --- PHASE 3: Aerial Rise (60% - 90%) ---
    const p3Opacity = useTransform(scrollYProgress, [0.58, 0.65, 0.85, 0.9], [0, 1, 1, 0]);

    // --- PHASE 4: Command View (90% - 100%) ---
    const p4Opacity = useTransform(scrollYProgress, [0.88, 0.95, 1], [0, 1, 1]);
    const p4Y = useTransform(scrollYProgress, [0.88, 0.95], [20, 0]);

    // Global HUD Frame Counter (0 to 240 string)
    const frameCounter = useTransform(scrollYProgress, (latest) => {
        const frame = Math.floor(latest * 239) + 1;
        return `FRAME ${frame.toString().padStart(3, '0')} / 240`;
    });

    return (
        <div className="absolute inset-0 pointer-events-none z-10 w-full h-full overflow-hidden">

            {/* Global HUD Scanlines (Always active, subtle) */}
            <div className="absolute inset-0 scanlines opacity-[0.02] mix-blend-overlay"></div>

            {/* ---------------------------------------------------------------- */}
            {/* PHASE 1: Guard POV */}
            <motion.div style={{ opacity: p1Opacity, y: p1Y }} className="absolute inset-0 p-8 flex flex-col justify-between">

                {/* Top Row */}
                <div className="flex justify-between items-start pt-16 md:pt-20">
                    <div className="font-bold text-2xl tracking-tighter text-white-soft opacity-0">
                        {/* Hidden logo here because Navbar will handle the top left logo */}
                    </div>
                    <div className="flex items-center gap-2 bg-base/40 backdrop-blur-md rounded-full px-4 py-1.5 border border-border">
                        <div className="w-2 h-2 rounded-full bg-green-bright animate-pulse-dot" />
                        <span className="font-mono text-xs text-green-bright font-medium tracking-wider">
                            {HUD_DATA.phases.phase1.status}
                        </span>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="flex flex-col gap-6 pb-12">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white-soft max-w-2xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>
                        {HUD_DATA.phases.phase1.title}
                    </h1>
                    <div className="font-mono text-[10px] md:text-xs text-green-bright tracking-widest uppercase opacity-70">
                        {HUD_DATA.phases.phase1.officerInfo}
                    </div>
                </div>

            </motion.div>

            {/* ---------------------------------------------------------------- */}
            {/* PHASE 2: Tactical Readout */}
            <motion.div style={{ opacity: p2Opacity, scale: p2Scale }} className="absolute inset-0 p-8">

                {/* Left Rail */}
                <div className="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left">
                    <span className="font-mono text-[10px] text-steel tracking-[0.3em] uppercase opacity-60">
                        {HUD_DATA.phases.phase2.platformVersion}
                    </span>
                </div>

                {/* Top Right Reticle / Data */}
                <div className="absolute top-24 right-8 flex flex-col items-end gap-2 text-right">
                    <div className="font-mono text-xs text-green-bright mb-1 font-medium bg-base/40 px-2 py-1 backdrop-blur-sm rounded-sm">
                        <motion.span>{frameCounter}</motion.span> &mdash; {HUD_DATA.phases.phase2.status}
                    </div>
                    <div className="font-mono text-[10px] text-green-bright tracking-widest bg-base/60 px-3 py-1.5 border border-border shadow-lg backdrop-blur-md">
                        {HUD_DATA.phases.phase2.readout}
                    </div>
                </div>

                {/* Bottom Center Caption */}
                <div className="absolute bottom-24 inset-x-0 flex justify-center text-center">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white-soft tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                        {HUD_DATA.phases.phase2.title}
                    </h2>
                </div>

                {/* Center Target UI Element (Subtle green) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
                    <div className="w-[400px] h-[400px] border border-green-bright rounded-full"></div>
                    <div className="absolute w-[1px] h-[420px] bg-green-bright"></div>
                    <div className="absolute h-[1px] w-[420px] bg-green-bright"></div>
                </div>

            </motion.div>


            {/* ---------------------------------------------------------------- */}
            {/* PHASE 3: Aerial Rise */}
            <motion.div style={{ opacity: p3Opacity }} className="absolute inset-0 flex flex-col items-center justify-center p-8">

                {/* Visual Map Grid (CSS overlay — green tint) */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]"></div>

                {/* Pulse map dot */}
                <div className="absolute top-1/3 left-[45%]">
                    <div className="relative flex h-6 w-6">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-bright opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-6 w-6 border-2 border-green-bright bg-green-bright/50"></span>
                    </div>
                </div>

                {/* Text UI */}
                <div className="mt-auto mb-20 text-center flex flex-col items-center">
                    <div className="font-mono text-[10px] text-green-bright tracking-[0.2em] mb-6 bg-base/40 px-3 py-1 rounded-sm backdrop-blur-sm border border-green-mid/20">
                        {HUD_DATA.phases.phase3.coverage}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white-soft max-w-3xl drop-shadow-2xl leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>
                        {HUD_DATA.phases.phase3.title}
                    </h2>
                </div>

            </motion.div>


            {/* ---------------------------------------------------------------- */}
            {/* PHASE 4: Command View (Arrival) */}
            <motion.div style={{ opacity: p4Opacity, y: p4Y }} className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-base via-base/50 to-transparent p-8">

                <div className="text-center mt-auto mb-32 flex flex-col items-center">
                    <h2 className="text-5xl md:text-7xl font-extrabold text-white-soft drop-shadow-2xl mb-12 max-w-4xl leading-[1.05]" style={{ letterSpacing: "-0.02em" }}>
                        {HUD_DATA.phases.phase4.title}
                    </h2>

                    {/* The pointer-events-auto allows this CTA to be completely clickable. */}
                    <div className="pointer-events-auto">
                        <button className="px-10 py-5 bg-green-bright font-bold hover:brightness-110 transition-all duration-300 rounded-md tracking-wide shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] cursor-pointer" style={{ color: "#080C0A" }}>
                            REQUEST A DEMO
                        </button>
                    </div>
                </div>

            </motion.div>

        </div>
    );
}
