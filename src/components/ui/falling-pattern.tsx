"use client";

import React, { useEffect, useRef, useMemo } from "react";
import { cn } from "@/lib/utils";

/* ══════════════════════════════════════════════════════════
   TACTICAL CHARACTER SET
   ══════════════════════════════════════════════════════════ */
const CHARS =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@!%^&*<>[]{}|~.:+=-";

interface FallingPatternProps {
    /** Primary colour for the falling characters */
    color?: string;
    /** Canvas / page background */
    backgroundColor?: string;
    /** Full cycle duration in seconds (higher = slower) */
    duration?: number;
    /** CSS blur applied to the canvas */
    blurIntensity?: string;
    /** Column density multiplier (1 = default ~20px cols) */
    density?: number;
    /** Additional className for the wrapper */
    className?: string;
}

export default function FallingPattern({
    color = "#22C55E",
    backgroundColor = "#080C0A",
    duration = 150,
    blurIntensity = "1em",
    density = 1,
    className,
}: FallingPatternProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animRef = useRef<number>(0);

    /* Stable config object */
    const config = useMemo(
        () => ({ color, backgroundColor, duration, blurIntensity, density }),
        [color, backgroundColor, duration, blurIntensity, density]
    );

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let columns: number[] = [];
        let colCount = 0;
        const fontSize = 14;
        const colWidth = Math.max(8, Math.round(20 / config.density));

        /* Size canvas to parent */
        const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            const dpr = window.devicePixelRatio || 1;
            const w = parent.clientWidth;
            const h = parent.clientHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.scale(dpr, dpr);

            colCount = Math.floor(w / colWidth);
            columns = Array.from({ length: colCount }, () =>
                Math.random() * -50
            );
        };

        resize();
        window.addEventListener("resize", resize);

        /* Speed derived from duration prop */
        const speed = Math.max(0.15, 30 / config.duration);

        /* Draw loop */
        const draw = () => {
            /* Semi-transparent overlay creates the trail/fade effect */
            ctx.fillStyle = config.backgroundColor;
            ctx.globalAlpha = 0.06;
            ctx.fillRect(
                0,
                0,
                canvas.width / (window.devicePixelRatio || 1),
                canvas.height / (window.devicePixelRatio || 1)
            );
            ctx.globalAlpha = 1;

            ctx.font = `${fontSize}px "JetBrains Mono", "Share Tech Mono", monospace`;

            const h = canvas.height / (window.devicePixelRatio || 1);

            for (let i = 0; i < colCount; i++) {
                /* Random character */
                const char = CHARS[Math.floor(Math.random() * CHARS.length)];
                const x = i * colWidth;
                const y = columns[i] * fontSize;

                /* Varying brightness per column for depth */
                const brightness = 0.15 + Math.random() * 0.55;
                ctx.fillStyle = config.color;
                ctx.globalAlpha = brightness;
                ctx.fillText(char, x, y);
                ctx.globalAlpha = 1;

                /* Head glow — brighter leading character */
                if (Math.random() > 0.97) {
                    ctx.fillStyle = "#ffffff";
                    ctx.globalAlpha = 0.6;
                    ctx.fillText(char, x, y);
                    ctx.globalAlpha = 1;
                }

                /* Advance column, reset when past bottom */
                columns[i] += speed;
                if (y > h && Math.random() > 0.975) {
                    columns[i] = Math.random() * -20;
                }
            }

            animRef.current = requestAnimationFrame(draw);
        };

        animRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener("resize", resize);
        };
    }, [config]);

    return (
        <div
            className={cn("absolute inset-0 overflow-hidden", className)}
            style={{ backgroundColor: config.backgroundColor }}
        >
            <canvas
                ref={canvasRef}
                className="w-full h-full"
                style={{
                    filter: `blur(${config.blurIntensity})`,
                }}
            />
        </div>
    );
}
