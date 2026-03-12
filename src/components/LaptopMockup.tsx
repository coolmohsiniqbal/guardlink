"use client";

import React from "react";

/* ── Laptop mockup wrapping the GuardLink web dashboard screenshot ── */
export default function LaptopMockup() {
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
            {/* ── Laptop frame ── */}
            <div
                style={{
                    width: "90%",
                    maxWidth: "580px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
                {/* Screen */}
                <div
                    style={{
                        width: "100%",
                        aspectRatio: "16 / 10",
                        borderRadius: "12px 12px 0 0",
                        overflow: "hidden",
                        border: "3px solid #2a2a2a",
                        borderBottom: "none",
                        background: "#111",
                        position: "relative",
                    }}
                >
                    {/* Camera notch */}
                    <div
                        style={{
                            position: "absolute",
                            top: "0",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#1a1a1a",
                            border: "1px solid #333",
                            zIndex: 5,
                            marginTop: "6px",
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

                {/* Bottom bezel / chin */}
                <div
                    style={{
                        width: "100%",
                        height: "14px",
                        background: "linear-gradient(180deg, #2a2a2a, #1e1e1e)",
                        borderRadius: "0 0 4px 4px",
                        border: "3px solid #2a2a2a",
                        borderTop: "1px solid #333",
                    }}
                />

                {/* Base / hinge */}
                <div
                    style={{
                        width: "110%",
                        maxWidth: "640px",
                        height: "10px",
                        background: "linear-gradient(180deg, #333, #222)",
                        borderRadius: "0 0 12px 12px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                    }}
                />
            </div>
        </div>
    );
}
