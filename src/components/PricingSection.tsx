import React from "react";
import { PRICING_TIERS } from "@/data/guardlinkData";

export default function PricingSection() {
    return (
        <section className="py-32 bg-base relative z-20 section-divider">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-20">
                    <p className="label-tag inline-block mb-6">Pricing</p>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white-soft mb-6" style={{ letterSpacing: "-0.02em" }}>
                        Scale your security force.
                    </h2>
                    <p className="text-steel text-lg max-w-2xl mx-auto">
                        Simple, transparent plans designed for firms of all sizes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {PRICING_TIERS.map((tier, idx) => (
                        <div
                            key={idx}
                            className={`relative p-8 rounded-xl flex flex-col h-full transition-all duration-300 ${tier.recommended
                                    ? "border-2 border-green-bright shadow-[0_0_40px_rgba(34,197,94,0.15)] md:scale-105 z-10 bg-gradient-to-b from-surface-raised to-surface"
                                    : "border border-border bg-gradient-to-b from-surface-raised/50 to-surface hover:border-green-mid/50 hover:shadow-[0_0_24px_rgba(34,197,94,0.12)]"
                                }`}
                        >
                            {tier.recommended && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-bright rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg" style={{ color: "#080C0A" }}>
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-white-soft mb-2" style={{ letterSpacing: "-0.02em" }}>{tier.name}</h3>
                            <p className="text-steel text-sm mb-8 min-h-[40px] leading-relaxed">
                                {tier.description}
                            </p>

                            <div className="mt-auto pt-8 border-t border-border">
                                <button className={`w-full py-4 rounded-md font-bold text-sm tracking-wide transition-all duration-300 cursor-pointer ${tier.recommended
                                        ? "bg-green-bright hover:brightness-110 shadow-[0_0_16px_rgba(34,197,94,0.2)] hover:shadow-[0_0_24px_rgba(34,197,94,0.35)]"
                                        : "bg-transparent border border-green-mid text-green-bright hover:bg-green-glow"
                                    }`}
                                    style={tier.recommended ? { color: "#080C0A" } : {}}
                                >
                                    REQUEST DEMO
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
