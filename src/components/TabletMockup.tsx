"use client";

import React from "react";

/* ── Tablet mockup with GuardLink dashboard + annotation callouts ── */
export default function TabletMockup({ calloutStep = 0 }: { calloutStep?: number }) {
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
                gap: "20px",
            }}
        >
            {/* ── Annotation callouts — LEFT of tablet ── */}
            <div
                style={{
                    width: "190px",
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    alignSelf: "center",
                }}
            >
                {/* Callout 1: Officers Online */}
                <div
                    style={{
                        opacity: showCallout ? 1 : 0,
                        transform: showCallout ? "translateX(0)" : "translateX(-20px)",
                        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: "0s",
                        pointerEvents: "none",
                        padding: "14px 16px",
                        background: "rgba(8,12,10,0.75)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(29,78,216,0.15)",
                        borderRadius: "12px",
                    }}
                >
                    <div
                        style={{
                            width: "24px",
                            height: "2px",
                            background: "#1D4ED8",
                            borderRadius: "1px",
                            marginBottom: "10px",
                            opacity: 0.6,
                        }}
                    />
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "6px",
                        }}
                    >
                        {/* Live dot */}
                        <div
                            style={{
                                width: "6px",
                                height: "6px",
                                borderRadius: "50%",
                                background: "#22C55E",
                                boxShadow: "0 0 6px rgba(34,197,94,0.6)",
                            }}
                        />
                        <div
                            style={{
                                fontSize: "12px",
                                fontWeight: 700,
                                color: "#ffffff",
                                letterSpacing: "-0.02em",
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                            }}
                        >
                            Officers Online
                        </div>
                    </div>
                    <div
                        style={{
                            fontSize: "11px",
                            fontWeight: 400,
                            color: "rgba(255,255,255,0.45)",
                            lineHeight: 1.5,
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                        }}
                    >
                        Live view of all active officers on patrol with real-time GPS tracking.
                    </div>
                </div>

                {/* Callout 2: Active Incidents */}
                <div
                    style={{
                        opacity: showCallout ? 1 : 0,
                        transform: showCallout ? "translateX(0)" : "translateX(-20px)",
                        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: "0.15s",
                        pointerEvents: "none",
                        padding: "14px 16px",
                        background: "rgba(8,12,10,0.75)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(29,78,216,0.15)",
                        borderRadius: "12px",
                    }}
                >
                    <div
                        style={{
                            width: "24px",
                            height: "2px",
                            background: "#1D4ED8",
                            borderRadius: "1px",
                            marginBottom: "10px",
                            opacity: 0.6,
                        }}
                    />
                    <div
                        style={{
                            fontSize: "12px",
                            fontWeight: 700,
                            color: "#ffffff",
                            letterSpacing: "-0.02em",
                            marginBottom: "6px",
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                        }}
                    >
                        Incident Overview
                    </div>
                    <div
                        style={{
                            fontSize: "11px",
                            fontWeight: 400,
                            color: "rgba(255,255,255,0.45)",
                            lineHeight: 1.5,
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                        }}
                    >
                        Total active incidents on screen — pinpointed on the live map with severity levels.
                    </div>
                </div>

                {/* Callout 3: Send BOLO */}
                <div
                    style={{
                        opacity: showCallout ? 1 : 0,
                        transform: showCallout ? "translateX(0)" : "translateX(-20px)",
                        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: "0.3s",
                        pointerEvents: "none",
                        padding: "14px 16px",
                        background: "rgba(8,12,10,0.75)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(29,78,216,0.15)",
                        borderRadius: "12px",
                    }}
                >
                    <div
                        style={{
                            width: "24px",
                            height: "2px",
                            background: "#1D4ED8",
                            borderRadius: "1px",
                            marginBottom: "10px",
                            opacity: 0.6,
                        }}
                    />
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "6px",
                        }}
                    >
                        {/* Broadcast icon */}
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
                        <div
                            style={{
                                fontSize: "12px",
                                fontWeight: 700,
                                color: "#ffffff",
                                letterSpacing: "-0.02em",
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                            }}
                        >
                            Send BOLO
                        </div>
                    </div>
                    <div
                        style={{
                            fontSize: "11px",
                            fontWeight: 400,
                            color: "rgba(255,255,255,0.45)",
                            lineHeight: 1.5,
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                        }}
                    >
                        Broadcast a Be On the Lookout alert to every officer on the street in seconds.
                    </div>
                </div>
            </div>

            {/* ── Tablet frame ── */}
            <div
                style={{
                    width: "90%",
                    maxWidth: "480px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    flexShrink: 1,
                }}
            >
                {/* Tablet body */}
                <div
                    style={{
                        width: "100%",
                        aspectRatio: "4 / 3",
                        borderRadius: "18px",
                        overflow: "hidden",
                        border: "3px solid #2a2a2a",
                        background: "#111",
                        position: "relative",
                    }}
                >
                    {/* Camera */}
                    <div
                        style={{
                            position: "absolute",
                            top: "10px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: "#1a1a1a",
                            border: "1px solid #333",
                            zIndex: 5,
                        }}
                    />

                    {/* Dashboard screenshot */}
                    <img
                        src="/images/guardlink-web.png"
                        alt="GuardLink Dashboard"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                        }}
                    />

                    {/* Subtle screen reflection */}
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 40%, rgba(255,255,255,0.01) 100%)",
                            pointerEvents: "none",
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
