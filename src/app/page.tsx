"use client";

import React, { useRef } from "react";
import { useScroll } from "framer-motion";

import Navbar from "@/components/Navbar";
import { DemoModalProvider } from "@/components/BookDemoModal";
import GuardScrollCanvas from "@/components/GuardScrollCanvas";
import GuardHUD from "@/components/GuardHUD";
import HowItWorksTimeline from "@/components/HowItWorksTimeline";
import IncidentDashboard from "@/components/IncidentDashboard";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import RequestDemoSection from "@/components/ui/RequestDemoForm";
import Footer from "@/components/Footer";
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

  return (
    <DemoModalProvider>
    <main className="bg-base min-h-screen text-white-soft selection:bg-green-bright/30 selection:text-white">

      <Navbar />

      {/* Hero Scroll Sequence — 500vh */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden hero-gradient">
          <GuardScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={240}
            imageFolderPath="/images/guardlink-sequence/"
          />
          <IncidentMap scrollYProgress={scrollYProgress} />
          <GuardHUD scrollYProgress={scrollYProgress} />

          {/* Full hero overlay — darkens frames so text/HUD reads clearly */}
          <div
            className="absolute inset-0 pointer-events-none z-[4]"
            style={{
              background: "rgba(8,12,10,0.35)",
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
        <IncidentDashboard />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <RequestDemoSection />
        <CTASection />
        <Footer />
      </div>

    </main>
    </DemoModalProvider>
  );
}
