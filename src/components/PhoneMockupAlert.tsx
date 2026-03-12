"use client";

import React from "react";

/* ── iPhone mockup for the ALERT screen + left-side annotation ── */
export default function PhoneMockupAlert({ calloutStep = 0 }: { calloutStep?: number }) {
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
            {/* ── iPhone screenshot — alert state ── */}
            <img
                src="/images/guardlink-app-alert.png"
                alt="GuardLink Alert Screen"
                style={{
                    height: "70vh",
                    maxHeight: "560px",
                    width: "auto",
                    aspectRatio: "9 / 18.5",
                    borderRadius: "28px",
                    zIndex: 10,
                    display: "block",
                    objectFit: "cover",
                }}
            />

            {/* ═══════════════════════════════════════════════════════
                ANNOTATION CALLOUT — LEFT side
               ═══════════════════════════════════════════════════════ */}
            <div
                style={{
                    position: "absolute",
                    left: "1%",
                    top: "38%",
                    opacity: showCallout ? 1 : 0,
                    transform: showCallout ? "translateX(0)" : "translateX(-20px)",
                    transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                    pointerEvents: "none",
                    zIndex: 20,
                    display: "flex",
                    flexDirection: "row-reverse",
                    alignItems: "flex-end",
                    gap: "0",
                }}
            >
                {/* ── Annotation line ── */}
                <svg
                    width="60"
                    height="50"
                    viewBox="0 0 60 50"
                    fill="none"
                    style={{ flexShrink: 0, marginBottom: "18px" }}
                >
                    {/* Pulsing dot on the phone side */}
                    <circle cx="56" cy="30" r="3" fill="#D97706" opacity="0.8" />
                    <circle
                        cx="56"
                        cy="30"
                        r="6"
                        fill="none"
                        stroke="#D97706"
                        strokeWidth="1"
                        opacity="0.3"
                    >
                        <animate attributeName="r" values="3;8;3" dur="2.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    {/* Angled connector line */}
                    <path
                        d="M 53 30 L 30 15 L 2 15"
                        stroke="#D97706"
                        strokeWidth="1"
                        strokeOpacity="0.4"
                        fill="none"
                    />
                    {/* End dot */}
                    <circle cx="2" cy="15" r="2" fill="#D97706" opacity="0.5" />
                </svg>

                {/* ── Callout card ── */}
                <div
                    style={{
                        width: "190px",
                        padding: "14px 16px",
                        background: "rgba(8,12,10,0.75)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(217,119,6,0.15)",
                        borderRadius: "12px",
                    }}
                >
                    {/* Amber accent bar */}
                    <div
                        style={{
                            width: "24px",
                            height: "2px",
                            background: "#D97706",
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
                        Nearby Officers Notified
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
                        All officers within range receive a real-time push alert with suspect details and GPS location.
                    </div>
                </div>
            </div>
        </div>
    );
}
