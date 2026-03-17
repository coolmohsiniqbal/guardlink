"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Users, Building2, CheckCircle2, Activity, Map, Radio, Clock, FileBarChart, Siren, Navigation } from "lucide-react";

type TabData = {
  id: string;
  title: string;
  icon: React.ReactNode;
  features: { name: string; desc: string; icon: React.ReactNode }[];
  visualType: "law" | "officer" | "company";
};

const TABS: TabData[] = [
  {
    id: "law-enforcement",
    title: "Law Enforcement",
    icon: <Shield className="w-5 h-5" />,
    visualType: "law",
    features: [
      {
        name: "Real-time Incident Streams",
        desc: "Direct access to local security broadcasts as they happen.",
        icon: <Siren className="w-5 h-5 text-blue-500" />
      },
      {
        name: "Immutable Chain of Evidence",
        desc: "All logged events are tamper-proof for immediate court readiness.",
        icon: <CheckCircle2 className="w-5 h-5 text-blue-500" />
      },
      {
        name: "Cross-Agency Intel",
        desc: "Seamlessly map private security hotspots to public dispatch systems.",
        icon: <Activity className="w-5 h-5 text-blue-500" />
      }
    ]
  },
  {
    id: "security-officers",
    title: "Security Officers",
    icon: <Users className="w-5 h-5" />,
    visualType: "officer",
    features: [
      {
        name: "Instant SOS & Alerts",
        desc: "One-tap emergency dispatches to nearby units.",
        icon: <Radio className="w-5 h-5 text-[#22C55E]" />
      },
      {
        name: "Tactical Routing",
        desc: "Optimized turn-by-turn directions directly to the incident zone.",
        icon: <Navigation className="w-5 h-5 text-[#22C55E]" />
      },
      {
        name: "Digital Shift Logs",
        desc: "Automated check-ins and patrol logging without the paperwork.",
        icon: <Clock className="w-5 h-5 text-[#22C55E]" />
      }
    ]
  },
  {
    id: "companies",
    title: "Companies",
    icon: <Building2 className="w-5 h-5" />,
    visualType: "company",
    features: [
      {
        name: "Platform Fleet Maps",
        desc: "Bird's-eye view of every single deployed officer across all zones.",
        icon: <Map className="w-5 h-5 text-amber-500" />
      },
      {
        name: "Compliance Automation",
        desc: "SIA-ready audit trails generated automatically per shift.",
        icon: <FileBarChart className="w-5 h-5 text-amber-500" />
      },
      {
        name: "Analytics & Client Portals",
        desc: "Exportable analytics for clients proving return on security investment.",
        icon: <Building2 className="w-5 h-5 text-amber-500" />
      }
    ]
  }
];

