"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, MotionValue, useTransform, useMotionValueEvent } from "framer-motion";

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
        pos: [51.5050, -0.1426] as [number, number], // Adjusted down slightly to accommodate Armed Person at top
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
        pos: [51.5450, -0.1742] as [number, number], // Moved to top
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
const MARKER_THRESHOLDS = [0.55];
const POPUP_THRESHOLDS = [0.57];

/* ── Animate Map View on Scroll ── */
function MapSequence({ visibleMarkers }: { visibleMarkers: number }) {
    const map = useMap();
    const prevVisible = useRef(0);

    useEffect(() => {
        if (visibleMarkers > prevVisible.current) {
            const targetAlert = ALERTS[visibleMarkers - 1];
            if (targetAlert) {
                const offsetLat = targetAlert.popupDirection === "above" ? 0.002 : -0.002;
                map.flyTo([targetAlert.pos[0] + offsetLat, targetAlert.pos[1]], 14, {
                    duration: 0.8,
                    easeLinearity: 0.25,
                });
            }
        } else if (visibleMarkers < prevVisible.current) {
            if (visibleMarkers === 0) {
                map.flyTo([51.5300, -0.1400], 13, { duration: 0.8 });
            } else {
                const targetAlert = ALERTS[visibleMarkers - 1];
                const offsetLat = targetAlert.popupDirection === "above" ? 0.002 : -0.002;
                map.flyTo([targetAlert.pos[0] + offsetLat, targetAlert.pos[1]], 14, { duration: 0.8, easeLinearity: 0.25 });
            }
        }
        prevVisible.current = visibleMarkers;
    }, [visibleMarkers, map]);

    useEffect(() => {
        if (visibleMarkers === 0) {
            // Ensure snap-back on load or hard reset
            map.flyTo([51.5300, -0.1400], 13, { duration: 0 });
        }
    }, [map, visibleMarkers]);

    return null;
}

/* ── Scroll Snapping Hook for Discrete Incident Steps ── */
function useMapScrollSnapper(scrollYProgress: MotionValue<number>) {
    useEffect(() => {
        let isSnapping = false;

        const handleWheel = (e: WheelEvent) => {
            const v = scrollYProgress.get();
            if (v < 0.47 || v > 0.85) return;
            
            if (Math.abs(e.deltaY) < 10) return;

            if (isSnapping) {
                e.preventDefault();
                return;
            }

            const thresholds = [0.47, 0.55, 0.95];
            const direction = e.deltaY > 0 ? 1 : -1;
            const TOLERANCE = 0.02;

            let targetV = -1;
            if (direction === 1) { // Scrolling down
                for (let i = 0; i < thresholds.length; i++) {
                    if (thresholds[i] > v + TOLERANCE) {
                        targetV = thresholds[i];
                        break;
                    }
                }
            } else { // Scrolling up
                for (let i = thresholds.length - 1; i >= 0; i--) {
                    if (thresholds[i] < v - TOLERANCE) {
                        targetV = thresholds[i];
                        break;
                    }
                }
            }

            if (targetV !== -1) {
                e.preventDefault();
                isSnapping = true;
                const targetY = targetV * (window.innerHeight * 7); // 800vh container -> 700vh scroll
                window.scrollTo({ top: targetY, behavior: 'smooth' });
                setTimeout(() => { isSnapping = false; }, 1200);
            }
        };

        let touchStartY = 0;
        const handleTouchStart = (e: TouchEvent) => {
            touchStartY = e.touches[0].clientY;
        };
        const handleTouchMove = (e: TouchEvent) => {
            const v = scrollYProgress.get();
            if (v < 0.47 || v > 0.85) return;
            
            if (isSnapping) {
                e.preventDefault();
                return;
            }
            
            const touchEndY = e.touches[0].clientY;
            const deltaY = touchStartY - touchEndY; // Positive means scrolled down
            
            if (Math.abs(deltaY) < 30) return; // Only snap on significant swipes

            const thresholds = [0.47, 0.55, 0.95];
            const direction = deltaY > 0 ? 1 : -1;
            const TOLERANCE = 0.02;

            let targetV = -1;
            if (direction === 1) {
                for (let i = 0; i < thresholds.length; i++) {
                    if (thresholds[i] > v + TOLERANCE) {
                        targetV = thresholds[i]; break;
                    }
                }
            } else {
                for (let i = thresholds.length - 1; i >= 0; i--) {
                    if (thresholds[i] < v - TOLERANCE) {
                        targetV = thresholds[i]; break;
                    }
                }
            }

            if (targetV !== -1) {
                e.preventDefault();
                isSnapping = true;
                const targetY = targetV * (window.innerHeight * 7);
                window.scrollTo({ top: targetY, behavior: 'smooth' });
                setTimeout(() => { isSnapping = false; }, 1200);
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: false });

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
        };
    }, [scrollYProgress]);
}

