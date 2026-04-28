"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AtSign, Phone } from "lucide-react";

const nav = [
  { href: "#media", label: "Media" },
  { href: "#bar", label: "Bar Service" },
  { href: "#urgency", label: "Urgenza" },
  { href: "#contatti", label: "Contatti" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[90] pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        scrolled
          ? "border-b border-white/15 bg-white/5 shadow-[0_15px_35px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          : "border-b border-transparent bg-white/[0.03] backdrop-blur-2xl"
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:min-h-[4.25rem] sm:px-6 lg:gap-8">
        <Link
          href="/"
          className="relative z-[92] mr-3 flex w-[188px] shrink-0 items-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-white sm:w-[214px] lg:mr-8 lg:w-[236px]"
          onClick={() => setMenuOpen(false)}
        >
          PIERLUIGI CIULLO
        </Link>

        <nav
          className="relative z-[91] hidden min-w-0 flex-1 items-center justify-center gap-x-2 overflow-x-auto px-2 lg:flex lg:gap-x-3 xl:gap-x-4"
          aria-label="Navigazione principale"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-transparent px-3 py-1.5 text-xs font-medium tracking-wide text-white/80 transition hover:border-cyan-300/50 hover:bg-white/10 hover:text-white xl:text-sm"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <a
              href="tel:+393913302558"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white/90 transition hover:border-cyan-300/60 hover:text-cyan-200"
            >
              <Phone size={16} />
            </a>
            <a
              href="https://instagram.com/pierluigiciulloo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white/90 transition hover:border-cyan-300/60 hover:text-cyan-200"
            >
              <AtSign size={16} />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-full rounded-full bg-white transition ${
                  menuOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-full rounded-full bg-white transition ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 block h-0.5 w-full rounded-full bg-white transition ${
                  menuOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 z-[89] lg:hidden ${
          menuOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
        style={{
          top: "calc(4rem + env(safe-area-inset-top, 0px))",
        }}
      >
        <button
          type="button"
          aria-label="Chiudi menu"
          className={`absolute inset-0 bg-black/55 backdrop-blur-sm transition-opacity ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute inset-x-0 top-0 max-h-[calc(100dvh-4rem-env(safe-area-inset-top,0px))] overflow-y-auto rounded-b-3xl border-b border-white/20 bg-black/80 px-4 py-6 text-white shadow-2xl backdrop-blur-2xl transition-transform duration-300 ${
            menuOpen ? "translate-y-0" : "-translate-y-4 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 font-sans text-base font-medium text-white transition hover:bg-white/10"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+393913302558"
              className="mt-4 inline-flex items-center justify-center rounded-2xl border border-[#D4AF37]/60 bg-[#D4AF37] py-3.5 font-semibold text-black shadow-[0_0_15px_#D4AF37]"
              onClick={() => setMenuOpen(false)}
            >
              Chiama +39 391 330 2558
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
