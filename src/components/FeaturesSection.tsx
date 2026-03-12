"use client";

import React, { useState } from "react";
import {
    MapPin,
    Zap,
    Brain,
    Radio,
    ClipboardCheck,
    Users,
} from "lucide-react";
import { EvervaultCard, Icon } from "@/components/ui/evervault-card";

/* ══════════════════════════════════════════════════════════
   FEATURE CARDS DATA
   ══════════════════════════════════════════════════════════ */
const FEATURES = [
    {
        icon: MapPin,
        heading: "Live Guard Tracking",
        description:
            "Real-time GPS map of every active officer across all zones.",
    },
    {
        icon: Zap,
        heading: "Instant Incident Reporting",
        description:
            "One-tap logging with photo, voice note and location capture.",
    },
    {
        icon: Brain,
        heading: "AI Shift Planning",
        description:
            "Smart rota scheduling built around your coverage needs.",
    },
    {
        icon: Radio,
        heading: "Two-Way Communication",
        description:
            "Push-to-talk voice notes and instant alerts across the network.",
    },
    {
        icon: ClipboardCheck,
        heading: "Compliance Dashboard",
        description:
            "SIA-ready audit trail with exportable reports on demand.",
    },
    {
        icon: Users,
        heading: "Client Portal Access",
        description:
            "Branded real-time reports accessible by your clients directly.",
    },
];

/* ══════════════════════════════════════════════════════════
   FEATURE CARD
   ══════════════════════════════════════════════════════════ */
function FeatureCard({
    feature,
}: {
    feature: (typeof FEATURES)[number];
}) {
    const [hovered, setHovered] = useState(false);
    const LucideIcon = feature.icon;

    return (
        <div
            className="relative flex flex-col items-start p-4 rounded-xl transition-all duration-300"
            style={{
                background: "#0F1510",
                borderWidth: 1,
                borderStyle: "solid",
                borderColor: hovered ? "#22C55E" : "#1E2E22",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Corner icons */}
            <Icon className="absolute h-6 w-6 -top-3 -left-3 text-[#1E2E22]" />
            <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-[#1E2E22]" />
            <Icon className="absolute h-6 w-6 -top-3 -right-3 text-[#1E2E22]" />
            <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-[#1E2E22]" />

            {/* Evervault card with icon */}
            <EvervaultCard
                text={<LucideIcon className="h-6 w-6 text-[#22C55E]" />}
            />

            {/* Heading */}
            <h3 className="text-[#E2E8F0] font-bold text-base mt-4">
                {feature.heading}
            </h3>

            {/* Description */}
            <p className="text-[#94A3B8] text-sm font-light mt-2 leading-relaxed">
                {feature.description}
            </p>
        </div>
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
                    <h2
                        className="text-4xl md:text-5xl font-extrabold text-white-soft mb-6"
                        style={{ letterSpacing: "-0.02em" }}
                    >
                        Complete operational supremacy.
                    </h2>
                    <p className="text-steel text-lg max-w-2xl mx-auto">
                        Everything you need to command your workforce, protect your
                        assets, and prove compliance instantly.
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
