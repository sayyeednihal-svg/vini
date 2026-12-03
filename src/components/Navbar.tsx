import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#builder", label: "Builder" },
  { href: "#plans", label: "Residences" },
  { href: "#specs", label: "Specifications" },
  { href: "#location", label: "Location" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-white/95 backdrop-blur-md border-b border-hairline"
          : "bg-white/92 backdrop-blur-sm border-b border-hairline/80"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1240px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          className="font-display text-xl md:text-2xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-primary focus-visible:outline-offset-4"
        >
          Vinayak Sadanika
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-xs uppercase tracking-[0.12em] font-semibold text-ink-secondary hover:text-orange-primary transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-orange-primary after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-orange-primary focus-visible:outline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#visit"
            className="inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-[0.12em] font-bold bg-orange-primary text-white hover:bg-obsidian transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-primary focus-visible:outline-offset-4"
          >
            Book Visit
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-hairline text-ink hover:border-orange-primary transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-hairline bg-white px-4 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-sm uppercase tracking-[0.1em] font-semibold text-ink hover:text-orange-primary border-b border-hairline/70 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex h-12 items-center justify-center bg-orange-primary text-white font-bold text-xs uppercase tracking-[0.12em] hover:bg-obsidian transition-colors"
          >
            Book Site Visit
          </a>
        </nav>
      )}
    </header>
  );
}
