"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Flame, ShieldAlert, Clock, Users, TrendingDown, MapPin, Activity } from "lucide-react";

/* ── Stat card data ── */
const STATS = [
    {
        label: "Active Incidents",
        value: "4",
        change: "+1 from last hour",
        changeType: "up" as const,
        icon: AlertTriangle,
        color: "#D97706",
        dim: "rgba(217,119,6,0.12)",
        bdr: "rgba(217,119,6,0.25)",
    },
    {
        label: "Avg Response Time",
        value: "87s",
        change: "-12s improvement",
        changeType: "down" as const,
        icon: Clock,
        color: "#22C55E",
        dim: "rgba(34,197,94,0.12)",
        bdr: "rgba(34,197,94,0.25)",
    },
    {
        label: "Officers On Duty",
        value: "12",
        change: "3 zones covered",
        changeType: "neutral" as const,
        icon: Users,
        color: "#3B82F6",
        dim: "rgba(59,130,246,0.12)",
        bdr: "rgba(59,130,246,0.25)",
    },
    {
        label: "Resolved Today",
        value: "23",
        change: "96% resolution rate",
        changeType: "down" as const,
        icon: TrendingDown,
        color: "#22C55E",
        dim: "rgba(34,197,94,0.12)",
        bdr: "rgba(34,197,94,0.25)",
    },
];

/* ── Recent incident feed ── */
const RECENT_INCIDENTS = [
    { id: "INC-8491", type: "Theft", location: "Selfridges — Zone 7B", time: "2 min ago", severity: "High", color: "#D97706", icon: AlertTriangle },
    { id: "INC-8492", type: "Fire Alarm", location: "Oxford Circus Station", time: "14 min ago", severity: "Critical", color: "#EF4444", icon: Flame },
    { id: "INC-8493", type: "Trespass", location: "Primark — Ground Floor", time: "22 min ago", severity: "Medium", color: "#3B82F6", icon: ShieldAlert },
    { id: "INC-8494", type: "Theft", location: "John Lewis — Floor 2", time: "34 min ago", severity: "High", color: "#D97706", icon: AlertTriangle },
    { id: "INC-8495", type: "Vandalism", location: "Bond Street — West Exit", time: "1 hr ago", severity: "Low", color: "#94A3B8", icon: ShieldAlert },
];

/* ── Zone coverage data ── */
const ZONES = [
    { name: "Oxford St East", officers: 4, incidents: 2, status: "active" },
    { name: "Oxford St West", officers: 3, incidents: 1, status: "active" },
    { name: "Regent Street", officers: 3, incidents: 0, status: "clear" },
    { name: "Bond Street", officers: 2, incidents: 1, status: "active" },
];

/* ── Severity color map ── */
const SEV_COLORS: Record<string, { bg: string; text: string }> = {
    Critical: { bg: "rgba(239,68,68,0.2)", text: "#EF4444" },
    High: { bg: "rgba(239,68,68,0.12)", text: "#EF4444" },
    Medium: { bg: "rgba(217,119,6,0.12)", text: "#D97706" },
    Low: { bg: "rgba(148,163,184,0.12)", text: "#94A3B8" },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    }),
};

