"use client";

import React, { useState } from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";
import { Shield, Clock, MapPin, ChevronLeft, ChevronRight, Map } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CommandCenter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const views = ['dashboard', 'map'];

  const nextView = () => setActiveIndex((i) => (i + 1) % views.length);
  const prevView = () => setActiveIndex((i) => (i - 1 + views.length) % views.length);
  const title = (
    <>
      <p className="text-[#22C55E] font-mono text-xs uppercase tracking-[0.2em] mb-4">
        LIVE OPERATIONS
      </p>
      <h2 className="text-4xl md:text-6xl font-bold text-[#E2E8F0] leading-tight mb-4">
        Incident Command Center
      </h2>
      <p className="text-[#94A3B8] text-base max-w-xl mx-auto">
        Every officer. Every incident. Every alert. All visible in real time from one tactical dashboard.
      </p>
    </>
  );

  return (
    <section className="bg-[#080C0A] w-full overflow-hidden">
      <ContainerScroll titleComponent={title}>
        
        {/* DASHBOARD CONTAINER */}
        <div className="relative h-full w-full flex flex-row overflow-hidden select-none font-sans">
          
          {/* Subtle Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJ0cmFuc3BhcmVudCIvPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+Cjwvc3ZnPg==')] opacity-20 z-50"></div>

          {/* CAROUSEL CONTROLS */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-6 bg-[#162018]/90 backdrop-blur-md border border-[#1E2E22] rounded-full px-6 py-3 shadow-2xl">
            <button onClick={prevView} aria-label="Previous view" className="p-1.5 hover:bg-[#1E2E22] rounded-full text-[#94A3B8] hover:text-white transition-colors cursor-pointer">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              {views.map((v, i) => (
                <button key={v} onClick={() => setActiveIndex(i)} className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === i ? 'w-8 bg-[#22C55E]' : 'w-2.5 bg-[#1E2E22] hover:bg-[#94A3B8]'}`} aria-label={`View ${v}`} />
              ))}
            </div>
            <button onClick={nextView} aria-label="Next view" className="p-1.5 hover:bg-[#1E2E22] rounded-full text-[#94A3B8] hover:text-white transition-colors cursor-pointer">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeIndex === 0 && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-row"
              >
                {/* LEFT COLUMN */}
                <div className="w-64 shrink-0 border-r border-[#1E2E22] p-4 flex flex-col z-10 bg-[#0F1510]/80 backdrop-blur-sm">
                  <div className="flex items-center gap-2 mb-6">
                    <Shield className="w-4 h-4 text-[#22C55E]" />
                    <span className="font-mono text-[11px] text-[#22C55E] tracking-widest uppercase">COMMAND</span>
                  </div>

                  <div className="flex-1 flex flex-col gap-4">
                    {/* Unit 1 */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#162018] text-[#22C55E] flex items-center justify-center text-xs font-bold border border-[#1E2E22]">GP</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[#E2E8F0] text-sm font-semibold">GP-047</span>
                          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></span>
                        </div>
                        <div className="text-xs text-[#94A3B8]">Zone W1</div>
                      </div>
                    </div>

                    {/* Unit 2 */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#162018] text-[#22C55E] flex items-center justify-center text-xs font-bold border border-[#1E2E22]">GP</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[#E2E8F0] text-sm font-semibold">GP-032</span>
                          <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                        </div>
                        <div className="text-xs text-[#94A3B8]">Zone W2</div>
                      </div>
                    </div>

                    {/* Unit 3 */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#162018] text-[#22C55E] flex items-center justify-center text-xs font-bold border border-[#1E2E22]">GP</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[#E2E8F0] text-sm font-semibold">GP-019</span>
                          <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                        </div>
                        <div className="text-xs text-[#94A3B8]">Zone EC1</div>
                      </div>
                    </div>

                    {/* Unit 4 */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#162018] text-[#D97706] flex items-center justify-center text-xs font-bold border border-[#1E2E22]">GP</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[#E2E8F0] text-sm font-semibold">GP-055</span>
                          <span className="w-2 h-2 rounded-full bg-[#D97706]"></span>
                        </div>
                        <div className="text-xs text-[#94A3B8]">Zone SW1</div>
                      </div>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-[#94A3B8] tracking-wider mt-auto pt-4 border-t border-[#1E2E22]">
                    4 UNITS ON GROUND
                  </div>
                </div>

                {/* CENTRE COLUMN */}
                <div className="flex-1 p-4 flex flex-col z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[11px] text-[#22C55E] tracking-widest uppercase">LIVE FEED</span>
                    <span className="font-mono text-[10px] text-[#94A3B8]">16 MAR 2026 — 19:42:31 GMT</span>
                  </div>

                  <div className="flex-1 flex flex-col gap-3">
                    {/* Card 1 - ACTIVE */}
                    <div className="border-l-2 border-[#DC2626] bg-[#0F1510] rounded-lg p-3 shadow-md flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-pulse"></span>
                        <span className="font-mono text-[10px] text-[#DC2626] tracking-wider">INCIDENT ACTIVE</span>
                      </div>
                      <h3 className="text-[#E2E8F0] text-sm font-semibold">Shoplifting — Oxford Street W1</h3>
                      <div className="flex items-center gap-4 text-xs text-[#94A3B8]">
                        <div className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> 19:41</div>
                        <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Outside Primark</div>
                      </div>
                      <div className="text-xs text-[#94A3B8] mt-1 p-1.5 bg-[#162018] inline-block rounded border border-[#1E2E22] w-max">
                        GP-047 responding
                      </div>
                    </div>

                    {/* Card 2 - RESOLVED */}
                    <div className="border-l-2 border-[#22C55E] bg-[#0F1510] rounded-lg p-3 shadow-md flex flex-col gap-2 opacity-80">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span>
                        <span className="font-mono text-[10px] text-[#22C55E] tracking-wider">RESOLVED</span>
                      </div>
                      <h3 className="text-[#E2E8F0] text-sm">Suspicious behaviour — Bond Street</h3>
                      <div className="flex items-center gap-4 text-xs text-[#94A3B8]">
                        <div className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> 19:28</div>
                        <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Bond Street Station</div>
                      </div>
                      <div className="text-xs text-[#94A3B8] mt-1">Resolved by GP-032</div>
                    </div>

                    {/* Card 3 - ALERT */}
                    <div className="border-l-2 border-[#D97706] bg-[#0F1510] rounded-lg p-3 shadow-md flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]"></span>
                        <span className="font-mono text-[10px] text-[#D97706] tracking-wider">ALERT SENT</span>
                      </div>
                      <h3 className="text-[#E2E8F0] text-sm">Large group gathering — Regent Street</h3>
                      <div className="flex items-center gap-4 text-xs text-[#94A3B8]">
                        <div className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> 19:39</div>
                        <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Regent Street SW1</div>
                      </div>
                      <div className="text-xs text-[#94A3B8] mt-1 p-1.5 bg-[rgba(217,119,6,0.1)] inline-block rounded border border-[#D97706]/30 w-max text-[#D97706]">
                        GP-019 and GP-055 alerted
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="w-56 shrink-0 border-l border-[#1E2E22] p-4 flex flex-col z-10 bg-[#0F1510]/80 backdrop-blur-sm">
                  <div className="mb-6">
                    <span className="font-mono text-[11px] text-[#22C55E] tracking-widest uppercase">STATS</span>
                  </div>

                  <div className="flex-1 flex flex-col gap-5">
                    <div className="border-b border-[#1E2E22] pb-3">
                      <div className="font-mono text-xs text-[#94A3B8] uppercase mb-1">RESPONSE TIME</div>
                      <div className="text-[#E2E8F0] font-extrabold text-2xl">&lt; 90s</div>
                    </div>
                    
                    <div className="border-b border-[#1E2E22] pb-3">
                      <div className="font-mono text-xs text-[#94A3B8] uppercase mb-1">INCIDENTS TODAY</div>
                      <div className="text-[#E2E8F0] font-extrabold text-2xl">12</div>
                    </div>

                    <div className="border-b border-[#1E2E22] pb-3">
                      <div className="font-mono text-xs text-[#94A3B8] uppercase mb-1">RESOLVED</div>
                      <div className="text-[#22C55E] font-extrabold text-2xl">11</div>
                    </div>

                    <div className="border-b border-[#1E2E22] pb-3">
                      <div className="font-mono text-xs text-[#94A3B8] uppercase mb-1">OFFICERS ACTIVE</div>
                      <div className="text-[#E2E8F0] font-extrabold text-2xl">4</div>
                    </div>
                  </div>

                  <div className="mt-auto flex justify-center">
                    <div className="bg-[#162018] border border-[#1E2E22] rounded-full px-3 py-1.5 text-[10px] font-mono text-[#22C55E] flex items-center gap-2 whitespace-nowrap">
                      <span className="w-1.5 h-1.5 bg-[#22C55E] rounded-full animate-pulse"></span>
                      NETWORK LIVE
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeIndex === 1 && (
              <motion.div
                key="map"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute inset-0 bg-[#0A0E0C] flex items-center justify-center overflow-hidden"
              >
                {/* Map Image Background */}
                <div 
                  className="absolute inset-0 opacity-[0.8] mix-blend-screen scale-110 pointer-events-none"
                  style={{ backgroundImage: "url('/oxford_street.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                />

                {/* Map Overlay Blur Edges */}
                <div className="absolute inset-0 shadow-[inset_0_0_100px_60px_#0A0E0C] pointer-events-none" />

                {/* Header Widget */}
                <div className="absolute top-6 left-6 z-20">
                  <div className="bg-[#162018]/90 border border-[#1E2E22] backdrop-blur-md px-5 py-4 rounded-xl shadow-2xl flex items-center gap-4">
                    <Map className="w-6 h-6 text-[#22C55E]" />
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight tracking-tight">Zone W1 Map</h3>
                      <p className="text-[#94A3B8] font-mono text-[10px] uppercase tracking-wider mt-0.5">Live geospatial overlay</p>
                    </div>
                  </div>
                </div>

                {/* Radar Pings and Markers on the Map */}
                <div className="absolute top-[35%] left-[40%] flex items-center justify-center">
                  <div className="absolute w-8 h-8 rounded-full border border-[#22C55E] animate-ping opacity-60"></div>
                  <div className="w-3 h-3 bg-[#22C55E] border-2 border-[#162018] rounded-full z-10"></div>
                  <div className="absolute top-4 left-4 bg-[#162018] border border-[#1E2E22] text-[10px] font-bold text-white px-2 py-1 rounded shadow-lg">GP-047</div>
                </div>

                <div className="absolute top-[60%] left-[65%] flex items-center justify-center">
                  <div className="absolute w-12 h-12 rounded-full border border-[#D97706] animate-ping opacity-60" style={{ animationDuration: "2s" }}></div>
                  <div className="w-3 h-3 bg-[#D97706] border-2 border-[#162018] rounded-full z-10"></div>
                  <div className="absolute top-4 left-4 bg-[#D97706]/20 border border-[#D97706]/30 text-[10px] font-bold text-[#D97706] px-2 py-1 rounded shadow-lg whitespace-nowrap">ALERT ZONE</div>
                </div>
                
                <div className="absolute top-[25%] left-[70%] flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#22C55E] border-2 border-[#162018] rounded-full z-10"></div>
                  <div className="absolute top-4 left-4 bg-[#162018] border border-[#1E2E22] text-[10px] font-bold text-white px-2 py-1 rounded shadow-lg">GP-032</div>
                </div>

                <div className="absolute top-[45%] left-[25%] flex items-center justify-center">
                  <div className="absolute w-16 h-16 rounded-full border border-[#DC2626] animate-[ping_1.5s_ease-out_infinite] opacity-80"></div>
                  <div className="w-4 h-4 bg-[#DC2626] border-2 border-[#162018] rounded-full z-10 shadow-[0_0_15px_rgba(220,38,38,0.8)]"></div>
                  <div className="absolute top-5 -left-10 bg-[#162018] border border-[#DC2626] text-[10px] font-bold text-[#DC2626] px-2 py-1 rounded shadow-lg whitespace-nowrap animate-pulse">ACTIVE INCIDENT</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </ContainerScroll>
    </section>
  );
}
