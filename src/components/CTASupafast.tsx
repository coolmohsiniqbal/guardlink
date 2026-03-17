"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useDemoModal } from "./BookDemoModal";

export function SupafastButton({ text = "Book an intro call" }: { text?: string }) {
    const { open: openDemoModal } = useDemoModal();
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.button
            onClick={openDemoModal}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileTap={{ scale: 0.97 }}
            className="relative flex items-center gap-4 bg-[#fbe64d] rounded-full p-2 pr-8 border border-[#333] cursor-pointer"
            animate={{
                boxShadow: isHovered 
                  ? "0 0 0 6px rgba(251, 230, 77, 0.2)" 
                  : "0 0 0 0px rgba(251, 230, 77, 0)",
            }}
            transition={{ duration: 0.2 }}
        >
            {/* Icon Circle */}
            <motion.div 
                className="w-[52px] h-[52px] rounded-full bg-black flex items-center justify-center shrink-0"
                animate={{
                    rotate: isHovered ? 45 : 0,
                    scale: isHovered ? 1.05 : 1
                }}
                transition={{ duration: 0.3, ease: "backOut" }}
            >
                {/* Lightning Bolt SVG */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
            </motion.div>

            {/* Text */}
            <motion.span 
                className="text-[#111] font-bold text-[19px] tracking-tight whitespace-nowrap"
                animate={{
                    x: isHovered ? 4 : 0
                }}
                transition={{ duration: 0.2 }}
            >
                {text}
            </motion.span>
        </motion.button>
    );
}

export default function CTASupafast() {
    return (
        <section className="relative w-full bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
            <div className="w-[1280px] min-h-[400px] flex items-center justify-center relative px-6">
                
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <SupafastButton />
                </motion.div>
                
            </div>
        </section>
    );
}