export default function IncidentMap({ scrollYProgress }: IncidentMapProps) {
    const [mapReady, setMapReady] = useState(false);
    const [visibleMarkers, setVisibleMarkers] = useState(0);
    const [selectedAlert, setSelectedAlert] = useState<typeof ALERTS[0] | null>(null);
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

    const mapCenter: [number, number] = [51.5300, -0.1400]; // Re-centered to include the new top position
    const mapOpacity = useTransform(scrollYProgress, [0.40, 0.47], [0, 1]);
    const mapY = useTransform(scrollYProgress, [0.40, 0.47], [60, 0]);

    // Apply scroll snapping to advance one incident at a time
    useMapScrollSnapper(scrollYProgress);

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
        <motion.div 
            style={{ opacity: mapOpacity, y: mapY }} 
            className="absolute inset-0 bg-base z-0"
        >
            <MapContainer key={mapKeyRef.current} center={mapCenter} zoom={13} scrollWheelZoom={false} className="w-full h-full" zoomControl={false} attributionControl={false}>
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                <MapController />
                <MapSequence visibleMarkers={visibleMarkers} />
                <StaggeredPopups markerRefs={markerRefs} popupCount={popupCount} />

                {ALERTS.map((a, idx) => {
                    const t = CFG[a.type];
                    const s = SEV[a.severity] || SEV.Medium;


                    return (
                        <Marker
                            key={a.id}
                            position={a.pos}
                            icon={createMarker(a.type, a.popupDirection)}
                            alt={`${a.type} marker at ${a.location}`}
                            ref={(el) => { markerRefs.current[idx] = el as L.Marker | null; }}
                        >
                            <Popup
                                className={`incident-popup-airbnb ${a.popupDirection === "below" ? "popup-below" : ""}`}
                                closeButton={false}
                                closeOnClick={false}
                                autoClose={false}
                                autoPan={false}
                                maxWidth={420}
                                minWidth={380}
                            >
                                <div style={{
                                    background: "linear-gradient(135deg, #162018, #0F1510)",
                                    border: `1px solid ${t.bdr}`,
                                    borderRadius: "14px",
                                    overflow: "hidden",
                                    fontFamily: "'Mona Sans', Inter, system-ui, sans-serif",
                                    boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 20px ${t.dim}`,
                                    minWidth: "200px",
                                    position: "relative",
                                }}>
                                    {/* ── Close button removed ── */}



                                    {/* ── Header ── */}
                                    <div style={{
                                        padding: "14px 16px 12px",
                                        borderBottom: "1px solid #1E2E22",
                                        display: "flex", alignItems: "center", justifyContent: "space-between",
                                    }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                            <div style={{
                                                width: "32px", height: "32px", borderRadius: "50%",
                                                background: t.dim, border: `1.5px solid ${t.bdr}`,
                                                display: "none", alignItems: "center", justifyContent: "center",
                                            }}>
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
                                                <span style={{ fontSize: "11px", color: "#94A3B8" }}>{a.time}</span>
                                            </div>
                                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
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
                                        <div 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedAlert(a);
                                            }}
                                            style={{ fontSize: "11px", fontWeight: 600, color: t.c, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                                        >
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

            {/* ── INCIDENT DETAIL MODAL ── */}
            {typeof window !== "undefined" && createPortal(
                <AnimatePresence>
                    {selectedAlert && (
                        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto pointer-events-auto">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="w-full max-w-xl bg-[#0F1510] border border-[#1E2E22] rounded-[32px] overflow-hidden shadow-[0_0_100px_rgba(34,197,94,0.15)] flex flex-col relative"
                            >
                                <div className="p-8 md:p-10 flex flex-col">
                                    {/* Header */}
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${selectedAlert.severity === 'Critical' ? 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.5)]' : 'bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.5)]'}`}></div>
                                            <span className="font-mono text-[10px] tracking-[0.25em] text-[#94A3B8] uppercase">{selectedAlert.severity} PRIORITY</span>
                                        </div>
                                        <button 
                                            onClick={() => setSelectedAlert(null)}
                                            className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors text-[#94A3B8] hover:text-white border border-white/5"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                        </button>
                                    </div>

                                    <div className="mb-8">
                                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">{selectedAlert.type}</h2>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></div>
                                            <p className="text-[#22C55E] font-mono text-xs uppercase tracking-widest">{selectedAlert.location}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="bg-[#080C0A] p-5 rounded-2xl border border-[#1E2E22] group hover:border-[#22C55E]/30 transition-colors">
                                            <div className="text-[10px] text-[#64748B] font-mono uppercase mb-1.5 tracking-wider">LOGGED</div>
                                            <div className="text-[#E2E8F0] text-sm font-semibold">{selectedAlert.time}</div>
                                        </div>
                                        <div className="bg-[#080C0A] p-5 rounded-2xl border border-[#1E2E22] group hover:border-[#22C55E]/30 transition-colors">
                                            <div className="text-[10px] text-[#64748B] font-mono uppercase mb-1.5 tracking-wider">PRIMARY UNIT</div>
                                            <div className="text-[#E2E8F0] text-sm font-semibold">{selectedAlert.officer}</div>
                                        </div>
                                    </div>

                                    <div className="mb-10">
                                        <div className="text-[10px] text-[#64748B] font-mono uppercase mb-3 tracking-wider">INCIDENT SUMMARY</div>
                                        <p className="text-[#94A3B8] text-sm leading-relaxed bg-[#080C0A]/40 p-5 rounded-2xl border border-[#1E2E22]">
                                            {selectedAlert.desc}
                                        </p>
                                    </div>

                                    <div className="flex gap-3">
                                        <button className="flex-[1.5] bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-red-900/40 text-sm tracking-wide">
                                            DISPATCH REINFORCEMENTS
                                        </button>
                                        <button className="flex-1 border border-[#1E2E22] hover:bg-white/5 text-white font-bold rounded-2xl transition-all text-sm tracking-wide">
                                            LOG EVIDENCE
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </motion.div>
    );
}
