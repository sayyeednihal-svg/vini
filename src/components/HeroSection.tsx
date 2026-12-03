import { motion } from "motion/react";
import { ArrowDownRight, Download, Maximize2 } from "lucide-react";
import { ASSETS, PROJECT_METRICS, buildWhatsAppUrl } from "../data/projectData";

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

interface HeroSectionProps {
  onInspectImage?: (
    src: string,
    title: string,
    caption: string,
    downloadName?: string
  ) => void;
}

export function HeroSection({ onInspectImage }: HeroSectionProps) {
  const whatsappHeroUrl = buildWhatsAppUrl(
    "Namaste, I am interested in Vinayak Sadanika (2 & 3 BHK) at Sahakar Nagar, Pune. Please share availability and site visit details."
  );

  const handleOpenElevation = () => {
    onInspectImage?.(
      ASSETS.exteriorHero,
      "Vinayak Sadanika — Front Elevation",
      "Seven-storey boutique residence in natural granite, textured stone, and panoramic toughened glass · Sahakar Nagar, Pune",
      "Vinayak_Sadanika_Front_Elevation.jpg"
    );
  };

  return (
    <>
      {/* First Page Hero: Pure White Seamless Full-Bleed Architectural Split */}
      <section
        id="home"
        aria-label="Vinayak Sadanika"
        className="relative bg-white text-ink pt-16 md:pt-[72px] overflow-hidden lg:min-h-[760px] xl:min-h-[820px] flex flex-col justify-between"
      >
        {/* Desktop Full-Bleed Right Architectural Canvas (Blends seamlessly into pure white left & top) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-16 md:top-[72px] right-0 bottom-0 w-[45%] xl:w-[42%] overflow-hidden pointer-events-none select-none"
        >
          <motion.img
            src={ASSETS.exteriorHero}
            alt=""
            referrerPolicy="no-referrer"
            initial={{ scale: 1.04, opacity: 0 }}
            animate={{ scale: 1.0, opacity: 1 }}
            transition={{ duration: 1.25, ease: HERO_EASE }}
            className="h-full w-full object-cover object-[50%_12%] will-change-transform"
          />
          {/* Seamless multi-stop white feathering so building emerges naturally out of white page */}
          <div className="absolute inset-0 hero-feather-left" />
          <div className="absolute inset-0 hero-feather-top" />
          <div className="absolute inset-0 hero-feather-bottom" />
        </div>

        {/* Interactive Minimal Elevation Inspect Trigger (Desktop bottom-right corner) */}
        <div className="hidden lg:flex absolute bottom-6 right-6 z-20 items-center gap-2">
          <button
            type="button"
            onClick={handleOpenElevation}
            className="inline-flex items-center gap-2 bg-obsidian/80 backdrop-blur-sm border border-white/15 px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-white hover:bg-orange-primary hover:border-orange-primary transition-colors cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5 text-orange-bright" aria-hidden="true" />
            Inspect Elevation
          </button>
        </div>

        {/* Main Editorial Content Container */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 pt-10 pb-10 lg:py-20 xl:py-24 my-auto">
          <div className="max-w-[580px] lg:max-w-[540px] xl:max-w-[580px]">
            {/* Top Brand & Location Metadata Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: HERO_EASE, delay: 0.05 }}
              className="flex flex-wrap items-center gap-3 pb-5 mb-7 border-b border-hairline"
            >
              <img
                src={ASSETS.brandEmblem}
                alt="Shree Vinayak Constructions emblem"
                referrerPolicy="no-referrer"
                className="h-7 w-7 object-contain"
              />
              <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-orange-primary font-bold">
                Shree Vinayak Constructions
              </span>
              <span className="text-hairline" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted">
                Sahakar Nagar, Pune
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.1 }}
              className="font-mono text-xs tracking-[0.18em] uppercase text-orange-primary font-bold mb-4"
            >
              2 &amp; 3 BHK Boutique Residences · Opposite Aranyeshwar Mandir
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: HERO_EASE, delay: 0.16 }}
              className="font-display text-5xl sm:text-6xl lg:text-[5.15rem] font-semibold leading-[0.96] tracking-tight text-ink [text-wrap:balance]"
            >
              Vinayak{" "}
              <span className="block italic text-orange-primary mt-1">
                Sadanika
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: HERO_EASE, delay: 0.25 }}
              className="mt-6 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-md [text-wrap:pretty]"
            >
              Seven storeys of quiet exclusivity with only two residences per
              floor — crafted in natural granite, seasoned teakwood, and
              panoramic toughened glass.
            </motion.p>

            {/* Sharp Hairline Residence Ledger */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.32 }}
              className="mt-9 border-t border-b border-hairline py-5 grid grid-cols-2 gap-6 max-w-md bg-white/75 lg:bg-transparent backdrop-blur-[2px] lg:backdrop-blur-none"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-primary font-bold block">
                  2 BHK Signature
                </span>
                <span className="mt-1 block font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                  991.15{" "}
                  <span className="text-sm font-sans font-normal text-ink-muted">
                    sq.ft.
                  </span>
                </span>
              </div>
              <div className="border-l border-hairline pl-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-primary font-bold block">
                  3 BHK Grand
                </span>
                <span className="mt-1 block font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                  1,445.60{" "}
                  <span className="text-sm font-sans font-normal text-ink-muted">
                    sq.ft.
                  </span>
                </span>
              </div>
            </motion.div>

            {/* Primary Hero Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: HERO_EASE, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#plans"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-orange-primary px-7 py-3 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-obsidian transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-primary focus-visible:outline-offset-2"
              >
                Explore Floor Plans
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center bg-whatsapp px-6 py-3 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-whatsapp-deep transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-primary focus-visible:outline-offset-2"
              >
                WhatsApp
              </a>
              <a
                href={ASSETS.brochurePdf}
                download="Vinayak_Sadanika_Brochure.pdf"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-ink/25 bg-white px-5 py-3 text-xs uppercase tracking-[0.12em] font-bold text-ink hover:border-orange-primary hover:text-orange-primary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-primary focus-visible:outline-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Brochure PDF
              </a>
            </motion.div>
          </div>
        </div>

        {/* Mobile/Tablet Seamless Full-Bleed Architectural Strip (No borders or pasted boxes) */}
        <div className="lg:hidden relative w-full h-[420px] sm:h-[500px] overflow-hidden mt-2">
          <img
            src={ASSETS.exteriorHero}
            alt="Vinayak Sadanika seven-storey residential tower exterior artist visualisation"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_15%]"
          />
          <div aria-hidden="true" className="absolute inset-0 hero-feather-top" />
          <div aria-hidden="true" className="absolute inset-0 hero-feather-bottom" />
          <button
            type="button"
            onClick={handleOpenElevation}
            className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 bg-obsidian/85 border border-white/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-white cursor-pointer"
          >
            <Maximize2 className="h-3 w-3 text-orange-bright" aria-hidden="true" />
            Zoom Elevation
          </button>
        </div>
      </section>

      {/* Deep Obsidian Architectural Ledger Bar */}
      <section
        aria-label="Project highlights"
        className="bg-obsidian text-white border-t border-slate-warm"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {PROJECT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: HERO_EASE }}
              className="py-8 md:py-10 px-4 md:px-8 first:pl-0 last:pr-0 text-center md:text-left"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-orange-bright tabular-nums leading-none">
                {metric.value}
              </div>
              <div className="mt-2.5 font-mono text-[11px] tracking-[0.14em] uppercase text-white/70">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
