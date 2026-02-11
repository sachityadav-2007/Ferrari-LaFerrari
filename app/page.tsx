"use client";

import { carData } from "@/data/carData";
import { useScroll } from "framer-motion";
import { useRef } from "react";

import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SpecsGrid from "@/components/SpecsGrid";
import ZondaExperience from "@/components/ZondaExperience";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black">
      <Navbar />

      {/* Scroll-driven hero section — 500vh tall */}
      <section ref={containerRef} className="h-[500vh] relative" id="overview">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Canvas layer — z-0 */}
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={carData.canvas.totalFrames}
            imageFolderPath={carData.canvas.imageFolderPath}
          />

          {/* HUD overlay — z-10 */}
          <ZondaExperience scrollYProgress={scrollYProgress} />

          {/* Scanline effect */}
          <div className="absolute inset-0 scanline pointer-events-none z-20" />
        </div>
      </section>

      {/* Below-fold content */}
      <div className="relative z-20 bg-pagani-black">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
