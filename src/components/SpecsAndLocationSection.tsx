import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import {
  CONTACT,
  LANDMARKS,
  SPECIFICATIONS,
  SPEC_CATEGORIES,
  type SpecCategory,
  buildWhatsAppUrl,
} from "../data/projectData";

const EASE = [0.16, 1, 0.3, 1] as const;

export function SpecsAndLocationSection() {
  const [activeCategory, setActiveCategory] = useState<SpecCategory>("all");
  const [activeLandmarkId, setActiveLandmarkId] = useState<string>("aranyeshwar");

  const filteredSpecs =
    activeCategory === "all"
      ? SPECIFICATIONS
      : SPECIFICATIONS.filter((item) => item.category === activeCategory);

  const selectedLandmark =
    LANDMARKS.find((l) => l.id === activeLandmarkId) ?? LANDMARKS[0];

  const locationWhatsappUrl = buildWhatsAppUrl(
    "Namaste, please share the exact Google Maps pin and site visit slot for Vinayak Sadanika opposite Aranyeshwar Mandir, Sahakar Nagar."
  );

  return (
    <>
      {/* 04. Craft & Specifications — Editorial Specification Ledger */}
      <section
        id="specs"
        className="py-16 md:py-24 px-4 sm:px-6 border-t border-hairline bg-travertine overflow-hidden"
      >
        <div className="mx-auto max-w-[1240px]">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10 mb-10 border-b border-hairline items-end"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-orange-primary font-bold mb-3">
                04 · Craft &amp; Specifications
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-tight text-ink [text-wrap:balance]">
                Materials that endure{" "}
                <span className="italic text-orange-primary">monsoon and time</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-ink-secondary leading-relaxed [text-wrap:pretty]">
              From seasoned teakwood entrance frames to Jaquar Opal fittings and
              automated puzzle parking — every specification is built for daily permanence.
            </p>
          </motion.header>

          {/* Editorial Underline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Specification categories"
            className="flex flex-wrap gap-6 sm:gap-8 mb-10 border-b border-hairline"
          >
            {SPEC_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative min-h-[42px] pb-3 text-xs uppercase tracking-[0.12em] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "text-orange-primary"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span>{cat.label}</span>
                  {active && (
                    <motion.span
                      layoutId="specCategoryUnderline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-orange-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-14"
            >
              {filteredSpecs.map((spec, idx) => (
                <motion.article
                  key={spec.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.04, 0.28),
                    ease: EASE,
                  }}
                  className="py-6 border-b border-hairline grid grid-cols-[44px_1fr] gap-4 items-start"
                >
                  <span className="font-mono text-sm font-bold text-orange-primary tabular-nums pt-0.5">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                      {spec.badge}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-ink leading-snug">
                      {spec.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {spec.detail}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 05. Location & Neighbourhood */}
      <section
        id="location"
        className="py-16 md:py-24 px-4 sm:px-6 border-t border-hairline bg-white overflow-hidden"
      >
        <div className="mx-auto max-w-[1240px]">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10 mb-12 border-b border-hairline items-end"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-orange-primary font-bold mb-3">
                05 · Location &amp; Connectivity
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-tight text-ink [text-wrap:balance]">
                Opposite <span className="italic text-orange-primary">Aranyeshwar Mandir</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-ink-secondary leading-relaxed [text-wrap:pretty]">
              {CONTACT.address}
            </p>
          </motion.header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Sharp Obsidian Architectural Schematic */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] bg-obsidian text-white p-6 flex flex-col justify-between overflow-hidden border border-hairline"
            >
              {/* Architectural Grid Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 border border-white/15"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Top Coordinate Meta */}
              <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase text-orange-bright">
                <span>Sahakar Nagar · Pune 411009</span>
                <span>Plot No. 12 · CTS 2012</span>
              </div>

              {/* Interactive Landmark Pins */}
              <div className="relative z-10 flex-1 my-4">
                {/* Site Center Pin */}
                <div
                  style={{ left: "50%", top: "54%" }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="flex h-9 w-9 items-center justify-center bg-orange-primary text-white border border-white/40 shadow-lg"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                  <span className="mt-1.5 bg-obsidian px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase text-orange-bright whitespace-nowrap border border-orange-primary/40">
                    Vinayak Sadanika
                  </span>
                </div>

                {/* Neighbouring Landmark Buttons */}
                {LANDMARKS.map((item) => {
                  const isSelected = item.id === activeLandmarkId;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveLandmarkId(item.id)}
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                      aria-label={`Select ${item.name} (${item.distance})`}
                      animate={{ scale: isSelected ? 1.35 : 1 }}
                      whileHover={{ scale: 1.25 }}
                      transition={{ type: "spring", stiffness: 350, damping: 24 }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-bright ${
                        isSelected ? "z-20" : "z-10"
                      }`}
                    >
                      <span
                        className={`block h-3 w-3 border transition-colors ${
                          isSelected
                            ? "bg-orange-bright border-white"
                            : "bg-white/75 border-obsidian/50 hover:bg-orange-bright"
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* Selected Landmark Readout */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedLandmark.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 border-t border-white/15 pt-4 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-orange-bright">
                      {selectedLandmark.category}
                    </p>
                    <p className="font-display text-2xl font-semibold text-white">
                      {selectedLandmark.name}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-orange-bright tabular-nums">
                    {selectedLandmark.distance}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Landmark Directory */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div className="divide-y divide-hairline border-t border-b border-hairline">
                {LANDMARKS.map((item) => {
                  const isSelected = item.id === activeLandmarkId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveLandmarkId(item.id)}
                      className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isSelected ? "bg-orange-primary/10" : "hover:bg-travertine"
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-ink text-base">
                          {item.name}
                        </div>
                        <div className="text-xs text-ink-muted mt-0.5">
                          {item.category}
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-orange-primary tabular-nums whitespace-nowrap shrink-0">
                        {item.distance}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-orange-primary px-6 py-3 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-obsidian transition-colors whitespace-nowrap shrink-0"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={locationWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center bg-whatsapp px-6 py-3 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-whatsapp-deep transition-colors whitespace-nowrap shrink-0"
                >
                  WhatsApp
                </a>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-ink/25 bg-white px-5 py-3 text-xs uppercase tracking-[0.1em] font-bold text-ink hover:border-orange-primary hover:text-orange-primary transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
