"use client";

import React from "react";
import Image from "next/image";

/* ── iPhone mockup using actual screenshot image + left-side annotation ── */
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
            {/* ── iPhone frame with screenshot ── */}
            <div
                style={{
                    position: "relative",
                    width: "260px",
                    maxWidth: "65%",
                    aspectRatio: "9 / 19.5",
                    borderRadius: "36px",
                    border: "3px solid #1a1a1a",
                    overflow: "hidden",
                    boxShadow:
                        "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.03)",
                    zIndex: 10,
                    background: "#000",
                }}
            >
                {/* The actual app screenshot */}
                <Image
                    src="/images/guardlink-app.png"
                    alt="GuardLink App"
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                />

                {/* Screen reflection overlay */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 50%, rgba(255,255,255,0.01) 100%)",
                        pointerEvents: "none",
                        borderRadius: "34px",
                        zIndex: 20,
                    }}
                />
            </div>

            {/* ═══════════════════════════════════════════════════════
                ANNOTATION CALLOUT — LEFT side, anchored to ALERT button
               ═══════════════════════════════════════════════════════ */}
            <div
                style={{
                    position: "absolute",
                    /* Align with the ALERT button — ~82% from top of the phone */
                    left: "1%",
                    bottom: "14%",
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
                {/* ── Annotation line — angled from ALERT button to card ── */}
                <svg
                    width="60"
                    height="50"
                    viewBox="0 0 60 50"
                    fill="none"
                    style={{ flexShrink: 0, marginBottom: "18px" }}
                >
                    {/* Pulsing dot on the phone / ALERT button side */}
                    <circle cx="56" cy="30" r="3" fill="#EF4444" opacity="0.8" />
                    <circle
                        cx="56"
                        cy="30"
                        r="6"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="1"
                        opacity="0.3"
                    >
                        <animate attributeName="r" values="3;8;3" dur="2.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    {/* Angled connector line */}
                    <path
                        d="M 53 30 L 30 15 L 2 15"
                        stroke="#EF4444"
                        strokeWidth="1"
                        strokeOpacity="0.4"
                        fill="none"
                    />
                    {/* End dot connecting to card */}
                    <circle cx="2" cy="15" r="2" fill="#EF4444" opacity="0.5" />
                </svg>

                {/* ── Callout card ── */}
                <div
                    style={{
                        width: "190px",
                        padding: "14px 16px",
                        background: "rgba(8,12,10,0.75)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(239,68,68,0.15)",
                        borderRadius: "12px",
                    }}
                >
                    {/* Red accent bar */}
                    <div
                        style={{
                            width: "24px",
                            height: "2px",
                            background: "#EF4444",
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
                        Instant Alert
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
                        One tap triggers a priority alert to the control room with live GPS coordinates.
                    </div>
                </div>
            </div>
        </div>
    );
}
