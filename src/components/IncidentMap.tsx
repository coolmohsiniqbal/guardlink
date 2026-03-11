"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { motion, MotionValue, useTransform } from "framer-motion";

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

/* ── Alert data — incidents only, NATO callsigns ── */
const ALERTS = [
    {
        id: 1,
        type: "Trespass" as const,
        pos: [51.5140, -0.1450] as [number, number],
        location: "Selfridges Entrance",
        time: "2 min ago",
        severity: "Medium",
        officer: "TANGO-47",
        desc: "Unauthorised individual breached restricted perimeter near loading bay.",
    },
    {
        id: 2,
        type: "Theft" as const,
        pos: [51.5148, -0.1410] as [number, number],
        location: "John Lewis — Floor 2",
        time: "8 min ago",
        severity: "High",
        officer: "BRAVO-12",
        desc: "Grab-and-run reported by store staff. Suspect heading east.",
    },
    {
        id: 3,
        type: "Fire" as const,
        pos: [51.5152, -0.1380] as [number, number],
        location: "Oxford Circus Station",
        time: "14 min ago",
        severity: "Critical",
        officer: "SIERRA-91",
        desc: "Smoke detected in ventilation shaft B. Fire brigade en route.",
    },
    {
        id: 4,
        type: "Theft" as const,
        pos: [51.5135, -0.1470] as [number, number],
        location: "Primark — Ground Floor",
        time: "22 min ago",
        severity: "Medium",
        officer: "FOXTROT-33",
        desc: "Shoplifting incident reported. Suspect detained by security.",
    },
];

/* ── Color config per incident type ── */
const CFG = {
    "Theft": {
        c: "#D97706", dim: "rgba(217,119,6,0.12)", bdr: "rgba(217,119,6,0.35)",
        ico: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
    },
    "Fire": {
        c: "#EF4444", dim: "rgba(239,68,68,0.12)", bdr: "rgba(239,68,68,0.35)",
        ico: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    },
    "Trespass": {
        c: "#3B82F6", dim: "rgba(59,130,246,0.12)", bdr: "rgba(59,130,246,0.35)",
        ico: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>`,
    },
} as const;

const SEV: Record<string, { bg: string; txt: string }> = {
    Medium: { bg: "rgba(217,119,6,0.15)", txt: "#D97706" },
    High: { bg: "rgba(239,68,68,0.15)", txt: "#EF4444" },
    Critical: { bg: "rgba(239,68,68,0.25)", txt: "#EF4444" },
};

/* ── Clean icon-only marker with centered pulse ── */
const createMarker = (type: keyof typeof CFG) => {
    const t = CFG[type];
    const size = 52;
    const iconR = 18;
    const center = size / 2;

    return L.divIcon({
        className: "incident-marker-airbnb",
        html: `
      <div style="position:relative;width:${size}px;height:${size}px;cursor:pointer">
        <!-- Pulse ring 1 -->
        <div style="position:absolute;top:${center - 24}px;left:${center - 24}px;width:48px;height:48px;border-radius:50%;border:1.5px solid ${t.c};opacity:0.3;animation:incident-ping 2.5s cubic-bezier(0,0,.2,1) infinite"></div>
        <!-- Pulse ring 2 -->
        <div style="position:absolute;top:${center - 24}px;left:${center - 24}px;width:48px;height:48px;border-radius:50%;border:1px solid ${t.c};opacity:0.15;animation:incident-ping 2.5s cubic-bezier(0,0,.2,1) infinite;animation-delay:0.8s"></div>
        <!-- Icon disc -->
        <div style="position:absolute;top:${center - iconR}px;left:${center - iconR}px;width:${iconR * 2}px;height:${iconR * 2}px;border-radius:50%;background:${t.dim};border:1.5px solid ${t.bdr};backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;box-shadow:0 0 18px ${t.dim},0 4px 12px rgba(0,0,0,0.5);z-index:2">
          ${t.ico}
        </div>
      </div>`,
        iconSize: [size, size],
        iconAnchor: [center, center],
        popupAnchor: [0, -(center + 4)],
    });
};

export default function IncidentMap({ scrollYProgress }: IncidentMapProps) {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => { setIsClient(true); }, []);

    const mapCenter: [number, number] = [51.5146, -0.1420];
    const mapOpacity = useTransform(scrollYProgress, [0.40, 0.417, 0.55], [0, 0, 1]);
    const mapY = useTransform(scrollYProgress, [0.40, 0.417, 0.55], [80, 80, 0]);

    if (!isClient) return null;

    return (
        <motion.div style={{ opacity: mapOpacity, y: mapY }} className="absolute inset-0 z-0 bg-base">
            <MapContainer center={mapCenter} zoom={16} scrollWheelZoom={false} className="w-full h-full" zoomControl={false}>
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                <MapController />

                {ALERTS.map((a) => {
                    const t = CFG[a.type];
                    const s = SEV[a.severity] || SEV.Medium;

                    return (
                        <Marker key={a.id} position={a.pos} icon={createMarker(a.type)}>
                            <Popup className="incident-popup-airbnb" closeButton={false} maxWidth={280} minWidth={260}>
                                <div style={{
                                    background: "linear-gradient(135deg, #162018, #0F1510)",
                                    border: `1px solid ${t.bdr}`,
                                    borderRadius: "14px",
                                    overflow: "hidden",
                                    fontFamily: "Inter, system-ui, sans-serif",
                                    boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 20px ${t.dim}`,
                                    minWidth: "240px",
                                    position: "relative",
                                }}>
                                    {/* ── Close button ── */}
                                    <button
                                        onClick={(e) => {
                                            const popup = (e.currentTarget as HTMLElement).closest(".leaflet-popup");
                                            if (popup) {
                                                const closeBtn = popup.querySelector(".leaflet-popup-close-button") as HTMLElement;
                                                if (closeBtn) closeBtn.click();
                                                else (popup as HTMLElement).style.display = "none";
                                            }
                                        }}
                                        style={{
                                            position: "absolute", top: "10px", right: "10px", zIndex: 10,
                                            width: "24px", height: "24px", borderRadius: "50%",
                                            background: "rgba(8,12,10,0.6)", border: "1px solid #1E2E22",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            cursor: "pointer", backdropFilter: "blur(4px)",
                                            transition: "all 0.15s ease",
                                        }}
                                        onMouseOver={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(30,46,34,0.8)"; }}
                                        onMouseOut={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(8,12,10,0.6)"; }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                    </button>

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
                                        <div style={{
                                            padding: "3px 8px", borderRadius: "20px", fontSize: "10px",
                                            fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em",
                                            background: s.bg, color: s.txt,
                                        }}>
                                            {a.severity}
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
