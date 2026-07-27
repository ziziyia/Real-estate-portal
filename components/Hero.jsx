"use client";

import { useState } from "react";

const Icon = ({ name, ...p }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
    map: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    home: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" /></>,
    wallet: <><path d="M20 12V8a2 2 0 0 0-2-2H5a2 2 0 0 1 0-4h13v4" /><path d="M3 6v12a2 2 0 0 0 2 2h15v-4" /><circle cx="17" cy="13" r="1.5" /></>,
    chev: <polyline points="6 9 12 15 18 9" />
  };
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      {paths[name]}
    </svg>
  );
};

export default function Hero() {
  const [intent, setIntent] = useState("Buy");
  const [pType, setPType] = useState("Condo");
  const [price, setPrice] = useState("1.5M – 2.5M");
  const [region, setRegion] = useState("RCR (Rest of Central)");

  const wa = `https://wa.me/6591234567?text=${encodeURIComponent(
    `Hi Adrian, I'd like to enquire about ${intent} a ${pType} in the ${price} range around ${region}.`
  )}`;

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* decorative */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-gold-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />

      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <span className="section-eyebrow">Singapore Real Estate · CEA R061234A</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05]">
              Your Trusted Partner in{" "}
              <span className="gold-text">Singapore Real Estate</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
              HDB resale, private condos and new launches — guided by clear numbers, transparent advice,
              and 11 years of closing transactions across every market cycle.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Book a Free Consultation
              </a>
              <a href="#new-launches" className="btn-ghost">
                Browse New Launches
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 max-w-md gap-6">
              <div>
                <div className="font-display text-3xl font-bold gold-text">11+</div>
                <div className="text-xs text-slate-400 mt-1">Years experience</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold gold-text">482</div>
                <div className="text-xs text-slate-400 mt-1">Closed deals</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold gold-text">4.9★</div>
                <div className="text-xs text-slate-400 mt-1">217 reviews</div>
              </div>
            </div>
          </div>

          {/* Search bar */}
          <div className="lg:col-span-5 animate-fade-up [animation-delay:120ms]">
            <div className="card-surface p-6 md:p-7 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gold-500/10 blur-3xl" />
              <div className="flex items-center gap-2 mb-1">
                <Icon name="search" className="text-gold-400" />
                <h3 className="font-display font-semibold text-lg">Find your next property</h3>
              </div>
              <p className="text-sm text-slate-400 mb-5">Tell me what you're after — I'll send curated matches.</p>

              <div className="space-y-4">
                {/* Buy / Rent */}
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Intent</label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
                    {["Buy", "Rent"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setIntent(opt)}
                        className={`py-2 rounded-lg text-sm font-semibold transition ${
                          intent === opt
                            ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950 shadow"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Property type */}
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-2 block flex items-center gap-1.5">
                    <Icon name="home" width="12" height="12" /> Property Type
                  </label>
                  <div className="relative">
                    <select
                      value={pType}
                      onChange={(e) => setPType(e.target.value)}
                      className="input-dark appearance-none pr-10 cursor-pointer"
                    >
                      <option>HDB</option>
                      <option>EC</option>
                      <option>Condo</option>
                      <option>Landed</option>
                    </select>
                    <Icon name="chev" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-2 block flex items-center gap-1.5">
                    <Icon name="wallet" width="12" height="12" /> Price Range
                  </label>
                  <select
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="input-dark appearance-none pr-10 cursor-pointer"
                  >
                    <option>Under $800K</option>
                    <option>$800K – $1.2M</option>
                    <option>$1.2M – $1.5M</option>
                    <option>$1.5M – $2.5M</option>
                    <option>$2.5M – $5M</option>
                    <option>$5M+</option>
                  </select>
                </div>

                {/* Region */}
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-2 block flex items-center gap-1.5">
                    <Icon name="map" width="12" height="12" /> Location / Region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="input-dark appearance-none pr-10 cursor-pointer"
                  >
                    <option>CCR (Core Central)</option>
                    <option>RCR (Rest of Central)</option>
                    <option>OCR (Outside Central)</option>
                    <option>East (D15–D18)</option>
                    <option>West (D22–D24)</option>
                    <option>North (D25–D28)</option>
                    <option>North-East (D13, D19, D20)</option>
                  </select>
                </div>

                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full !py-3.5 mt-2"
                >
                  Send My Matches
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}