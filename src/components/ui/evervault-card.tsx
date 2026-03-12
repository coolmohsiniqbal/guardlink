"use client";

import React, { useEffect, useRef, useState, useCallback, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

/* ══════════════════════════════════════════════════════════
   CHARACTER SET — alphanumerics + tactical symbols
   ══════════════════════════════════════════════════════════ */
const CHARS =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@!%^&*<>[]{}|~";

function generateRandomString(length: number) {
    let result = "";
    for (let i = 0; i < length; i++) {
        result += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
    }
    return result;
}

/* ══════════════════════════════════════════════════════════
   CARD PATTERN — random characters with gradient mask
   ══════════════════════════════════════════════════════════ */
function CardPattern({
    mouseX,
    mouseY,
    randomString,
}: {
    mouseX: ReturnType<typeof useMotionValue<number>>;
    mouseY: ReturnType<typeof useMotionValue<number>>;
    randomString: string;
}) {
    const maskImage = useMotionTemplate`radial-gradient(250px at ${mouseX}px ${mouseY}px, white, transparent)`;

    return (
        <div className="pointer-events-none">
            {/* Dim base layer of characters */}
            <div className="absolute inset-0 rounded-xl [mask-size:cover] overflow-hidden">
                <p
                    className="absolute inset-x-0 inset-y-0 text-xs break-all whitespace-pre-wrap leading-snug tracking-tight font-mono"
                    style={{ color: "rgba(30,46,34,0.4)" }}
                >
                    {randomString}
                </p>
            </div>
            {/* Bright gradient layer revealed by mouse */}
            <motion.div
                className="absolute inset-0 rounded-xl bg-transparent overflow-hidden"
                style={{
                    maskImage,
                    WebkitMaskImage: maskImage,
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[#22C55E] to-[#1B4FD8] opacity-60 mix-blend-overlay" />
                <p
                    className="absolute inset-x-0 inset-y-0 text-xs break-all whitespace-pre-wrap leading-snug tracking-tight font-mono"
                    style={{ color: "rgba(34,197,94,0.7)" }}
                >
                    {randomString}
                </p>
            </motion.div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════
   ICON — plus-sign SVG for corners
   ══════════════════════════════════════════════════════════ */
export function Icon({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className={className}
            {...rest}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
    );
}

/* ══════════════════════════════════════════════════════════
   EVERVAULT CARD
   ══════════════════════════════════════════════════════════ */
export function EvervaultCard({
    text,
    className,
}: {
    text?: ReactNode;
    className?: string;
}) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const [randomString, setRandomString] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setRandomString(generateRandomString(1500));
    }, []);

    const onMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            const { left, top } = containerRef.current?.getBoundingClientRect() ?? {
                left: 0,
                top: 0,
            };
            mouseX.set(e.clientX - left);
            mouseY.set(e.clientY - top);
            setRandomString(generateRandomString(1500));
        },
        [mouseX, mouseY]
    );

    return (
        <div
            ref={containerRef}
            onMouseMove={onMouseMove}
            className={cn(
                "relative w-full aspect-square rounded-xl flex items-center justify-center overflow-hidden",
                className
            )}
            style={{ background: "#0F1510" }}
        >
            <CardPattern mouseX={mouseX} mouseY={mouseY} randomString={randomString} />

            {/* Center content with blur circle */}
            <div className="relative z-10 flex items-center justify-center">
                <div
                    className="relative flex items-center justify-center w-12 h-12 rounded-full"
                    style={{
                        background: "rgba(8,12,10,0.85)",
                        backdropFilter: "blur(8px)",
                    }}
                >
                    {text}
                </div>
            </div>
        </div>
    );
}
