"use client";

import React from "react";

/* ── Callout annotation ── */
interface CalloutProps {
    label: string;
    description: string;
    visible: boolean;
    position: "top-left" | "top-right" | "mid-left" | "mid-right" | "bot-left" | "bot-right";
    color?: string;
    delay?: number;
}

function Callout({ label, description, visible, position, color = "#22C55E", delay = 0 }: CalloutProps) {
    const posStyles: Record<string, React.CSSProperties> = {
        "top-left": { top: "8%", left: "-45%", textAlign: "right" as const },
        "top-right": { top: "14%", right: "-45%", textAlign: "left" as const },
        "mid-left": { top: "42%", left: "-45%", textAlign: "right" as const },
        "mid-right": { top: "50%", right: "-45%", textAlign: "left" as const },
        "bot-left": { bottom: "20%", left: "-45%", textAlign: "right" as const },
        "bot-right": { bottom: "8%", right: "-45%", textAlign: "left" as const },
    };

    const isLeft = position.includes("left");

    return (
        <div
            style={{
                position: "absolute",
                ...posStyles[position],
                width: "42%",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : `translateY(${isLeft ? "-12px" : "12px"})`,
                transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
                pointerEvents: "none",
                zIndex: 20,
            }}
        >
            {/* Connector line */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    [isLeft ? "right" : "left"]: "-8px",
                    width: "24px",
                    height: "1px",
                    background: `linear-gradient(${isLeft ? "to left" : "to right"}, ${color}60, transparent)`,
                    transform: "translateY(-50%)",
                }}
            />
            <div
                style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "3px",
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                }}
            >
                {label}
            </div>
            <div
                style={{
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.45,
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                }}
            >
                {description}
            </div>
        </div>
    );
}

