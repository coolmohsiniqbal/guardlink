import React from "react";
import { FEATURES } from "@/data/guardlinkData";
import { Map, Zap, Calendar, MessageSquare, FileText, Download } from "lucide-react";

const getIcon = (title: string) => {
    switch (title) {
        case "Live Guard Tracking": return <Map className="w-6 h-6 text-green-bright" />;
        case "Instant Incident Reporting": return <Zap className="w-6 h-6 text-green-bright" />;
        case "AI-Powered Shift Planning": return <Calendar className="w-6 h-6 text-green-bright" />;
        case "Two-Way Communication": return <MessageSquare className="w-6 h-6 text-green-bright" />;
        case "Compliance Dashboard": return <FileText className="w-6 h-6 text-amber" />;
        case "Client Portal Access": return <Download className="w-6 h-6 text-green-bright" />;
        default: return <Map className="w-6 h-6 text-green-bright" />;
    }
}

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
                        <div
                            key={idx}
                            className="card-surface p-8 bracket-corners group hover:-translate-y-1 relative"
                        >
                            <div className="w-12 h-12 rounded-lg bg-green-dim/40 border border-green-mid/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-green-dim/60 transition-all duration-300">
                                {getIcon(feature.title)}
                            </div>
                            <h3 className="text-xl font-bold text-white-soft mb-3" style={{ letterSpacing: "-0.02em" }}>
                                {feature.title}
                            </h3>
                            <p className="text-steel text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
