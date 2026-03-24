"use client";

import React, { useState, useCallback } from "react";
import { Shield, Menu, X, ChevronDown, Camera, Bell, BarChart2, Map, Users, Cpu, Building2, ShieldCheck, Globe, FileText } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useDemoModal } from "./BookDemoModal";

const MEGA_MENUS = {
    Products: {
        sections: [
            {
                title: "Hardware",
                items: [
                    { icon: Camera, label: "Guardian Cam Pro", desc: "AI-powered 4K PTZ cameras with edge processing" },
                    { icon: Cpu, label: "GuardLink Hub", desc: "Central intelligence unit for site-wide coordination" },
                    { icon: Bell, label: "SentinelAlert Device", desc: "Instant wired & wireless alert nodes" },
                ],
            },
            {
                title: "Software",
                items: [
                    { icon: BarChart2, label: "Command Centre", desc: "Real-time dashboard for all your sites" },
                    { icon: Map, label: "Incident Map", desc: "Live geospatial incident visualisation" },
                    { icon: Globe, label: "GuardLink API", desc: "Integrate with your existing security stack" },
                ],
            },
        ],
    },
    Solutions: {
        sections: [
            {
                title: "By Industry",
                items: [
                    { icon: Building2, label: "Retail & High Street", desc: "Reduce shrinkage and protect staff" },
                    { icon: Users, label: "Events & Venues", desc: "Crowd analytics and perimeter control" },
                    { icon: ShieldCheck, label: "Critical Infrastructure", desc: "24/7 protection for high-risk assets" },
                ],
            },
            {
                title: "By Need",
                items: [
                    { icon: Bell, label: "Lone Worker Safety", desc: "Automated check-ins and SOS alerts" },
                    { icon: FileText, label: "Compliance & Reporting", desc: "Audit-ready logs and evidence packs" },
                    { icon: Globe, label: "Multi-site Management", desc: "Unified control across all locations" },
                ],
            },
        ],
    },
} as const;

type MegaKey = keyof typeof MEGA_MENUS;
const NAV_LINKS: (MegaKey | "Company")[] = ["Solutions", "Products", "Company"];

