import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Copy, Check, Download, ExternalLink } from "lucide-react";
import {
  ASSETS,
  CONTACT,
  type UnitKey,
  buildWhatsAppUrl,
} from "../data/projectData";

interface VisitAndFooterSectionProps {
  selectedUnit: UnitKey;
  onSelectUnit: (unit: UnitKey) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function VisitAndFooterSection({
  selectedUnit,
  onSelectUnit,
}: VisitAndFooterSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDay, setPreferredDay] = useState("This Weekend");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const unitLabel =
    selectedUnit === "2bhk"
      ? "2 BHK Signature Residence (991.15 sq.ft.)"
      : "3 BHK Grand Residence (1,445.60 sq.ft.)";

  const directWhatsappUrl = buildWhatsAppUrl(
    `Namaste, I am interested in Vinayak Sadanika (${
      selectedUnit === "2bhk" ? "2 BHK Signature" : "3 BHK Grand"
    }) at Sahakar Nagar, Pune. Please share availability and site visit details.`
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }

    setErrorMsg("");
    const formattedMessage = [
      "Namaste, I would like to book a site visit for Vinayak Sadanika.",
      "",
      `Name: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      `Preferred unit: ${unitLabel}`,
      `Preferred day: ${preferredDay}`,
      `Notes: ${notes.trim() || "—"}`,
    ].join("\n");

    setSubmittedMessage(formattedMessage);
  };

  const handleCopyDetails = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted context; user still has WhatsApp link
    }
  };

  return (
    <>
      {/* 06. Site Visit */}
      <section
        id="visit"
        className="py-16 md:py-24 px-4 sm:px-6 bg-obsidian text-white pb-24 md:pb-24 overflow-hidden"
      >
        <div className="mx-auto max-w-[1240px]">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10 mb-12 border-b border-white/15 items-end"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-orange-bright font-bold mb-3">
                06 · Private Walkthrough
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                Walk the residences{" "}
                <span className="italic text-orange-bright">with us</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-white/75 leading-relaxed [text-wrap:pretty]">
              Share your preferred configuration and day — our team will confirm a
              private walkthrough at Vinayak Sadanika opposite Aranyeshwar Mandir.
            </p>
          </motion.header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-7"
            >
              <AnimatePresence mode="wait">
                {submittedMessage ? (
                  <motion.div
                    key="submitted-summary"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="border border-orange-primary/40 bg-charcoal p-6 sm:p-8"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="h-6 w-6 text-orange-bright shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                          Visit request ready
                        </h3>
                        <p className="mt-1 text-sm text-white/75">
                          Your details have been formatted below. Tap Continue to
                          WhatsApp to send directly to our site team.
                        </p>
                      </div>
                    </div>

                    <pre className="mt-5 whitespace-pre-wrap font-mono text-xs text-white/90 bg-obsidian border border-white/15 p-4 leading-relaxed">
                      {submittedMessage}
                    </pre>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-whatsapp px-6 py-3 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-whatsapp-deep transition-colors whitespace-nowrap"
                      >
                        Continue to WhatsApp
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDetails}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/25 px-5 py-3 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            Copy Details
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedMessage(null)}
                        className="inline-flex min-h-[48px] items-center justify-center px-4 py-3 text-xs uppercase tracking-[0.12em] text-white/70 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Edit Request
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="visit-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                  >
                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-orange-bright font-bold">
                        Full Name
                      </span>
                      <input
                        type="text"
                        name="fullName"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="min-h-[50px] px-3.5 py-2.5 border border-white/20 bg-charcoal text-white placeholder:text-white/40 focus:border-orange-bright focus:outline-none text-base"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-orange-bright font-bold">
                        Phone Number
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="min-h-[50px] px-3.5 py-2.5 border border-white/20 bg-charcoal text-white placeholder:text-white/40 focus:border-orange-bright focus:outline-none text-base tabular-nums"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-orange-bright font-bold">
                        Preferred Unit
                      </span>
                      <select
                        name="unit"
                        value={selectedUnit}
                        onChange={(e) => onSelectUnit(e.target.value as UnitKey)}
                        className="min-h-[50px] px-3.5 py-2.5 border border-white/20 bg-charcoal text-white focus:border-orange-bright focus:outline-none text-base"
                      >
                        <option value="3bhk">3 BHK Grand Residence (1,445.60 sq.ft.)</option>
                        <option value="2bhk">2 BHK Signature Residence (991.15 sq.ft.)</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-orange-bright font-bold">
                        Preferred Day
                      </span>
                      <select
                        name="day"
                        value={preferredDay}
                        onChange={(e) => setPreferredDay(e.target.value)}
                        className="min-h-[50px] px-3.5 py-2.5 border border-white/20 bg-charcoal text-white focus:border-orange-bright focus:outline-none text-base"
                      >
                        <option value="This Weekend">This Weekend</option>
                        <option value="Weekday Morning">Weekday Morning</option>
                        <option value="Weekday Evening">Weekday Evening</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </label>

                    <label className="sm:col-span-2 flex flex-col gap-2">
                      <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-orange-bright font-bold">
                        Notes (Optional)
                      </span>
                      <textarea
                        name="notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Floor preference, parking queries, or preferred time slot"
                        className="px-3.5 py-2.5 border border-white/20 bg-charcoal text-white placeholder:text-white/40 focus:border-orange-bright focus:outline-none text-base resize-y"
                      />
                    </label>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="sm:col-span-2 text-sm text-orange-bright font-medium"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <div className="sm:col-span-2 pt-2 flex flex-col gap-2">
                      <button
                        type="submit"
                        className="w-full min-h-[52px] bg-orange-primary px-6 py-3 text-xs uppercase tracking-[0.14em] font-bold text-white hover:bg-orange-deep transition-colors cursor-pointer"
                      >
                        Prepare WhatsApp Visit Request
                      </button>
                      <p className="text-xs text-white/55">
                        Formats your visit details for instant confirmation via WhatsApp.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Direct Contact Panel */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
              className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-12 flex flex-col gap-7"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/55 mb-3">
                  Direct Enquiries
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#4cd986] hover:text-white transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href={CONTACT.phoneHref}
                    className="font-display text-2xl sm:text-3xl font-semibold text-orange-bright hover:text-white transition-colors tabular-nums"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-display text-base sm:text-lg lg:text-xl font-medium text-white/90 hover:text-orange-bright transition-colors [overflow-wrap:anywhere]"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15 text-sm text-white/75 leading-relaxed">
                <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-orange-bright font-bold mb-1.5">
                  Site Address
                </p>
                <p>{CONTACT.address}</p>
              </div>

              <div className="pt-2">
                <a
                  href={ASSETS.brochurePdf}
                  download="Vinayak_Sadanika_Brochure.pdf"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-orange-bright/50 px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-bold text-orange-bright hover:bg-orange-primary hover:text-white hover:border-orange-primary transition-colors whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Official Brochure (PDF)
                </a>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Quiet Architectural Footer */}
      <footer className="bg-[#070707] text-white/70 border-t border-white/10 py-8 pb-24 md:pb-8 px-4 sm:px-6">
        <div className="mx-auto max-w-[1240px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <img
              src={ASSETS.brandEmblem}
              alt="Shree Vinayak Constructions emblem"
              referrerPolicy="no-referrer"
              className="h-11 w-11 object-contain bg-white p-1.5"
            />
            <div>
              <strong className="block font-display text-xl font-semibold text-white">
                Vinayak Sadanika
              </strong>
              <span className="text-xs text-white/65">
                Shree Vinayak Constructions · Sahakar Nagar, Pune
              </span>
            </div>
          </div>
          <p className="font-mono text-[11px] tracking-[0.06em] text-white/60">
            Revised PMC Sanction · 13 Oct 2025 · Plot Area 519.58 Sq.M.
          </p>
        </div>
      </footer>

      {/* Compact Mobile Bottom Quick-Action Dock */}
      <div
        aria-label="Mobile quick actions"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 h-14 bg-obsidian/95 backdrop-blur-md border-t border-white/15 grid grid-cols-3"
      >
        <a
          href={CONTACT.phoneHref}
          className="flex items-center justify-center text-xs uppercase tracking-[0.08em] font-bold text-white border-r border-white/15"
        >
          Call
        </a>
        <a
          href={directWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center text-xs uppercase tracking-[0.08em] font-bold bg-whatsapp text-white"
        >
          WhatsApp
        </a>
        <a
          href="#visit"
          className="flex items-center justify-center text-xs uppercase tracking-[0.08em] font-bold bg-orange-primary text-white border-l border-white/15"
        >
          Book Visit
        </a>
      </div>
    </>
  );
}
