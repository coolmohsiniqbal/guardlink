"use client";

import React from "react";

/* ── Main phone mockup — matches the GuardLink push-to-talk app screenshot ── */
export default function PhoneMockup({ calloutStep = 0 }: { calloutStep?: number }) {
    const showCallout = calloutStep >= 1;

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
                    position: "absolute", top: "10px", left: "50%", transform: "translateX(-50%)",
                    width: "90px", height: "24px", background: "#000", borderRadius: "20px", zIndex: 30,
                }} />

                {/* ── iOS status bar ── */}
                <div style={{
                    padding: "12px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "center",
                    position: "relative", zIndex: 25,
                }}>
                    <span style={{ fontSize: "10px", fontWeight: 700, color: "#fff" }}>9:41</span>
                    <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <svg width="12" height="10" viewBox="0 0 20 14" fill="none"><rect x="0" y="8" width="3" height="6" rx="0.5" fill="#fff" /><rect x="4.5" y="5" width="3" height="9" rx="0.5" fill="#fff" /><rect x="9" y="2" width="3" height="12" rx="0.5" fill="#fff" /><rect x="13.5" y="0" width="3" height="14" rx="0.5" fill="#fff" /></svg>
                        <svg width="12" height="10" viewBox="0 0 16 12" fill="#fff"><path d="M8 2.4C5.6 2.4 3.4 3.3 1.8 4.8L0 3C2 1.1 4.9 0 8 0s6 1.1 8 3l-1.8 1.8C12.6 3.3 10.4 2.4 8 2.4zM8 7.2c-1.4 0-2.7.5-3.6 1.4L2.6 6.8C4 5.5 5.9 4.8 8 4.8s4 .7 5.4 2l-1.8 1.8c-.9-.9-2.2-1.4-3.6-1.4zM8 12l-2.4-2.4c.6-.6 1.5-1 2.4-1s1.8.4 2.4 1L8 12z" /></svg>
                        <svg width="18" height="10" viewBox="0 0 28 14" fill="none"><rect x="0.5" y="0.5" width="23" height="13" rx="3" stroke="#fff" strokeOpacity="0.35" /><rect x="2" y="2" width="20" height="10" rx="1.5" fill="#fff" /><rect x="25" y="4" width="2.5" height="6" rx="1" fill="#fff" fillOpacity="0.4" /></svg>
                    </div>
                </div>

                {/* ── App content ── */}
                <div style={{ padding: "6px 12px 12px", height: "calc(100% - 36px)", display: "flex", flexDirection: "column" }}>
                    {/* App header — GUARDLINK + 349 ONLINE */}
                    <div style={{
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        padding: "6px 0 8px", borderBottom: "1px solid rgba(255,255,255,0.06)",
                        marginBottom: "8px",
                    }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, color: "#ffffff", letterSpacing: "0.14em", fontFamily: "'DM Sans', system-ui" }}>
                            GUARDLINK
                        </span>
                        <span style={{ fontSize: "8px", fontWeight: 600, color: "#22C55E", display: "flex", alignItems: "center", gap: "4px" }}>
                            <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#22C55E" }} />
                            349 ONLINE
                        </span>
                    </div>

                    {/* Status toggles — ON / BUSY / OFF */}
                    <div style={{ display: "flex", gap: "4px", marginBottom: "6px" }}>
                        {[
                            { label: "ON", color: "#22C55E", bg: "rgba(34,197,94,0.15)", active: true },
                            { label: "BUSY", color: "#D97706", bg: "rgba(217,119,6,0.08)", active: false },
                            { label: "OFF", color: "#EF4444", bg: "rgba(239,68,68,0.08)", active: false },
                        ].map((s) => (
                            <div
                                key={s.label}
                                style={{
                                    flex: 1, padding: "8px 0", borderRadius: "6px",
                                    background: s.active ? s.bg : "rgba(255,255,255,0.025)",
                                    border: s.active ? `1px solid ${s.color}40` : "1px solid rgba(255,255,255,0.05)",
                                    textAlign: "center", fontSize: "9px", fontWeight: 700,
                                    color: s.active ? s.color : "rgba(255,255,255,0.25)",
                                    letterSpacing: "0.08em", fontFamily: "'DM Sans', monospace",
                                    display: "flex", alignItems: "center", justifyContent: "center", gap: "4px",
                                }}
                            >
                                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: s.active ? s.color : `${s.color}60` }} />
                                {s.label}
                            </div>
                        ))}
                    </div>

                    {/* Status panel — bright green background */}
                    <div style={{
                        background: "linear-gradient(135deg, rgba(34,197,94,0.18), rgba(34,197,94,0.08))",
                        border: "1px solid rgba(34,197,94,0.25)",
                        borderRadius: "8px", padding: "8px 10px 10px", marginBottom: "auto",
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3px" }}>
                            <span style={{ fontSize: "7px", color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: "0.1em" }}>STATUS</span>
                            <div style={{ display: "flex", gap: "6px" }}>
                                {["TX", "RX", "NET"].map((indicator, idx) => (
                                    <span key={indicator} style={{
                                        fontSize: "6.5px", color: idx === 2 ? "#22C55E" : "rgba(255,255,255,0.25)",
                                        fontWeight: 700, display: "flex", alignItems: "center", gap: "2px",
                                    }}>
                                        <span style={{ width: "3.5px", height: "3.5px", borderRadius: "50%", background: idx === 2 ? "#22C55E" : "rgba(255,255,255,0.15)" }} />
                                        {indicator}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div style={{
                            fontSize: "11px", fontWeight: 700, color: "#ffffff", letterSpacing: "0.02em",
                            fontFamily: "'DM Sans', system-ui", marginBottom: "6px",
                        }}>
                            READY — CHANNEL OPEN
                        </div>
                        <div style={{ height: "1px", background: "rgba(34,197,94,0.2)", marginBottom: "6px" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{
                                fontSize: "7.5px", fontWeight: 700, color: "rgba(34,197,94,0.9)", letterSpacing: "0.06em",
                                border: "1px solid rgba(34,197,94,0.3)", borderRadius: "4px", padding: "2px 6px",
                            }}>
                                OXFORD STREET
                            </span>
                            <span style={{ fontSize: "7px", fontWeight: 600, color: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", gap: "3px" }}>
                                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                                3 OFFICERS NEARBY
                            </span>
                        </div>
                    </div>

                    {/* Push to Talk button */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, justifyContent: "center" }}>
                        <div style={{
                            width: "120px", height: "120px", borderRadius: "50%",
                            background: "linear-gradient(145deg, #1e2e24, #0d1510)",
                            border: "2.5px solid rgba(255,255,255,0.06)",
                            boxShadow: "0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05), inset 0 -3px 6px rgba(0,0,0,0.3)",
                            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px",
                        }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                <line x1="12" x2="12" y1="19" y2="22" />
                            </svg>
                            <span style={{ fontSize: "7px", fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.14em" }}>PUSH TO TALK</span>
                        </div>
                        <span style={{ marginTop: "10px", fontSize: "7px", fontWeight: 500, color: "rgba(255,255,255,0.18)", letterSpacing: "0.12em" }}>HOLD TO TALK</span>
                    </div>

                    {/* Alert button — this is the annotation anchor */}
                    <div
                        className="alert-btn-anchor"
                        style={{
                            background: "linear-gradient(135deg, #EF4444, #DC2626)",
                            borderRadius: "12px", padding: "12px", textAlign: "center",
                            marginBottom: "10px",
                            boxShadow: "0 0 40px rgba(239,68,68,0.3), 0 6px 20px rgba(0,0,0,0.35)",
                            display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                        }}
                    >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                            <line x1="12" x2="12" y1="9" y2="13" />
                            <line x1="12" x2="12.01" y1="17" y2="17" />
                        </svg>
                        <span style={{ fontSize: "12px", fontWeight: 800, color: "#fff", letterSpacing: "0.14em" }}>ALERT</span>
                    </div>

                    {/* Bottom nav — RADIO / MAP / LOGS / PROFILE */}
                    <div style={{ display: "flex", gap: "3px" }}>
                        {[
                            { label: "RADIO", active: true, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></svg> },
                            { label: "MAP", active: false, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg> },
                            { label: "LOGS", active: false, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg> },
                            { label: "PROFILE", active: false, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg> },
                        ].map((n) => (
                            <div
                                key={n.label}
                                style={{
                                    flex: 1, padding: "6px 0 4px", borderRadius: "6px",
                                    background: n.active ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.025)",
                                    border: n.active ? "1px solid rgba(34,197,94,0.2)" : "1px solid rgba(255,255,255,0.04)",
                                    textAlign: "center", display: "flex", flexDirection: "column",
                                    alignItems: "center", gap: "2px",
                                    color: n.active ? "#22C55E" : "rgba(255,255,255,0.25)",
                                }}
                            >
                                {n.icon}
                                <span style={{ fontSize: "5.5px", fontWeight: 700, letterSpacing: "0.08em" }}>{n.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Screen reflection */}
                <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 50%, rgba(255,255,255,0.01) 100%)",
                    pointerEvents: "none", borderRadius: "34px", zIndex: 20,
                }} />
            </div>

            {/* ═══════════════════════════════════════════════════════
                SINGLE ANNOTATION CALLOUT — from ALERT button
               ═══════════════════════════════════════════════════════ */}
            <div
                style={{
                    position: "absolute",
                    /* Position to the right of the phone, aligned with the ALERT button area */
                    right: "2%",
                    bottom: "18%",
                    opacity: showCallout ? 1 : 0,
                    transform: showCallout ? "translateX(0)" : "translateX(20px)",
                    transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                    pointerEvents: "none",
                    zIndex: 20,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0",
                }}
            >
                {/* ── Annotation line (angled, from ALERT button to card) ── */}
                <svg
                    width="60"
                    height="60"
                    viewBox="0 0 60 60"
                    fill="none"
                    style={{ flexShrink: 0, marginTop: "14px" }}
                >
                    {/* Dot on the phone side */}
                    <circle cx="4" cy="40" r="3" fill="#EF4444" opacity="0.8" />
                    <circle cx="4" cy="40" r="6" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.3">
                        <animate attributeName="r" values="3;8;3" dur="2.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    {/* Angled line */}
                    <path d="M 7 40 L 30 20 L 58 20" stroke="#EF4444" strokeWidth="1" strokeOpacity="0.4" fill="none" />
                    {/* Endpoint dot */}
                    <circle cx="58" cy="20" r="2" fill="#EF4444" opacity="0.5" />
                </svg>

                {/* ── Callout card ── */}
                <div
                    style={{
                        width: "180px",
                        padding: "14px 16px",
                        background: "rgba(8,12,10,0.7)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(239,68,68,0.15)",
                        borderRadius: "12px",
                        marginTop: "2px",
                    }}
                >
                    {/* Red accent bar */}
                    <div style={{
                        width: "24px", height: "2px", background: "#EF4444",
                        borderRadius: "1px", marginBottom: "10px", opacity: 0.6,
                    }} />
                    <div style={{
                        fontSize: "12px", fontWeight: 700, color: "#ffffff",
                        letterSpacing: "-0.02em", marginBottom: "6px",
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                    }}>
                        Instant Alert
                    </div>
                    <div style={{
                        fontSize: "11px", fontWeight: 400, color: "rgba(255,255,255,0.45)",
                        lineHeight: 1.5, fontFamily: "'DM Sans', system-ui, sans-serif",
                    }}>
                        One tap sends an emergency alert to control room and all nearby units with location and officer ID.
                    </div>
                    {/* Status pill */}
                    <div style={{
                        marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "5px",
                        padding: "3px 8px", borderRadius: "20px",
                        background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.15)",
                    }}>
                        <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#EF4444", animation: "pulse-dot 1.5s ease-in-out infinite" }} />
                        <span style={{ fontSize: "8px", fontWeight: 700, color: "#EF4444", letterSpacing: "0.08em" }}>LIVE DISPATCH</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
