import React from "react";
import { WORK_STEPS } from "@/data/guardlinkData";
import { Smartphone, MapPin, ShieldCheck } from "lucide-react";

export default function HowItWorksSection() {
    return (
        <section className="py-32 bg-base relative z-20 overflow-hidden section-divider">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-24">
                    <p className="label-tag inline-block mb-6">Process</p>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white-soft mb-6" style={{ letterSpacing: "-0.02em" }}>
                        From deployment to resolution.
                    </h2>
                    <p className="text-steel text-lg max-w-2xl mx-auto">
                        A seamless operational loop designed for modern security teams.
                    </p>
                </div>

                <div className="relative">
                    {/* Horizontal Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-24 right-24 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 relative z-10">
                        {WORK_STEPS.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center group">

                                {/* Large Number */}
                                <div className="absolute -top-16 font-extrabold text-8xl text-border/30 select-none pointer-events-none group-hover:text-green-dim/40 transition-colors duration-500">
                                    {step.number}
                                </div>

                                {/* Icon Circle */}
                                <div className="w-24 h-24 rounded-full bg-surface border border-border flex items-center justify-center mb-8 shadow-xl relative group-hover:border-green-mid/50 group-hover:shadow-[0_0_24px_rgba(34,197,94,0.12)] transition-all duration-300">
                                    {/* Pulse effect for mapping step */}
                                    {step.iconType === "map" && (
                                        <div className="absolute inset-0 rounded-full bg-green-bright/5 animate-ping" />
                                    )}
                                    {step.iconType === "mobile" && <Smartphone className="w-8 h-8 text-steel group-hover:text-green-bright transition-colors" />}
                                    {step.iconType === "map" && <MapPin className="w-8 h-8 text-steel group-hover:text-green-bright transition-colors" />}
                                    {step.iconType === "shield" && <ShieldCheck className="w-8 h-8 text-steel group-hover:text-green-bright transition-colors" />}
                                </div>

                                <h3 className="text-xl font-bold text-white-soft leading-tight max-w-[250px]" style={{ letterSpacing: "-0.02em" }}>
                                    {step.title}
                                </h3>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
