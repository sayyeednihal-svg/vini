/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { SplashScreen } from "./components/SplashScreen";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutAndBuilderSection } from "./components/AboutAndBuilderSection";
import { ResidencesSection } from "./components/ResidencesSection";
import { SpecsAndLocationSection } from "./components/SpecsAndLocationSection";
import { VisitAndFooterSection } from "./components/VisitAndFooterSection";
import { ImageLightboxModal } from "./components/ImageLightboxModal";
import type { UnitKey } from "./data/projectData";

interface LightboxState {
  src: string | null;
  title: string;
  caption: string;
  downloadName?: string;
}

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState<UnitKey>("2bhk");
  const [lightbox, setLightbox] = useState<LightboxState>({
    src: null,
    title: "",
    caption: "",
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleInspectImage = (
    src: string,
    title: string,
    caption: string,
    downloadName?: string
  ) => {
    setLightbox({ src, title, caption, downloadName });
  };

  const handleCloseLightbox = () => {
    setLightbox({ src: null, title: "", caption: "" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-ink">
        <SplashScreen />

        {/* Top Scroll Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-orange-deep via-orange-primary to-orange-bright pointer-events-none"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-obsidian focus:text-limestone focus:px-4 focus:py-2"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection onInspectImage={handleInspectImage} />
          <AboutAndBuilderSection onInspectImage={handleInspectImage} />
          <ResidencesSection
            selectedUnit={selectedUnit}
            onSelectUnit={setSelectedUnit}
            onInspectImage={handleInspectImage}
          />
          <SpecsAndLocationSection />
          <VisitAndFooterSection
            selectedUnit={selectedUnit}
            onSelectUnit={setSelectedUnit}
          />
        </main>

        <ImageLightboxModal
          src={lightbox.src}
          title={lightbox.title}
          caption={lightbox.caption}
          downloadName={lightbox.downloadName}
          onClose={handleCloseLightbox}
        />
      </div>
    </MotionConfig>
  );
}
