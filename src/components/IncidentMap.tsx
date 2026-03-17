"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { motion, MotionValue, useTransform, useMotionValueEvent } from "framer-motion";

import "leaflet/dist/leaflet.css";

interface IncidentMapProps {
    scrollYProgress: MotionValue<number>;
}

function MapController() {
    const map = useMap();
    useEffect(() => {
        map.scrollWheelZoom.disable();
        map.dragging.disable();
        map.touchZoom.disable();
        map.doubleClickZoom.disable();
    }, [map]);
    return null;
}

/* ── Open/Close popups based on scroll ── */
function StaggeredPopups({
    markerRefs,
    popupCount,
}: {
    markerRefs: React.MutableRefObject<(L.Marker | null)[]>;
    popupCount: number;
}) {
    const map = useMap();
    const prevCount = useRef(0);

    useEffect(() => {
        // Gained a popup (scrolling down)
        if (popupCount > prevCount.current) {
            for (let i = prevCount.current; i < popupCount; i++) {
                const m = markerRefs.current[i];
                if (m) setTimeout(() => m.openPopup(), (i - prevCount.current) * 100);
            }
        } 
        // Lost a popup (scrolling up)
        else if (popupCount < prevCount.current) {
            for (let i = prevCount.current - 1; i >= popupCount; i--) {
                const m = markerRefs.current[i];
                if (m) m.closePopup();
            }
        }
        prevCount.current = popupCount;
    }, [popupCount, map, markerRefs]);

    return null;
}

/* ── Alert data — 3 incidents spread far apart across the map ── */
/* ── Alert data — 3 incidents spread widely across the map ── */
const ALERTS = [
    {
        id: 1,
        type: "Fire" as const,
        pos: [51.5390, -0.1426] as [number, number],
        location: "Camden Town",
        time: "2 min ago",
        severity: "Critical",
        officer: "SIERRA-91",
        desc: "Smoke detected in ventilation shaft B. Fire brigade en route. All platforms evacuated.",
        image: null,
        popupDirection: "above" as "above" | "below",
    },
    {
        id: 2,
        type: "Suspect Vehicle" as const,
        pos: [51.5154, -0.0910] as [number, number],
        location: "City of London - Bank",
        time: "6 min ago",
        severity: "High",
        officer: "FOXTROT-33",
        desc: "Unregistered vehicle circling restricted zone. ANPR flagged — no match on database.",
        image: null,
        popupDirection: "above" as const,
    },
    {
        id: 3,
        type: "Armed Person" as const,
        pos: [51.4934, -0.1742] as [number, number],
        location: "South Kensington",
        time: "11 min ago",
        severity: "Critical",
        officer: "BRAVO-12",
        desc: "Armed individual reported near museum entrance. Armed response unit deployed.",
        image: null,
        popupDirection: "above" as const,
    },
];

/* ── Color config per incident type ── */
const CFG = {
    "Fire": {
        c: "#EF4444", dim: "rgba(239,68,68,0.12)", bdr: "rgba(239,68,68,0.35)",
        ico: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    },
    "Armed Person": {
        c: "#DC2626", dim: "rgba(220,38,38,0.12)", bdr: "rgba(220,38,38,0.35)",
        ico: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    },
    "Suspect Vehicle": {
        c: "#D97706", dim: "rgba(217,119,6,0.12)", bdr: "rgba(217,119,6,0.35)",
        ico: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
    },
} as const;

const SEV: Record<string, { bg: string; txt: string }> = {
    Medium: { bg: "rgba(217,119,6,0.15)", txt: "#D97706" },
    High: { bg: "rgba(239,68,68,0.15)", txt: "#EF4444" },
    Critical: { bg: "rgba(239,68,68,0.25)", txt: "#EF4444" },
};

/* ── Icon-only marker with centered pulse — consistent 56×56 ── */
const MARKER_SIZE = 56;
const ICON_RADIUS = 20;