/* ── Main phone mockup matching the GuardLink push-to-talk interface ── */
export default function PhoneMockup({ calloutStep = 0 }: { calloutStep?: number }) {
    return (
        <div
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {/* ── Callouts positioned around the phone ── */}
            <Callout
                label="Live Status"
                description="Real-time officer availability — ON, BUSY, or OFF duty"
                visible={calloutStep >= 1}
                position="top-left"
                color="#22C55E"
                delay={0}
            />
            <Callout
                label="Channel Open"
                description="Instant radio comms with TX/RX network indicators"
                visible={calloutStep >= 1}
                position="top-right"
                color="#22C55E"
                delay={150}
            />
            <Callout
                label="Location Aware"
                description="Auto-detects patrol zone and shows nearby officer count"
                visible={calloutStep >= 2}
                position="mid-left"
                color="#D97706"
                delay={0}
            />
            <Callout
                label="Push to Talk"
                description="One-tap voice broadcast to all officers on channel"
                visible={calloutStep >= 2}
                position="mid-right"
                color="#ffffff"
                delay={150}
            />
            <Callout
                label="Instant Alert"
                description="Emergency alert sent to control room and all nearby units"
                visible={calloutStep >= 3}
                position="bot-left"
                color="#EF4444"
                delay={0}
            />
            <Callout
                label="Quick Access"
                description="Switch between Radio, Unit, Intel feed and Profile"
                visible={calloutStep >= 3}
                position="bot-right"
                color="#94A3B8"
                delay={150}
            />

            {/* ── Phone frame ── */}
            <div
                style={{
                    position: "relative",
                    width: "260px",
                    maxWidth: "65%",
                    aspectRatio: "9 / 19.5",
                    background: "linear-gradient(170deg, #0a0f0c 0%, #060a08 100%)",
                    borderRadius: "36px",
                    border: "3px solid #1a1a1a",
                    overflow: "hidden",
                    boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.03)",
                    zIndex: 10,
                }}
            >
                {/* Dynamic Island */}
                <div style={{
                    position: "absolute",
                    top: "10px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "90px",
                    height: "24px",
                    background: "#000",
                    borderRadius: "20px",
                    zIndex: 30,
                }} />

                {/* ── App content ── */}
                <div style={{ padding: "48px 12px 12px", height: "100%", display: "flex", flexDirection: "column" }}>
                    {/* Status toggles */}
                    <div style={{ display: "flex", gap: "4px", marginBottom: "8px" }}>
                        {[
                            { label: "ON", color: "#22C55E", bg: "rgba(34,197,94,0.15)", active: true },
                            { label: "BUSY", color: "#D97706", bg: "rgba(217,119,6,0.1)", active: false },
                            { label: "OFF", color: "#EF4444", bg: "rgba(239,68,68,0.1)", active: false },
                        ].map((s) => (
                            <div
                                key={s.label}
                                style={{
                                    flex: 1,
                                    padding: "7px 0",
                                    borderRadius: "6px",
                                    background: s.active ? s.bg : "rgba(255,255,255,0.03)",
                                    border: s.active ? `1px solid ${s.color}30` : "1px solid rgba(255,255,255,0.05)",
                                    textAlign: "center",
                                    fontSize: "9px",
                                    fontWeight: 700,
                                    color: s.active ? s.color : "rgba(255,255,255,0.3)",
                                    letterSpacing: "0.08em",
                                    fontFamily: "'DM Sans', monospace",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "4px",
                                }}
                            >
                                {s.active && <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: s.color }} />}
                                {s.label}
                            </div>
                        ))}
                    </div>

                    {/* Status bar */}
                    <div style={{
                        background: "rgba(34,197,94,0.08)",
                        border: "1px solid rgba(34,197,94,0.15)",
                        borderRadius: "8px",
                        padding: "8px 10px",
                        marginBottom: "4px",
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                            <span style={{ fontSize: "7px", color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.08em" }}>STATUS</span>
                            <div style={{ display: "flex", gap: "6px" }}>
                                {["TX", "RX", "NET"].map((i, idx) => (
                                    <span key={i} style={{ fontSize: "6px", color: idx === 2 ? "#22C55E" : "rgba(255,255,255,0.25)", fontWeight: 600, display: "flex", alignItems: "center", gap: "2px" }}>
                                        <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: idx === 2 ? "#22C55E" : "rgba(255,255,255,0.15)" }} />
                                        {i}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div style={{ fontSize: "10px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.01em", fontFamily: "'DM Sans', system-ui" }}>
                            READY — CHANNEL OPEN
                        </div>
                    </div>

                    {/* Location bar */}
                    <div style={{
                        background: "rgba(34,197,94,0.06)",
                        border: "1px solid rgba(34,197,94,0.1)",
                        borderRadius: "6px",
                        padding: "6px 10px",
                        marginBottom: "auto",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}>
                        <span style={{ fontSize: "8px", fontWeight: 700, color: "rgba(34,197,94,0.8)", letterSpacing: "0.04em", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "4px", padding: "2px 6px" }}>
                            OXFORD STREET
                        </span>
                        <span style={{ fontSize: "7px", fontWeight: 600, color: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", gap: "3px" }}>
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            3 OFFICERS NEARBY
                        </span>
                    </div>

                    {/* Push to Talk button */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, justifyContent: "center", marginTop: "-8px" }}>
                        <div style={{
                            width: "110px",
                            height: "110px",
                            borderRadius: "50%",
                            background: "linear-gradient(145deg, #1a2420, #0d1510)",
                            border: "2px solid rgba(255,255,255,0.06)",
                            boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04), inset 0 -2px 4px rgba(0,0,0,0.3)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "4px",
                        }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                <line x1="12" x2="12" y1="19" y2="22" />
                            </svg>
                            <span style={{ fontSize: "7px", fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em" }}>PUSH TO TALK</span>
                        </div>
                        <span style={{ marginTop: "8px", fontSize: "7px", fontWeight: 500, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>HOLD TO TALK</span>
                    </div>

                    {/* Alert button */}
                    <div style={{
                        background: "linear-gradient(135deg, #EF4444, #DC2626)",
                        borderRadius: "10px",
                        padding: "10px",
                        textAlign: "center",
                        marginBottom: "8px",
                        boxShadow: "0 0 30px rgba(239,68,68,0.25), 0 4px 12px rgba(0,0,0,0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                    }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                            <line x1="12" x2="12" y1="9" y2="13" />
                            <line x1="12" x2="12.01" y1="17" y2="17" />
                        </svg>
                        <span style={{ fontSize: "11px", fontWeight: 800, color: "#fff", letterSpacing: "0.12em" }}>ALERT</span>
                    </div>

                    {/* Bottom nav */}
                    <div style={{ display: "flex", gap: "3px" }}>
                        {[
                            { label: "RADIO", active: true, icon: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" },
                            { label: "UNIT", active: false, icon: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" },
                            { label: "INTEL", active: false, icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" },
                            { label: "PROFILE", active: false, icon: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" },
                        ].map((n) => (
                            <div
                                key={n.label}
                                style={{
                                    flex: 1,
                                    padding: "6px 0 4px",
                                    borderRadius: "6px",
                                    background: n.active ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.03)",
                                    border: n.active ? "1px solid rgba(34,197,94,0.2)" : "1px solid rgba(255,255,255,0.04)",
                                    textAlign: "center",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "2px",
                                }}
                            >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={n.active ? "#22C55E" : "rgba(255,255,255,0.25)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d={n.icon} />
                                </svg>
                                <span style={{ fontSize: "6px", fontWeight: 700, color: n.active ? "#22C55E" : "rgba(255,255,255,0.25)", letterSpacing: "0.08em" }}>{n.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Subtle screen reflection */}
                <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 50%, rgba(255,255,255,0.01) 100%)",
                    pointerEvents: "none",
                    borderRadius: "34px",
                    zIndex: 20,
                }} />
            </div>
        </div>
    );
}
