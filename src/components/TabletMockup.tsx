"use client";

import React from "react";

/* ── Shared callout card styles ── */
const CARD_BASE: React.CSSProperties = {
    pointerEvents: "none",
    padding: "14px 16px",
    background: "rgba(8,12,10,0.75)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(29,78,216,0.15)",
    borderRadius: "12px",
};

const ACCENT_BAR: React.CSSProperties = {
    width: "24px",
    height: "2px",
    background: "#1D4ED8",
    borderRadius: "1px",
    marginBottom: "10px",
    opacity: 0.6,
};

const LABEL: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: 700,
    color: "#ffffff",
    letterSpacing: "-0.02em",
    marginBottom: "6px",
    fontFamily: "'DM Sans', system-ui, sans-serif",
};

const DESC: React.CSSProperties = {
    fontSize: "11px",
    fontWeight: 400,
    color: "rgba(255,255,255,0.45)",
    lineHeight: 1.5,
    fontFamily: "'DM Sans', system-ui, sans-serif",
};

/* ── Full-bleed dashboard image with overlapping annotations ── */
export default function TabletMockup({ calloutStep = 0 }: { calloutStep?: number }) {
    const show = calloutStep >= 1;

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
            {/* ── Dashboard image — fills the entire container ── */}
            <img
                src="/images/guardlink-web.png"
                alt="GuardLink Dashboard"
                style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "14px",
                    display: "block",
                    border: "2px solid rgba(255,255,255,0.06)",
                }}
            />

            {/* Subtle vignette overlay for annotation readability */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "14px",
                    pointerEvents: "none",
                    background:
                        "linear-gradient(to right, rgba(8,12,10,0.5) 0%, transparent 25%, transparent 75%, rgba(8,12,10,0.5) 100%)",
                }}
            />

            {/* ── LEFT annotations (overlapping image) ── */}
            <div
                style={{
                    position: "absolute",
                    left: "20px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "175px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    zIndex: 10,
                }}
            >
                {/* Officers Online */}
                <div
                    style={{
                        ...CARD_BASE,
                        opacity: show ? 1 : 0,
                        transform: show ? "translateX(0)" : "translateX(-20px)",
                        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: "0s",
                    }}
                >
                    <div style={ACCENT_BAR} />
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                        <div
                            style={{
                                width: "6px",
                                height: "6px",
                                borderRadius: "50%",
                                background: "#22C55E",
                                boxShadow: "0 0 6px rgba(34,197,94,0.6)",
                            }}
                        />
                        <div style={{ ...LABEL, marginBottom: 0 }}>Officers Online</div>
                    </div>
                    <div style={DESC}>
                        Live view of all active officers on patrol with real-time GPS tracking.
                    </div>
                </div>

                {/* Incident Overview */}
                <div
                    style={{
                        ...CARD_BASE,
                        opacity: show ? 1 : 0,
                        transform: show ? "translateX(0)" : "translateX(-20px)",
                        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: "0.15s",
                    }}
                >
                    <div style={ACCENT_BAR} />
                    <div style={LABEL}>Incident Overview</div>
                    <div style={DESC}>
                        Total active incidents pinpointed on the live map with severity levels.
                    </div>
                </div>
            </div>

            {/* ── RIGHT annotations (overlapping image) ── */}
            <div
                style={{
                    position: "absolute",
                    right: "20px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "175px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    zIndex: 10,
                }}
            >
                {/* Send BOLO */}
                <div
                    style={{
                        ...CARD_BASE,
                        opacity: show ? 1 : 0,
                        transform: show ? "translateX(0)" : "translateX(20px)",
                        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: "0.3s",
                    }}
                >
                    <div style={ACCENT_BAR} />
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#D97706"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="2" />
                            <path d="M16.24 7.76a6 6 0 0 1 0 8.49" />
                            <path d="M7.76 16.24a6 6 0 0 1 0-8.49" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                            <path d="M4.93 19.07a10 10 0 0 1 0-14.14" />
                        </svg>
                        <div style={{ ...LABEL, marginBottom: 0 }}>Send BOLO</div>
                    </div>
                    <div style={DESC}>
                        Broadcast a Be On the Lookout alert to every officer on the street in seconds.
                    </div>
                </div>

                {/* Live Command View */}
                <div
                    style={{
                        ...CARD_BASE,
                        opacity: show ? 1 : 0,
                        transform: show ? "translateX(0)" : "translateX(20px)",
                        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: "0.45s",
                    }}
                >
                    <div style={ACCENT_BAR} />
                    <div style={LABEL}>Live Command View</div>
                    <div style={DESC}>
                        Coordinating officers see the full picture — incidents, units, and suspect intel on one screen.
                    </div>
                </div>
            </div>
        </div>
    );
}
