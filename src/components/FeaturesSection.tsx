"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FEATURES } from "@/data/guardlinkData";
import { Map, Zap, Calendar, MessageSquare, FileText, Download } from "lucide-react";

const getIcon = (title: string) => {
    switch (title) {
        case "Live Guard Tracking": return <Map className="w-6 h-6" />;
        case "Instant Incident Reporting": return <Zap className="w-6 h-6" />;
        case "AI-Powered Shift Planning": return <Calendar className="w-6 h-6" />;
        case "Two-Way Communication": return <MessageSquare className="w-6 h-6" />;
        case "Compliance Dashboard": return <FileText className="w-6 h-6" />;
        case "Client Portal Access": return <Download className="w-6 h-6" />;
        default: return <Map className="w-6 h-6" />;
    }
};

/* ══════════════════════════════════════════════════════════
   FEATURE CARD — Framer Motion hover animations
   ══════════════════════════════════════════════════════════ */
function FeatureCard({
    feature,
}: {
    feature: { title: string; description: string };
}) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            className="relative p-8 rounded-xl overflow-hidden cursor-default"
            style={{
                background: "#0F1510",
                border: "1px solid #1E2E22",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            animate={{
                y: hovered ? -4 : 0,
                borderColor: hovered ? "#22C55E" : "#1E2E22",
                background: hovered ? "#162018" : "#0F1510",
                boxShadow: hovered
                    ? "0 0 24px rgba(34,197,94,0.12)"
                    : "0 0 0px rgba(34,197,94,0)",
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
        >
            {/* ── Top sweep line ── */}
            <motion.div
                className="absolute top-0 left-0 w-full h-[2px]"
                style={{
                    background: "#22C55E",
                    transformOrigin: "left",
                }}
                animate={{
                    scaleX: hovered ? 1 : 0,
                }}
                transition={{
                    duration: hovered ? 0.4 : 0.25,
                    ease: hovered ? "easeOut" : "easeIn",
                }}
            />

            {/* ── Icon ── */}
            <motion.div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                style={{
                    border: "1px solid rgba(22,163,74,0.2)",
                    color: "#22C55E",
                }}
                animate={{
                    scale: hovered ? 1.1 : 1,
                    background: hovered
                        ? "rgba(34,197,94,0.15)"
                        : "rgba(20,83,45,0.4)",
                    boxShadow: hovered
                        ? "0 0 16px rgba(34,197,94,0.15)"
                        : "0 0 0px rgba(34,197,94,0)",
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
            >
                {getIcon(feature.title)}
            </motion.div>

            {/* ── Title ── */}
            <motion.h3
                className="text-xl font-bold mb-3"
                style={{ letterSpacing: "-0.02em" }}
                animate={{
                    color: hovered ? "#FFFFFF" : "#E2E8F0",
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
            >
                {feature.title}
            </motion.h3>

            {/* ── Description ── */}
            <p className="text-steel text-sm leading-relaxed">
                {feature.description}
            </p>
        </motion.div>
    );
}

/* ══════════════════════════════════════════════════════════
   FEATURES SECTION
   ══════════════════════════════════════════════════════════ */
export default function FeaturesSection() {
    return (
        <section className="py-32 bg-base relative z-20 section-divider">
            {/* Subtle diagonal texture */}
            <div className="absolute inset-0 diagonal-texture pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative">

                <div className="text-center mb-20">
                    <p className="label-tag inline-block mb-6">Capabilities</p>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white-soft mb-6" style={{ letterSpacing: "-0.02em" }}>
                        Complete operational supremacy.
                    </h2>
                    <p className="text-steel text-lg max-w-2xl mx-auto">
                        Everything you need to command your workforce, protect your assets, and prove compliance instantly.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FEATURES.map((feature, idx) => (
                        <FeatureCard key={idx} feature={feature} />
                    ))}
                </div>

            </div>
        </section>
    );
}
