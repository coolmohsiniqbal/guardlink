"use client";

import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ══════════════════════════════════════════════════════════
   TYPES
   ══════════════════════════════════════════════════════════ */
export interface FXSection {
  id: string;
  leftLabel: string;
  title: string;
  rightLabel: string;
  background: string;
}

interface FXDurations {
  change?: number;
  snap?: number;
}

interface FXColors {
  text?: string;
  overlay?: string;
  pageBg?: string;
  stageBg?: string;
}

export interface FullScreenScrollFXProps {
  sections: FXSection[];
  header?: ReactNode;
  footer?: ReactNode;
  showProgress?: boolean;
  durations?: FXDurations;
  colors?: FXColors;
  fontFamily?: string;
  gap?: number;
  gridPaddingX?: number;
  onIndexChange?: (index: number) => void;
}

/* ══════════════════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function FullScreenScrollFX({
  sections,
  header,
  footer,
  showProgress = false,
  durations = {},
  colors = {},
  fontFamily,
  gap = 1,
  gridPaddingX = 3,
  onIndexChange,
}: FullScreenScrollFXProps) {
  const changeDur = durations.change ?? 0.7;
  const snapDur = durations.snap ?? 800;
  const textColor = colors.text ?? "rgba(226,232,240,0.92)";
  const overlayColor = colors.overlay ?? "rgba(8,12,10,0.55)";
  const pageBg = colors.pageBg ?? "#080C0A";
  const stageBg = colors.stageBg ?? "#080C0A";

  const total = sections.length;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  /* ── Notify parent of index changes ── */
  const handleIndexChange = useCallback(
    (idx: number) => {
      setActiveIndex(idx);
      onIndexChange?.(idx);
    },
    [onIndexChange]
  );

  /* ── GSAP ScrollTrigger setup ── */
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage) return;

    const ctx = gsap.context(() => {
      /* snap to each section */
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        snap: {
          snapTo: 1 / (total - 1),
          duration: { min: snapDur / 2000, max: snapDur / 1000 },
          ease: "power2.inOut",
        },
        onUpdate: (self) => {
          const idx = Math.round(self.progress * (total - 1));
          handleIndexChange(idx);
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, [total, snapDur, handleIndexChange]);

  /* ── Progress fraction ── */
  const progress = total > 1 ? activeIndex / (total - 1) : 0;

  return (
    <div
      ref={wrapperRef}
      className="fx-wrapper relative"
      style={
        {
          background: pageBg,
          height: `${total * 100}vh`,
          "--fx-text": textColor,
          "--fx-overlay": overlayColor,
          "--fx-font": fontFamily ?? "inherit",
        } as React.CSSProperties
      }
    >
      {/* ── Sticky viewport ── */}
      <div
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col"
        style={{ background: stageBg }}
      >
        {/* ── Background images — crossfade ── */}
        <div className="absolute inset-0 z-0">
          {sections.map((s, i) => (
            <div
              key={s.id}
              className="absolute inset-0 transition-opacity ease-in-out"
              style={{
                opacity: i === activeIndex ? 1 : 0,
                transitionDuration: `${changeDur}s`,
              }}
            >
              <img
                src={s.background}
                alt={s.title}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {/* dark overlay */}
          <div
            className="absolute inset-0 z-10"
            style={{ background: overlayColor }}
          />
        </div>

        {/* ── Header ── */}
        {header && (
          <div
            className="relative z-20 pt-10 pb-4 text-center"
            style={{
              paddingLeft: `${gridPaddingX}vw`,
              paddingRight: `${gridPaddingX}vw`,
            }}
          >
            <div
              className="fx-header"
              style={{
                fontFamily: "'Mona Sans', Inter, system-ui, sans-serif",
                fontWeight: 800,
                fontStretch: "75%",
                textTransform: "uppercase" as const,
                color: "#E2E8F0",
                fontSize: "clamp(2rem, 5vw, 4rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              {header}
            </div>
          </div>
        )}

        {/* ── Center content grid ── */}
        <div
          className="relative z-20 flex-1 flex items-center"
          style={{
            paddingLeft: `${gridPaddingX}vw`,
            paddingRight: `${gridPaddingX}vw`,
            gap: `${gap}rem`,
          }}
        >
          {/* Left labels */}
          <div className="w-[140px] shrink-0 flex flex-col items-start gap-3">
            {sections.map((s, i) => (
              <span
                key={s.id}
                className="fx-left-label block transition-all duration-[600ms] ease-in-out"
                style={{
                  fontFamily: "'Mona Sans', Inter, system-ui, sans-serif",
                  fontWeight: 600,
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.08em",
                  fontSize: "12px",
                  color:
                    i === activeIndex
                      ? "var(--fx-accent)"
                      : "rgba(148,163,184,0.4)",
                  transform:
                    i === activeIndex ? "translateX(0)" : "translateX(-4px)",
                  opacity: i === activeIndex ? 1 : 0.5,
                }}
              >
                {s.leftLabel}
              </span>
            ))}
          </div>

          {/* Center title — crossfade */}
          <div className="flex-1 flex items-center justify-center relative min-h-[200px]">
            {sections.map((s, i) => (
              <h2
                key={s.id}
                className="absolute inset-0 flex items-center justify-center text-center transition-all ease-in-out"
                style={{
                  fontFamily: "'Mona Sans', Inter, system-ui, sans-serif",
                  fontWeight: 900,
                  fontStretch: "75%",
                  color: "#E2E8F0",
                  fontSize: "clamp(2.5rem, 6vw, 6rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  opacity: i === activeIndex ? 1 : 0,
                  transform:
                    i === activeIndex
                      ? "translateY(0) scale(1)"
                      : i < activeIndex
                        ? "translateY(-40px) scale(0.95)"
                        : "translateY(40px) scale(0.95)",
                  transitionDuration: `${changeDur}s`,
                  pointerEvents: i === activeIndex ? "auto" : "none",
                }}
              >
                {s.title}
              </h2>
            ))}
          </div>

          {/* Right labels */}
          <div className="w-[140px] shrink-0 flex flex-col items-end gap-3">
            {sections.map((s, i) => (
              <span
                key={s.id}
                className="fx-right-label block transition-all duration-[600ms] ease-in-out"
                style={{
                  fontFamily: "'Mona Sans', Inter, system-ui, sans-serif",
                  fontWeight: 600,
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.08em",
                  fontSize: "12px",
                  color:
                    i === activeIndex
                      ? "var(--fx-accent)"
                      : "rgba(148,163,184,0.4)",
                  transform:
                    i === activeIndex ? "translateX(0)" : "translateX(4px)",
                  opacity: i === activeIndex ? 1 : 0.5,
                }}
              >
                {s.rightLabel}
              </span>
            ))}
          </div>
        </div>

        {/* ── Progress bar ── */}
        {showProgress && (
          <div
            className="relative z-20 pb-6"
            style={{
              paddingLeft: `${gridPaddingX}vw`,
              paddingRight: `${gridPaddingX}vw`,
            }}
          >
            {/* Dots */}
            <div className="flex items-center justify-between mb-3">
              {sections.map((s, i) => (
                <button
                  key={s.id}
                  className="relative w-3 h-3 rounded-full transition-all duration-[600ms] ease-in-out"
                  style={{
                    background:
                      i === activeIndex
                        ? "var(--fx-accent)"
                        : "rgba(148,163,184,0.2)",
                    boxShadow:
                      i === activeIndex
                        ? "0 0 12px var(--fx-accent)"
                        : "none",
                  }}
                  aria-label={`Go to ${s.title}`}
                />
              ))}
            </div>

            {/* Bar */}
            <div
              className="relative h-[2px] w-full rounded-full overflow-hidden"
              style={{ background: "rgba(148,163,184,0.15)" }}
            >
              <div
                className="fx-progress-fill absolute top-0 left-0 h-full rounded-full transition-all duration-[600ms] ease-in-out"
                style={{
                  width: `${progress * 100}%`,
                  background: "var(--fx-accent)",
                }}
              />
            </div>

            {/* Numbers */}
            <div className="flex items-center justify-between mt-2">
              {sections.map((_, i) => (
                <span
                  key={i}
                  className="transition-all duration-[600ms] ease-in-out"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "11px",
                    color:
                      i === activeIndex
                        ? "var(--fx-accent)"
                        : "#94A3B8",
                    letterSpacing: "0.05em",
                    opacity: i === activeIndex ? 1 : 0.6,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── Footer ── */}
        {footer && (
          <div
            className="relative z-20 pb-8 text-center"
            style={{
              paddingLeft: `${gridPaddingX}vw`,
              paddingRight: `${gridPaddingX}vw`,
            }}
          >
            <div
              className="fx-footer"
              style={{
                fontFamily: "'Mona Sans', Inter, system-ui, sans-serif",
                fontWeight: 600,
                fontStretch: "75%",
                textTransform: "uppercase" as const,
                letterSpacing: "0.08em",
                fontSize: "12px",
                color: "rgba(148,163,184,0.5)",
              }}
            >
              {footer}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
