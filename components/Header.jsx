"use client";

import { useState, useEffect } from "react";
import agent from "@/data/agent.json";

const IconMenu = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const IconX = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const NAV = [
  { label: "Home", href: "#home" },
  { label: "New Launches", href: "#new-launches" },
  { label: "For Sale", href: "#for-sale" },
  { label: "Calculators", href: "#calculators" },
  { label: "SG Guide", href: "#guide" },
  { label: "About Me", href: "#about" },
  { label: "Contact", href: "#contact" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = `https://wa.me/6591234567?text=${encodeURIComponent("Hi Adrian, I'd like to book a free consultation.")}`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-slate-950/80 border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center font-display font-black text-slate-950 text-lg shadow-glow">
            A
            <span className="absolute inset-0 rounded-xl ring-1 ring-white/20 group-hover:ring-white/40 transition" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-white text-sm md:text-base tracking-tight">{agent.name}</div>
            <div className="text-[10px] md:text-[11px] text-slate-400 uppercase tracking-[0.2em]">{agent.title}</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition"
            >
              <span className="relative z-10">{item.label}</span>
              <span className="absolute inset-0 rounded-lg bg-white/0 hover:bg-white/[0.04] transition" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-gold !py-2.5 !px-5">
            Book a Consultation
          </a>
        </div>

        <button
          className="lg:hidden p-2 rounded-lg text-white bg-white/5 border border-white/10"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <IconX /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-slate-900/95 backdrop-blur-xl border-t border-white/5">
          <div className="container-x py-5 flex flex-col gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 text-base text-slate-200 hover:text-gold-400 hover:bg-white/[0.03] rounded-lg transition"
              >
                {item.label}
              </a>
            ))}
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-gold mt-3 w-full">
              Book a Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}