const createMarker = (type: keyof typeof CFG, direction: "above" | "below") => {
    const t = CFG[type];
    const center = MARKER_SIZE / 2;

    return L.divIcon({
        className: "incident-marker-airbnb",
        html: `
      <div style="position:relative;width:${MARKER_SIZE}px;height:${MARKER_SIZE}px;cursor:pointer">
        <div style="position:absolute;top:${center - 26}px;left:${center - 26}px;width:52px;height:52px;border-radius:50%;border:1.5px solid ${t.c};opacity:0.3;animation:incident-ping 2.5s cubic-bezier(0,0,.2,1) infinite"></div>
        <div style="position:absolute;top:${center - 26}px;left:${center - 26}px;width:52px;height:52px;border-radius:50%;border:1px solid ${t.c};opacity:0.15;animation:incident-ping 2.5s cubic-bezier(0,0,.2,1) infinite;animation-delay:0.8s"></div>
        <div style="position:absolute;top:${center - ICON_RADIUS}px;left:${center - ICON_RADIUS}px;width:${ICON_RADIUS * 2}px;height:${ICON_RADIUS * 2}px;border-radius:50%;background:${t.dim};border:1.5px solid ${t.bdr};backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;box-shadow:0 0 18px ${t.dim},0 4px 12px rgba(0,0,0,0.5);z-index:2">
          ${t.ico}
        </div>
      </div>`,
        iconSize: [MARKER_SIZE, MARKER_SIZE],
        iconAnchor: [center, center],
        popupAnchor: direction === "below" ? [0, center + 8] : [0, -(center + 4)],
    });
};

/*
 * SCROLL TIMELINE (Adjusted for 800vh container):
 * 0.55–0.65  → Map fades in slowly
 * 0.68       → 1st marker appears
 * 0.70       → 1st popup opens
 * 0.74       → 2nd marker appears
 * 0.76       → 2nd popup opens
 * 0.80       → 3rd marker appears
 * 0.82       → 3rd popup opens
 */
const MARKER_THRESHOLDS = [0.68, 0.74, 0.80];
const POPUP_THRESHOLDS = [0.70, 0.76, 0.82];