export default function Navbar() {
    const { open: openDemoModal } = useDemoModal();
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState<MegaKey | null>(null);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 10);
    });

    const closeMenu = useCallback(() => setMenuOpen(false), []);

    return (
        <>
            {/* ── Navbar bar ── */}
            <div
                className="fixed top-0 inset-x-0 z-50 flex justify-center pointer-events-none"
                onMouseLeave={() => setActiveMenu(null)}
            >
                <motion.nav
                    initial={{ maxWidth: 860 }}
                    animate={{
                        marginTop: scrolled ? 8 : 16,
                        maxWidth: scrolled ? 1200 : 860,
                    }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className={`
            w-full pointer-events-auto transition-all duration-300 rounded-xl border
            ${scrolled
                            ? "mx-4 border-border bg-base/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
                            : "mx-4 border-white/[0.06] bg-base/40 backdrop-blur-xl"
                        }
          `}
                >
                    <div className="px-5 h-[60px] flex items-center justify-between gap-6">

                        {/* ── Left: Wordmark ── */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <Shield className="w-5 h-5 text-green-bright" strokeWidth={2.5} />
                            <span className="font-bold text-white-soft text-lg leading-none tracking-tight">
                                GuardLink
                            </span>
                        </div>

                        {/* ── Centre: Nav links (desktop) ── */}
                        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
                            {NAV_LINKS.map((link) => {
                                const hasMega = link in MEGA_MENUS;
                                return (
                                    <button
                                        key={link}
                                        onMouseEnter={() => hasMega ? setActiveMenu(link as MegaKey) : setActiveMenu(null)}
                                        className={`
                      group flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 relative
                      ${activeMenu === link
                                                ? "text-white-soft bg-surface"
                                                : "text-steel hover:text-white-soft hover:bg-surface/50"
                                            }
                    `}
                                    >
                                        {link}
                                        {hasMega && (
                                            <ChevronDown
                                                className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === link ? "rotate-180" : ""}`}
                                            />
                                        )}
                                        {/* Active indicator dot */}
                                        {activeMenu === link && (
                                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-bright" />
                                        )}
                                    </button>
                                );
                            })}
                        </nav>

                        {/* ── Right: CTA + Hamburger ── */}
                        <div className="flex items-center gap-3 flex-shrink-0">
                            <button
                                onClick={openDemoModal}
                                className="hidden md:inline-flex items-center px-4 py-2 rounded-md text-sm font-bold text-base bg-green-bright hover:brightness-110 transition-all duration-150 shadow-[0_0_16px_rgba(34,197,94,0.2)] hover:shadow-[0_0_24px_rgba(34,197,94,0.35)] cursor-pointer"
                                style={{ color: "#080C0A" }}
                            >
                                Book a Demo
                            </button>

                            {/* Hamburger (mobile only) */}
                            <button
                                onClick={() => setMenuOpen((prev) => !prev)}
                                aria-label={menuOpen ? "Close menu" : "Open menu"}
                                className="md:hidden flex items-center justify-center w-10 h-10 rounded-md text-steel hover:text-white-soft hover:bg-surface transition-colors"
                            >
                                <motion.div
                                    animate={{ rotate: menuOpen ? 45 : 0 }}
                                    transition={{ duration: 0.25, ease: "easeInOut" }}
                                >
                                    {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                                </motion.div>
                            </button>
                        </div>
                    </div>

                    {/* ── Mega Menu Panel ── */}
                    <AnimatePresence>
                        {activeMenu && activeMenu in MEGA_MENUS && (
                            <motion.div
                                key={activeMenu}
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-full max-w-[800px] rounded-xl border border-border bg-[#080C0A] shadow-[0_24px_48px_rgba(0,0,0,0.9)] overflow-hidden"
                                onMouseEnter={() => setActiveMenu(activeMenu)}
                            >
                                <div className="mx-auto px-8 py-8 grid grid-cols-2 gap-8">
                                    {MEGA_MENUS[activeMenu].sections.map((section) => (
                                        <div key={section.title}>
                                            <p className="text-xs font-semibold uppercase tracking-widest text-steel/50 mb-4">{section.title}</p>
                                            <div className="flex flex-col gap-1">
                                                {section.items.map((item) => (
                                                    <a
                                                        key={item.label}
                                                        href="#"
                                                        className="group flex items-start gap-3 p-3 rounded-lg hover:bg-surface transition-all duration-150"
                                                    >
                                                        <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-md bg-green-dim/40 border border-green-mid/30 flex items-center justify-center">
                                                            <item.icon className="w-4 h-4 text-green-bright" strokeWidth={1.75} />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-white-soft group-hover:text-green-bright transition-colors duration-150">{item.label}</p>
                                                            <p className="text-xs text-steel/60 mt-0.5 leading-relaxed">{item.desc}</p>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom bar */}
                                <div className="border-t border-border px-8 py-3 flex items-center justify-between bg-surface/30">
                                    <p className="text-xs text-steel/50">Explore the full {activeMenu} catalogue</p>
                                    <a href="#" className="text-xs font-medium text-green-bright hover:underline underline-offset-2">
                                        View all →
                                    </a>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.nav>
            </div>

            {/* ── Mobile Full-Screen Overlay ── */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-40 bg-base/95 backdrop-blur-xl flex flex-col pt-24 px-6 pb-8 md:hidden"
                    >
                        <nav className="flex flex-col gap-2 flex-1">
                            {NAV_LINKS.map((link, i) => (
                                <motion.a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    onClick={closeMenu}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.05 + i * 0.07, duration: 0.25 }}
                                    className="w-full px-4 py-4 rounded-md text-lg font-medium text-steel hover:text-white-soft hover:bg-surface transition-all duration-150 text-left"
                                >
                                    {link}
                                </motion.a>
                            ))}
                        </nav>

                        <motion.button
                            onClick={() => { closeMenu(); openDemoModal(); }}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.28, duration: 0.25 }}
                            className="w-full flex items-center justify-center px-4 py-4 rounded-md text-base font-bold text-base bg-green-bright hover:brightness-110 transition-all duration-150 cursor-pointer"
                            style={{ color: "#080C0A" }}
                        >
                            Book a Demo
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