export default function IncidentDashboard() {
    return (
        <section className="py-24 bg-base relative z-20 section-divider overflow-hidden">
            {/* Subtle radial glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-green-bright/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="label-tag inline-block mb-6">Live Operations</p>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white-soft mb-6" style={{ letterSpacing: "-0.02em" }}>
                        Incident command centre.
                    </h2>
                    <p className="text-steel text-lg max-w-2xl mx-auto">
                        Real-time metrics from the Oxford Street deployment zone. Every incident tracked, every officer monitored.
                    </p>
                </div>

                {/* ── Stat Cards Row ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                    {STATS.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeUp}
                            className="relative p-5 rounded-xl border border-border bg-gradient-to-b from-surface-raised/60 to-surface group hover:border-green-mid/40 hover:shadow-[0_0_20px_rgba(34,197,94,0.08)] transition-all duration-300"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                                    style={{ background: stat.dim, border: `1px solid ${stat.bdr}` }}
                                >
                                    <stat.icon size={18} style={{ color: stat.color }} />
                                </div>
                                <div className="flex items-center gap-1">
                                    <Activity size={10} className="text-green-bright opacity-60" />
                                    <span className="text-[10px] font-mono text-green-bright/60 uppercase tracking-wider">Live</span>
                                </div>
                            </div>
                            <div className="font-mono text-3xl font-bold text-white-soft mb-1" style={{ letterSpacing: "-0.02em" }}>
                                {stat.value}
                            </div>
                            <div className="text-xs text-steel font-medium mb-2">{stat.label}</div>
                            <div className="text-[11px] font-mono" style={{ color: stat.changeType === "up" ? "#D97706" : "#22C55E" }}>
                                {stat.change}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ── Two Column Layout: Feed + Zones ── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

                    {/* Left: Incident Feed (3 cols) */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={fadeUp}
                        custom={5}
                        className="lg:col-span-3 rounded-xl border border-border bg-gradient-to-b from-surface-raised/40 to-surface overflow-hidden"
                    >
                        {/* Feed Header */}
                        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <AlertTriangle size={14} className="text-amber" />
                                <span className="text-sm font-semibold text-white-soft">Recent Incidents</span>
                            </div>
                            <span className="text-[10px] font-mono text-steel uppercase tracking-wider">Last 2 hours</span>
                        </div>

                        {/* Feed Items */}
                        <div className="divide-y divide-border">
                            {RECENT_INCIDENTS.map((inc) => {
                                const sev = SEV_COLORS[inc.severity] || SEV_COLORS.Low;
                                return (
                                    <div key={inc.id} className="px-5 py-3.5 flex items-center gap-4 hover:bg-surface-raised/30 transition-colors duration-150 group/row cursor-pointer">
                                        {/* Icon */}
                                        <div
                                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                                            style={{ background: `${inc.color}15`, border: `1px solid ${inc.color}30` }}
                                        >
                                            <inc.icon size={14} style={{ color: inc.color }} />
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-semibold text-white-soft group-hover/row:text-green-bright transition-colors">{inc.type}</span>
                                                <span className="text-[10px] font-mono text-slate">{inc.id}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 mt-0.5">
                                                <MapPin size={10} className="text-slate" />
                                                <span className="text-xs text-steel truncate">{inc.location}</span>
                                            </div>
                                        </div>

                                        {/* Right side */}
                                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                                            <div
                                                className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider"
                                                style={{ background: sev.bg, color: sev.text }}
                                            >
                                                {inc.severity}
                                            </div>
                                            <span className="text-[10px] text-slate">{inc.time}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Feed Footer */}
                        <div className="px-5 py-3 border-t border-border bg-base/40 flex items-center justify-between">
                            <span className="text-[10px] text-slate uppercase tracking-wider font-mono">Showing 5 of 23 today</span>
                            <span className="text-[11px] font-semibold text-green-bright cursor-pointer hover:underline underline-offset-2">View all incidents →</span>
                        </div>
                    </motion.div>

                    {/* Right: Zone Status (2 cols) */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={fadeUp}
                        custom={6}
                        className="lg:col-span-2 rounded-xl border border-border bg-gradient-to-b from-surface-raised/40 to-surface overflow-hidden"
                    >
                        {/* Zone Header */}
                        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-green-bright" />
                                <span className="text-sm font-semibold text-white-soft">Zone Coverage</span>
                            </div>
                            <span className="text-[10px] font-mono text-steel uppercase tracking-wider">W1 District</span>
                        </div>

                        {/* Zone Items */}
                        <div className="divide-y divide-border">
                            {ZONES.map((zone) => (
                                <div key={zone.name} className="px-5 py-4 hover:bg-surface-raised/30 transition-colors duration-150">
                                    <div className="flex items-center justify-between mb-2.5">
                                        <span className="text-sm font-semibold text-white-soft">{zone.name}</span>
                                        <div className="flex items-center gap-1.5">
                                            <div
                                                className="w-1.5 h-1.5 rounded-full"
                                                style={{
                                                    background: zone.status === "clear" ? "#22C55E" : "#D97706",
                                                    boxShadow: zone.status === "clear" ? "0 0 6px rgba(34,197,94,0.5)" : "0 0 6px rgba(217,119,6,0.5)",
                                                }}
                                            />
                                            <span
                                                className="text-[10px] font-mono uppercase tracking-wider"
                                                style={{ color: zone.status === "clear" ? "#22C55E" : "#D97706" }}
                                            >
                                                {zone.status}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Mini stats row */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1.5">
                                            <Users size={11} className="text-steel" />
                                            <span className="text-xs text-steel">{zone.officers} officers</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <AlertTriangle size={11} style={{ color: zone.incidents > 0 ? "#D97706" : "#334155" }} />
                                            <span className="text-xs" style={{ color: zone.incidents > 0 ? "#D97706" : "#94A3B8" }}>
                                                {zone.incidents} incident{zone.incidents !== 1 ? "s" : ""}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Coverage bar */}
                                    <div className="mt-3 h-1 rounded-full bg-border overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-500"
                                            style={{
                                                width: `${(zone.officers / 4) * 100}%`,
                                                background: zone.status === "clear"
                                                    ? "linear-gradient(90deg, #22C55E, #16A34A)"
                                                    : "linear-gradient(90deg, #D97706, #F59E0B)",
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Zone Footer */}
                        <div className="px-5 py-3 border-t border-border bg-base/40">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] text-slate uppercase tracking-wider font-mono">Total: 12 officers</span>
                                <span className="text-[11px] font-semibold text-green-bright cursor-pointer hover:underline underline-offset-2">Manage zones →</span>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