export default function IncidentMap({ scrollYProgress }: IncidentMapProps) {
    const [mapReady, setMapReady] = useState(false);
    const [visibleMarkers, setVisibleMarkers] = useState(0);
    const [popupCount, setPopupCount] = useState(0);
    const markerRefs = useRef<(L.Marker | null)[]>([]);
    const mapKeyRef = useRef(Date.now());

    /* Wait for client-side mount AND ensure DOM is ready */
    useEffect(() => {
        const timer = setTimeout(() => setMapReady(true), 50);
        return () => {
            clearTimeout(timer);
            setMapReady(false);
        };
    }, []);

    const mapCenter: [number, number] = [51.5120, -0.1300]; // Shifted to encompass the wider spread
    const mapOpacity = useTransform(scrollYProgress, [0.55, 0.65], [0, 1]);
    const mapY = useTransform(scrollYProgress, [0.55, 0.65], [80, 0]);

    /* Show markers and popups one by one on scroll */
    useMotionValueEvent(scrollYProgress, "change", useCallback((v: number) => {
        /* Count visible markers */
        let mCount = 0;
        for (let i = 0; i < MARKER_THRESHOLDS.length; i++) {
            if (v >= MARKER_THRESHOLDS[i]) mCount = i + 1;
        }
        setVisibleMarkers(mCount);

        /* Count open popups */
        let pCount = 0;
        for (let i = 0; i < POPUP_THRESHOLDS.length; i++) {
            if (v >= POPUP_THRESHOLDS[i]) pCount = i + 1;
        }
        setPopupCount(pCount); // Removed Math.max so it can scroll backwards
    }, []));

    if (!mapReady) return null;

    return (
        <motion.div style={{ opacity: mapOpacity, y: mapY }} className="absolute inset-0 z-0 bg-base">
            <MapContainer key={mapKeyRef.current} center={mapCenter} zoom={13} scrollWheelZoom={false} className="w-full h-full" zoomControl={false} attributionControl={false}>
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                <MapController />
                <StaggeredPopups markerRefs={markerRefs} popupCount={popupCount} />

                {ALERTS.map((a, idx) => {
                    const t = CFG[a.type];
                    const s = SEV[a.severity] || SEV.Medium;

                    /* Only render marker if scroll has reached its threshold */
                    if (idx >= visibleMarkers) return null;

                    return (
                        <Marker
                            key={a.id}
                            position={a.pos}
                            icon={createMarker(a.type, a.popupDirection)}
                            ref={(el) => { markerRefs.current[idx] = el as L.Marker | null; }}
                        >
                            <Popup
                                className={`incident-popup-airbnb ${a.popupDirection === "below" ? "popup-below" : ""}`}
                                closeButton={false}
                                closeOnClick={false}
                                autoClose={false}
                                maxWidth={300}
                                minWidth={260}
                            >
                                <div style={{
                                    background: "linear-gradient(135deg, #162018, #0F1510)",
                                    border: `1px solid ${t.bdr}`,
                                    borderRadius: "14px",
                                    overflow: "hidden",
                                    fontFamily: "'Mona Sans', Inter, system-ui, sans-serif",
                                    boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 20px ${t.dim}`,
                                    minWidth: "240px",
                                    position: "relative",
                                }}>
                                    {/* ── Close button removed ── */}

                                    {/* ── Image (only for incidents with image) ── */}
                                    {a.image && (
                                        <div style={{
                                            width: "100%",
                                            height: "120px",
                                            overflow: "hidden",
                                            position: "relative",
                                        }}>
                                            <img
                                                src={a.image}
                                                alt={`${a.type} incident`}
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                    display: "block",
                                                }}
                                            />
                                            <div style={{
                                                position: "absolute",
                                                bottom: 0, left: 0, right: 0,
                                                height: "50%",
                                                background: "linear-gradient(to top, #162018, transparent)",
                                            }} />
                                            <div style={{
                                                position: "absolute",
                                                top: "8px", left: "8px",
                                                padding: "2px 8px",
                                                borderRadius: "4px",
                                                background: "rgba(239,68,68,0.85)",
                                                backdropFilter: "blur(4px)",
                                                fontSize: "9px",
                                                fontWeight: 800,
                                                color: "#fff",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.1em",
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "4px",
                                            }}>
                                                <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#fff", animation: "pulse-dot 1.5s ease-in-out infinite" }} />
                                                LIVE
                                            </div>
                                        </div>
                                    )}

                                    {/* ── Header ── */}
                                    <div style={{
                                        padding: "14px 16px 12px",
                                        borderBottom: "1px solid #1E2E22",
                                        display: "flex", alignItems: "center", justifyContent: "space-between",
                                        paddingRight: "42px",
                                    }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                            <div style={{
                                                width: "32px", height: "32px", borderRadius: "50%",
                                                background: t.dim, border: `1.5px solid ${t.bdr}`,
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                            }}>
                                                <span dangerouslySetInnerHTML={{ __html: t.ico }} />
                                            </div>
                                            <div>
                                                <div style={{ fontSize: "13px", fontWeight: 700, color: "#E2E8F0", letterSpacing: "-0.01em" }}>{a.type}</div>
                                                <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "1px" }}>{a.location}</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* ── Body ── */}
                                    <div style={{ padding: "12px 16px 14px" }}>
                                        <p style={{ fontSize: "12px", color: "#94A3B8", lineHeight: "1.6", margin: "0 0 12px 0" }}>
                                            {a.desc}
                                        </p>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                                <span style={{ fontSize: "11px", color: "#94A3B8" }}>{a.time}</span>
                                            </div>
                                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={t.c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>
                                                <span style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", color: t.c, letterSpacing: "0.05em" }}>{a.officer}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* ── Footer ── */}
                                    <div style={{
                                        padding: "10px 16px", borderTop: "1px solid #1E2E22",
                                        background: "rgba(8,12,10,0.4)",
                                        display: "flex", alignItems: "center", justifyContent: "space-between",
                                    }}>
                                        <span style={{ fontSize: "10px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em", color: "#334155" }}>
                                            Alert #{8490 + a.id}
                                        </span>
                                        <div style={{ fontSize: "11px", fontWeight: 600, color: t.c, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                                            View details
                                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                                        </div>
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>

            {/* Vignette overlay */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-base to-transparent pointer-events-none z-10" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-base to-transparent pointer-events-none z-10" />
        </motion.div>
    );
}
