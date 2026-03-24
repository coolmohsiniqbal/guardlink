"use client";

import React from "react";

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
            {/* ── iPhone screenshot ── */}
            <img
                src="/images/guardlink-app.webp"
                alt="GuardLink App"
                style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "28px",
                    zIndex: 10,
                    display: "block",
                    objectFit: "cover",
                }}
            />
        </div>
    );
}