export default function FeaturesTabSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const activeData = TABS[activeTab];

  return (
    <section className="py-24 md:py-32 bg-[#0F1510] relative z-20 overflow-hidden border-t border-[#1E2E22]">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-[#22C55E] font-mono text-xs uppercase tracking-[0.2em] mb-4">
            Unified Ecosystem
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-[#E2E8F0] tracking-tight mb-6">
            Built for everyone.
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            One underlying platform connecting the triad of modern security: Officers on the ground, the companies that manage them, and local law enforcement.
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4 mb-16">
          {TABS.map((tab, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`relative px-6 py-4 flex items-center gap-3 rounded-full font-medium transition-all duration-300 ${
                  isActive ? "text-white" : "text-[#64748B] hover:text-[#94A3B8]"
                }`}
              >
                {/* Active Indicator Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#162018] border border-[#1E2E22] rounded-full shadow-[0_0_20px_rgba(34,197,94,0.05)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <span className="relative z-10 flex items-center gap-3">
                  <span className={`${isActive ? (idx === 0 ? "text-blue-500" : idx === 1 ? "text-[#22C55E]" : "text-amber-500") : ""}`}>
                    {tab.icon}
                  </span>
                  {tab.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center min-h-[500px]">
          
          {/* Left: Features List */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id + "-content"}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-8"
              >
                <div className="mb-12">
                  <h3 className="text-3xl font-bold text-white mb-4">
                    Empowering <span className={
                      activeTab === 0 ? "text-blue-500" : activeTab === 1 ? "text-[#22C55E]" : "text-amber-500"
                    }>{activeData.title}</span>
                  </h3>
                  <div className="h-1 w-12 rounded-full" style={{
                    backgroundColor: activeTab === 0 ? "#3B82F6" : activeTab === 1 ? "#22C55E" : "#F59E0B"
                  }} />
                </div>

                <div className="space-y-8">
                  {activeData.features.map((feature, fIdx) => (
                    <motion.div 
                      key={fIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * fIdx }}
                      className="flex items-start gap-5"
                    >
                      <div className="mt-1 p-2.5 rounded-xl bg-[#162018] border border-[#1E2E22] shrink-0 shadow-lg">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="text-[#E2E8F0] text-lg font-semibold mb-2">{feature.name}</h4>
                        <p className="text-[#94A3B8] leading-relaxed">{feature.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Interactive Visuals */}
          <div className="relative w-full h-full min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id + "-visual"}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                
                {/* Visual 1: Law Enforcement */}
                {activeData.visualType === "law" && (
                  <div className="w-full max-w-md aspect-square relative flex items-center justify-center">
                    <div className="absolute inset-0 border border-blue-500/20 rounded-full animate-[spin_10s_linear_infinite] border-dashed" />
                    <div className="absolute inset-10 border border-blue-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    <div className="w-32 h-32 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                      <Shield className="w-12 h-12 text-blue-500" />
                    </div>
                    {/* Pulsing Dots */}
                    <div className="absolute top-[20%] left-[20%] w-3 h-3 bg-blue-500 rounded-full animate-ping" />
                    <div className="absolute bottom-[25%] right-[15%] w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: "1s" }} />
                    <div className="absolute top-[30%] right-[25%] w-4 h-4 bg-blue-600 rounded-full animate-ping" style={{ animationDelay: "0.5s" }} />
                  </div>
                )}

                {/* Visual 2: Security Officers */}
                {activeData.visualType === "officer" && (
                  <div className="w-full max-w-sm h-[400px] bg-[#080C0A] border border-[#1E2E22] rounded-[30px] p-4 flex flex-col relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
                    
                    <div className="w-16 h-1 mx-auto bg-[#1E2E22] rounded-full mb-6 z-10" />
                    
                    <motion.div 
                      className="bg-[#162018] border border-[#DC2626]/50 rounded-xl p-4 mb-4 z-10"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
                        <span className="text-xs font-mono text-[#DC2626]">DISPATCH ALERT</span>
                      </div>
                      <div className="text-[#E2E8F0] text-sm font-semibold">Disturbance at West Gate</div>
                      <div className="text-[#94A3B8] text-xs mt-1">200m away • Route calculation...</div>
                    </motion.div>

                    <motion.div 
                      className="flex-1 bg-green-500/5 border border-green-500/20 rounded-xl relative overflow-hidden z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {/* Fake Map Route Line */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <motion.path 
                          d="M 10 90 Q 40 50 90 20" 
                          fill="transparent" 
                          stroke="#22C55E" 
                          strokeWidth="2"
                          strokeDasharray="100 100"
                          initial={{ strokeDashoffset: 100 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
                        />
                      </svg>
                      <div className="absolute bottom-4 right-4 w-6 h-6 bg-[#22C55E]/20 rounded-full flex items-center justify-center border border-[#22C55E]">
                        <div className="w-2 h-2 bg-[#22C55E] rounded-full" />
                      </div>
                    </motion.div>
                  </div>
                )}

                {/* Visual 3: Companies */}
                {activeData.visualType === "company" && (
                  <div className="w-full w-full max-w-md bg-[#080C0A] border border-[#1E2E22] rounded-2xl p-6 shadow-2xl relative">
                    <div className="flex justify-between items-end mb-8 border-b border-[#1E2E22] pb-4">
                      <div>
                        <div className="text-xs text-[#94A3B8] font-mono mb-1">TOTAL RESOLUTIONS</div>
                        <div className="text-3xl font-bold text-[#E2E8F0]">8,421</div>
                      </div>
                      <div className="text-sm font-bold text-amber-500">+12% vs last month</div>
                    </div>
                    
                    <div className="flex items-end gap-3 h-40">
                      {[40, 60, 45, 80, 55, 90, 70].map((height, i) => (
                        <motion.div 
                          key={i}
                          className="flex-1 bg-amber-500/20 rounded-t-sm"
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ delay: 0.1 * i, duration: 0.5, type: "spring" }}
                        >
                          <div className="w-full h-1 bg-amber-500" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
