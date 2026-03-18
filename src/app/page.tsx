"use client";

import React, { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

import Navbar from "@/components/Navbar";
import { DemoModalProvider } from "@/components/BookDemoModal";
import GuardScrollCanvas from "@/components/GuardScrollCanvas";
import GuardHUD from "@/components/GuardHUD";
import HowItWorksTimeline from "@/components/HowItWorksTimeline";
import IncidentDashboard from "@/components/IncidentDashboard";
import FeaturesTabSection from "@/components/FeaturesTabSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import CommandCenter from "@/components/CommandCenter";
import dynamic from "next/dynamic";

const IncidentMap = dynamic(
  () => import("@/components/IncidentMap"),
  { ssr: false }
);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const canvasProgress = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <DemoModalProvider>
    <main className="bg-base min-h-screen text-white-soft selection:bg-green-bright/30 selection:text-white">

      <Navbar />

      {/* Hero Scroll Sequence — 800vh */}
      <section ref={containerRef} className="h-[800vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden hero-gradient">
          <GuardScrollCanvas
            scrollYProgress={canvasProgress}
            totalFrames={241}
            imageFolderPath="/images/guardlink-sequence/"
          />
          <IncidentMap scrollYProgress={scrollYProgress} />
          <GuardHUD scrollYProgress={scrollYProgress} />

          {/* Full hero overlay — darkens frames so text/HUD reads clearly */}
          <div
            className="absolute inset-0 pointer-events-none z-[4]"
            style={{
              background: "rgba(8,12,10,0.15)",
            }}
          />

          {/* Top gradient scrim — ensures navbar legibility over hero content */}
          <div
            className="absolute top-0 left-0 right-0 pointer-events-none z-[6]"
            style={{
              height: "180px",
              background: "linear-gradient(to bottom, rgba(8,12,10,0.85) 0%, rgba(8,12,10,0.45) 50%, transparent 100%)",
            }}
          />

          {/* Bottom gradient — smooth transition to post-hero content */}
          <div
            className="absolute bottom-0 left-0 right-0 pointer-events-none z-[6]"
            style={{
              height: "200px",
              background: "linear-gradient(to top, rgba(8,12,10,0.9) 0%, rgba(8,12,10,0.4) 50%, transparent 100%)",
            }}
          />

          {/* Hero diagonal texture overlay */}
          <div className="absolute inset-0 diagonal-texture pointer-events-none z-[5]" />
        </div>
      </section>

      {/* Post-sequence content */}
      <div className="relative z-20 bg-base shadow-[0_-20px_50px_rgba(8,12,10,1)]">
        <HowItWorksTimeline />
        <CommandCenter />
        <FeaturesTabSection />
        <HowItWorksSection />
        <PricingSection />
        <CTASection />
        <Footer />
      </div>

    </main>
    </DemoModalProvider>
  );
}
