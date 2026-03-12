"use client";

import React, { useState } from "react";
import FullScreenScrollFX, {
  type FXSection,
} from "@/components/ui/full-screen-scroll-fx";

/* ══════════════════════════════════════════════════════════
   SECTIONS DATA
   ══════════════════════════════════════════════════════════ */
const sections: FXSection[] = [
  {
    id: "incident-recorded",
    leftLabel: "Detection",
    title: "Incident Recorded",
    rightLabel: "Step 01",
    background:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1600",
  },
  {
    id: "officers-alerted",
    leftLabel: "Response",
    title: "Officers Alerted",
    rightLabel: "Step 02",
    background:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=1600",
  },
  {
    id: "law-enforcement",
    leftLabel: "Intelligence",
    title: "Law Enforcement Informed",
    rightLabel: "Step 03",
    background:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600",
  },
  {
    id: "suspect-arrested",
    leftLabel: "Resolution",
    title: "Suspect Arrested",
    rightLabel: "Step 04",
    background:
      "https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=1600",
  },
];

/* ══════════════════════════════════════════════════════════
   PER-STEP ACCENT COLOURS
   ══════════════════════════════════════════════════════════ */
const ACCENT_COLOURS = [
  "#DC2626", // red    — Incident Recorded
  "#D97706", // amber  — Officers Alerted
  "#1D4ED8", // blue   — Law Enforcement
  "#22C55E", // green  — Suspect Arrested
];

/* ══════════════════════════════════════════════════════════
   WRAPPER COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function IncidentScrollFX() {
  const [activeIndex, setActiveIndex] = useState(0);
  const accent = ACCENT_COLOURS[activeIndex] ?? ACCENT_COLOURS[0];

  return (
    <div
      className="transition-all duration-[600ms] ease-in-out"
      style={{ "--fx-accent": accent } as React.CSSProperties}
    >
      <FullScreenScrollFX
        sections={sections}
        header={
          <>
            <div>From Incident</div>
            <div>To Arrest</div>
          </>
        }
        footer={<div>GuardLink Network</div>}
        showProgress
        durations={{ change: 0.7, snap: 800 }}
        colors={{
          text: "rgba(226,232,240,0.92)",
          overlay: "rgba(8,12,10,0.55)",
          pageBg: "#080C0A",
          stageBg: "#080C0A",
        }}
        fontFamily='"Mona Sans", "Inter", system-ui, sans-serif'
        gap={1}
        gridPaddingX={3}
        onIndexChange={setActiveIndex}
      />
    </div>
  );
}
