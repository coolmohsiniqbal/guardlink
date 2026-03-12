"use client";

import React from "react";
import { CTA_DATA } from "@/data/guardlinkData";
import { useDemoModal } from "./BookDemoModal";

export default function CTASection() {
    const { open: openDemoModal } = useDemoModal();
    return (
        <section className="py-32 relative z-20 bg-base overflow-hidden section-divider">

            {/* Dramatic background glow — green */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-green-bright/15 blur-[120px] rounded-[100%] pointer-events-none" />

            {/* Subtle diagonal texture */}
            <div className="absolute inset-0 diagonal-texture pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <p className="label-tag inline-block mb-6">Get Started</p>
                <h2 className="text-4xl md:text-6xl font-extrabold text-white-soft mb-8 drop-shadow-xl" style={{ letterSpacing: "-0.02em" }}>
                    {CTA_DATA.headline}
                </h2>
                <p className="text-steel text-lg md:text-xl mb-12">
                    {CTA_DATA.subtext}
                </p>
                <button
                    onClick={openDemoModal}
                    className="px-10 py-5 bg-green-bright font-bold text-lg rounded-md transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.25)] hover:shadow-[0_0_50px_rgba(34,197,94,0.4)] hover:-translate-y-1 hover:brightness-110 cursor-pointer"
                    style={{ color: "#080C0A" }}
                >
                    {CTA_DATA.buttonText}
                </button>
            </div>
        </section>
    );
}
