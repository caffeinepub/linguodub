import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5E7EB]"
          : "bg-white"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <button
          type="button"
          className="flex items-center gap-2.5"
          data-ocid="nav.link"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center overflow-hidden">
            <img
              src="/assets/generated/linguo-icon-transparent.dim_64x64.png"
              alt="LinguoDub"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-display font-bold text-[18px] text-[#111827] tracking-tight">
            LinguoDub
          </span>
        </button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-[15px] font-medium text-[#374151] hover:text-[#2563EB] transition-colors"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB] font-medium px-5"
            data-ocid="nav.link"
          >
            Log In
          </Button>
          <Button
            size="sm"
            className="rounded-full bg-[#111827] text-white hover:bg-[#1F2937] font-medium px-5"
            data-ocid="nav.primary_button"
          >
            Sign Up
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-[#374151] hover:bg-[#F9FAFB]"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-[#E5E7EB] overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => {
                    scrollTo(link.href);
                    setMobileOpen(false);
                  }}
                  className="text-left py-2 px-3 rounded-md text-[15px] font-medium text-[#374151] hover:bg-[#F9FAFB]"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-[#E5E7EB]">
                <Button
                  variant="outline"
                  className="w-full rounded-full"
                  data-ocid="nav.link"
                >
                  Log In
                </Button>
                <Button
                  className="w-full rounded-full bg-[#111827] text-white"
                  data-ocid="nav.primary_button"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
