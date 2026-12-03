import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Download, ZoomIn } from "lucide-react";
import {
  ASSETS,
  RESIDENCE_PLANS,
  type PlanViewMode,
  type UnitKey,
} from "../data/projectData";

interface ResidencesSectionProps {
  selectedUnit: UnitKey;
  onSelectUnit: (unit: UnitKey) => void;
  onInspectImage: (
    src: string,
    title: string,
    caption: string,
    downloadName?: string
  ) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ResidencesSection({
  selectedUnit,
  onSelectUnit,
  onInspectImage,
}: ResidencesSectionProps) {
  const [viewMode, setViewMode] = useState<PlanViewMode>("iso");
  const [activeRoomCode, setActiveRoomCode] = useState<string>("A");

  const plan = RESIDENCE_PLANS[selectedUnit];
  const displayImage = viewMode === "2d" ? ASSETS.floorPlan2d : plan.isoImage;
  const displayAlt =
    viewMode === "2d"
      ? "Architectural 2D floor plan of Vinayak Sadanika typical 1st to 7th floor"
      : `3D isometric floor plan of the ${plan.title}`;

  const downloadFilename =
    viewMode === "2d"
      ? "Vinayak_Sadanika_2D_Floor_Plan.jpg"
      : `Vinayak_Sadanika_${selectedUnit.toUpperCase()}_Isometric_Plan.jpg`;

  const handleUnitChange = (unit: UnitKey) => {
    onSelectUnit(unit);
    setActiveRoomCode("A");
  };

  const openPlanLightbox = () => {
    onInspectImage(
      displayImage,
      viewMode === "2d"
        ? "Architectural 2D Floor Plan · Typical 1st–7th Floor"
        : `${plan.title} · 3D Isometric Layout`,
      `${plan.subtitle} · ${plan.area}`,
      downloadFilename
    );
  };

  return (
    <section
      id="plans"
      className="py-16 md:py-24 px-4 sm:px-6 border-t border-hairline bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 mb-12 border-b border-hairline">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-orange-primary font-bold mb-3">
              03 · Residence Blueprints
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-tight text-ink [text-wrap:balance]">
              Choose your <span className="italic text-orange-primary">signature home</span>
            </h2>
          </motion.header>

          {/* Editorial Underline Tab Switcher */}
          <div
            role="tablist"
            aria-label="Residence configuration"
            className="flex items-center gap-8 border-b border-transparent shrink-0"
          >
            {(["2bhk", "3bhk"] as UnitKey[]).map((key) => {
              const active = selectedUnit === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleUnitChange(key)}
                  className={`relative min-h-[44px] pb-3 text-base font-display font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? "text-orange-primary" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span>{RESIDENCE_PLANS[key].tabLabel}</span>
                  {active && (
                    <motion.span
                      layoutId="residenceUnderline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-orange-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Floor Plan Visual Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="relative bg-obsidian border border-hairline overflow-hidden group">
              <button
                type="button"
                onClick={openPlanLightbox}
                aria-label={`Zoom ${plan.title} floor plan`}
                className="block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-orange-primary"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${selectedUnit}-${viewMode}`}
                    src={displayImage}
                    alt={displayAlt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="w-full aspect-[5/4] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </AnimatePresence>
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-obsidian px-4 py-3.5 border-t border-orange-primary/60">
                <div
                  role="group"
                  aria-label="Floor plan display mode"
                  className="inline-flex border border-white/15"
                >
                  {(
                    [
                      { key: "iso", label: "3D Isometric" },
                      { key: "2d", label: "Architectural 2D" },
                    ] as const
                  ).map((mode) => {
                    const active = viewMode === mode.key;
                    return (
                      <button
                        key={mode.key}
                        type="button"
                        onClick={() => setViewMode(mode.key)}
                        className={`relative min-h-[38px] px-4 py-1.5 text-xs uppercase tracking-[0.08em] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? "text-white"
                            : "text-white/70 hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="viewModeBg"
                            transition={{ type: "spring", stiffness: 360, damping: 32 }}
                            className="absolute inset-0 bg-orange-primary"
                          />
                        )}
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={openPlanLightbox}
                    className="inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1.5 text-xs uppercase tracking-[0.08em] font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Zoom
                  </button>
                  <a
                    href={displayImage}
                    download={downloadFilename}
                    className="inline-flex min-h-[38px] items-center gap-1.5 bg-orange-primary px-3.5 py-1.5 text-xs uppercase tracking-[0.08em] font-bold text-white hover:bg-orange-deep transition-colors whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Plan Specifications & Room Schedule */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedUnit}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="lg:col-span-5 flex flex-col"
            >
              <p className="font-mono text-xs tracking-[0.1em] uppercase text-orange-primary font-bold">
                {plan.subtitle}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
                {plan.title}
              </h3>

              <div className="mt-4 pb-5 border-b border-hairline flex flex-col gap-1">
                <div className="text-base font-bold text-ink tabular-nums">
                  {plan.area}
                </div>
                <div className="text-sm text-ink-secondary">{plan.facing}</div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-ink-secondary">
                {plan.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 bg-orange-primary shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Room Dimensions Ledger */}
              <div className="mt-7">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Room Schedule
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    Select to highlight
                  </span>
                </div>

                <div className="max-h-[300px] overflow-y-auto divide-y divide-hairline border-t border-b border-hairline">
                  {plan.rooms.map((room, idx) => {
                    const isActive = activeRoomCode === room.code;
                    return (
                      <motion.button
                        key={`${selectedUnit}-${room.code}`}
                        type="button"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.04, ease: EASE }}
                        onClick={() => setActiveRoomCode(room.code)}
                        className={`w-full text-left py-3 px-3 grid grid-cols-[24px_1fr_auto] gap-3 items-baseline transition-colors cursor-pointer ${
                          isActive ? "bg-orange-primary/10" : "hover:bg-travertine"
                        }`}
                      >
                        <span className="font-mono text-xs font-bold text-orange-primary">
                          {room.code}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-ink">
                            {room.name}
                          </div>
                          <div className="text-xs text-ink-muted mt-0.5">
                            {room.note}
                          </div>
                        </div>
                        <span className="font-mono text-xs text-ink-secondary tabular-nums whitespace-nowrap">
                          {room.size}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#visit"
                  className="inline-flex flex-1 sm:flex-initial min-h-[48px] items-center justify-center gap-2 bg-orange-primary px-7 py-3 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-obsidian transition-colors whitespace-nowrap"
                >
                  {selectedUnit === "2bhk"
                    ? "Enquire · 2 BHK"
                    : "Enquire · 3 BHK"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={displayImage}
                  download={downloadFilename}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-ink/25 px-5 py-3 text-xs uppercase tracking-[0.12em] font-bold text-ink hover:border-orange-primary hover:text-orange-primary transition-colors whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Save Plan
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </article>
      </div>
    </section>
  );
}
