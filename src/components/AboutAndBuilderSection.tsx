import { motion } from "motion/react";
import { Download, ZoomIn } from "lucide-react";
import {
  ASSETS,
  BUILDER_PROFILE,
  PROJECT_CREDITS,
  buildWhatsAppUrl,
} from "../data/projectData";

interface AboutAndBuilderSectionProps {
  onInspectImage: (
    src: string,
    title: string,
    caption: string,
    downloadName?: string
  ) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function AboutAndBuilderSection({
  onInspectImage,
}: AboutAndBuilderSectionProps) {
  const builderWhatsappUrl = buildWhatsAppUrl(
    "Namaste Vikas ji, I would like to know more about Vinayak Sadanika in Sahakar Nagar, Pune."
  );

  const openSanctionLightbox = () => {
    onInspectImage(
      ASSETS.sanctionPlan,
      "PMC Sanctioned Architectural Drawing",
      "Revised Pune Municipal Corporation sanction dated 13 October 2025 — 519.58 Sq.M. corner plot.",
      "Vinayak_Sadanika_PMC_Sanction_Plan.jpg"
    );
  };

  return (
    <>
      {/* 01. About — Editorial Asymmetric Spread */}
      <section
        id="about"
        className="py-16 md:py-24 px-4 sm:px-6 bg-white overflow-hidden"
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
                01 · Architectural Overview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-tight text-ink [text-wrap:balance]">
                Architectural precision meets{" "}
                <span className="italic text-orange-primary">boutique exclusivity</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-ink-secondary leading-relaxed [text-wrap:pretty]">
              With only two residences per floor across seven thoughtfully planned
              levels, Vinayak Sadanika delivers privacy, cross-ventilation, and
              enduring structural integrity in the heart of Sahakar Nagar.
            </p>
          </motion.header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="lg:col-span-6 flex flex-col"
            >
              <div className="relative flex-1 bg-obsidian overflow-hidden border border-hairline group">
                <button
                  type="button"
                  onClick={openSanctionLightbox}
                  aria-label="Zoom PMC sanctioned architectural drawing"
                  className="block w-full h-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-orange-primary"
                >
                  <img
                    src={ASSETS.sanctionPlan}
                    alt="PMC sanctioned architectural elevation and plan of Vinayak Sadanika"
                    referrerPolicy="no-referrer"
                    className="h-full w-full min-h-[360px] max-h-[560px] object-cover object-top contrast-105 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>

                <button
                  type="button"
                  onClick={openSanctionLightbox}
                  className="absolute top-4 right-4 inline-flex h-10 items-center gap-1.5 bg-obsidian/90 border border-white/25 px-3.5 text-xs uppercase tracking-[0.1em] font-semibold text-white hover:bg-orange-primary hover:border-orange-primary transition-all cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  Zoom Drawing
                </button>

                <div className="absolute inset-x-0 bottom-0 bg-obsidian/92 px-5 py-4 border-t border-orange-primary/60 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-orange-bright font-bold">
                      Official Sanction Drawing
                    </p>
                    <p className="text-xs text-white/85 mt-0.5">
                      Revised PMC Sanction · 13 October 2025
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={openSanctionLightbox}
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/30 px-3.5 py-1.5 text-xs uppercase tracking-[0.08em] font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      Inspect
                    </button>
                    <a
                      href={ASSETS.sanctionPlan}
                      download="Vinayak_Sadanika_PMC_Sanction_Plan.jpg"
                      className="inline-flex min-h-[38px] items-center gap-1.5 bg-orange-primary px-3.5 py-1.5 text-xs uppercase tracking-[0.08em] font-bold text-white hover:bg-orange-deep transition-colors shrink-0 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-display text-2xl sm:text-3xl font-medium text-ink leading-snug">
                  A seven-storey residential landmark on a 519.58 sq.m. prime corner
                  plot opposite Aranyeshwar Mandir — built with natural stone
                  common areas and full-compliance engineering.
                </p>

                <dl className="mt-8 divide-y divide-hairline border-t border-b border-hairline">
                  {PROJECT_CREDITS.map((credit, idx) => (
                    <motion.div
                      key={credit.role}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-4 font-mono text-[11px] tracking-[0.12em] uppercase text-orange-primary font-bold">
                        {credit.role}
                      </dt>
                      <dd className="sm:col-span-8">
                        <div className="font-display text-2xl font-semibold text-ink leading-tight">
                          {credit.name}
                        </div>
                        <div className="text-sm text-ink-secondary mt-0.5">
                          {credit.org}
                        </div>
                      </dd>
                    </motion.div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 pt-6 flex flex-wrap items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-secondary">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted block">
                      Sanction Date
                    </span>
                    <span className="font-semibold text-ink">13 Oct 2025</span>
                  </div>
                  <span aria-hidden="true" className="hidden sm:inline h-8 w-px bg-hairline" />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted block">
                      Plot Area
                    </span>
                    <span className="font-semibold text-ink tabular-nums">519.58 Sq.M.</span>
                  </div>
                  <span aria-hidden="true" className="hidden sm:inline h-8 w-px bg-hairline" />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted block">
                      Density
                    </span>
                    <span className="font-semibold text-ink">2 Flats / Floor</span>
                  </div>
                </div>

                <a
                  href={ASSETS.brochurePdf}
                  download="Vinayak_Sadanika_Brochure.pdf"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-ink bg-white px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-bold text-ink hover:bg-orange-primary hover:border-orange-primary hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Brochure PDF
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02. The Builder — Split Architectural Dossier */}
      <section
        id="builder"
        className="py-16 md:py-24 px-4 sm:px-6 border-t border-hairline bg-travertine overflow-hidden"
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
                02 · The Developer
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-tight text-ink [text-wrap:balance]">
                {BUILDER_PROFILE.name}
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-ink-secondary leading-relaxed [text-wrap:pretty]">
              Founder of Shree Vinayak Constructions — building trusted homes
              across Pune and Mumbai with over a decade of on-ground craftsmanship.
            </p>
          </motion.header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-5 bg-obsidian text-white p-8 sm:p-10 border-t-4 border-orange-primary"
            >
              <motion.img
                src={ASSETS.brandEmblem}
                alt="Shree Vinayak Constructions brand emblem"
                referrerPolicy="no-referrer"
                whileHover={{ rotate: 4, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="h-20 w-20 object-contain bg-white p-2 mb-6"
              />
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-orange-bright font-bold">
                {BUILDER_PROFILE.title}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                {BUILDER_PROFILE.name}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                {BUILDER_PROFILE.intro}
              </p>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-3">
                <a
                  href={builderWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center bg-whatsapp px-5 py-2.5 text-xs uppercase tracking-[0.1em] font-bold text-white hover:bg-whatsapp-deep transition-colors whitespace-nowrap shrink-0"
                >
                  WhatsApp Builder
                </a>
                <a
                  href="#visit"
                  className="inline-flex min-h-[46px] items-center justify-center bg-orange-primary px-5 py-2.5 text-xs uppercase tracking-[0.1em] font-bold text-white hover:bg-orange-deep transition-colors whitespace-nowrap shrink-0"
                >
                  Book Site Visit
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-7 flex flex-col gap-10">
              {/* Architectural Metrics Ledger */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline bg-white">
                {BUILDER_PROFILE.stats.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                    className="p-6"
                  >
                    <div className="font-display text-4xl sm:text-5xl font-semibold text-orange-primary tabular-nums leading-none">
                      {stat.value}
                    </div>
                    <div className="mt-2.5 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Active Markets */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              >
                <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-orange-primary font-bold mb-4">
                  Active Markets
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-hairline pt-5">
                  {BUILDER_PROFILE.cities.map((item) => (
                    <div key={item.city}>
                      <div className="font-display text-2xl font-semibold text-ink">
                        {item.city}
                      </div>
                      <div className="text-sm text-ink-secondary mt-1">
                        {item.corridor}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Upcoming Developments */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              >
                <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-orange-primary font-bold mb-4">
                  Upcoming Developments
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {BUILDER_PROFILE.upcoming.map((proj) => (
                    <article
                      key={proj.title}
                      className="pt-5 border-t border-hairline"
                    >
                      <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-orange-primary font-bold">
                        {proj.tag}
                      </p>
                      <h4 className="mt-1.5 font-display text-2xl font-semibold text-ink leading-tight">
                        {proj.title}
                      </h4>
                      <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                        {proj.description}
                      </p>
                    </article>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
