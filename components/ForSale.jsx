"use client";

import { useState, useMemo } from "react";
import data from "@/data/forSale.json";

const TYPES = ["All", "HDB", "EC", "Condo", "Landed"];
const PRICE_BANDS = [
  { label: "All prices", min: 0, max: Infinity },
  { label: "< $1M", min: 0, max: 1_000_000 },
  { label: "$1M – $2M", min: 1_000_000, max: 2_000_000 },
  { label: "$2M – $4M", min: 2_000_000, max: 4_000_000 },
  { label: "$4M+", min: 4_000_000, max: Infinity }
];

function fmt(n) {
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(n >= 10_000_000 ? 1 : 2) + "M";
  if (n >= 1000) return "$" + Math.round(n / 1000) + "K";
  return "$" + n.toLocaleString("en-SG");
}

function Gallery({ images, alt }) {
  const [i, setI] = useState(0);
  return (
    <div className="relative h-56 overflow-hidden">
      <img
        src={images[i]}
        alt={alt}
        className="w-full h-full object-cover transition duration-500"
        loading="lazy"
      />
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); setI((v) => (v - 1 + images.length) % images.length); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white text-sm backdrop-blur"
            aria-label="Previous"
          >‹</button>
          <button
            onClick={(e) => { e.stopPropagation(); setI((v) => (v + 1) % images.length); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white text-sm backdrop-blur"
            aria-label="Next"
          >›</button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`block w-1.5 h-1.5 rounded-full ${idx === i ? "bg-gold-400" : "bg-white/40"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ForSale() {
  const [type, setType] = useState("All");
  const [band, setBand] = useState(0);

  const filtered = useMemo(() => {
    const b = PRICE_BANDS[band];
    return data.forSale.filter((p) => {
      const tOK = type === "All" || p.type === type;
      const pOK = p.price >= b.min && p.price < b.max;
      return tOK && pOK;
    });
  }, [type, band]);

  return (
    <section id="for-sale" className="relative py-20 md:py-28 bg-slate-950/40">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="section-eyebrow">For Sale · Resale Listings</span>
            <h2 className="section-title">Current listings I represent</h2>
            <div className="divider-gold mt-4" />
            <p className="text-slate-400 mt-4 max-w-xl">
              Hand-picked resale stock — HDB, EC, Condo and Landed. Tap a card to view full details
              and arrange a private viewing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`tab-btn ${type === t ? "active" : ""}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Price:</span>
          <div className="flex flex-wrap gap-2">
            {PRICE_BANDS.map((b, i) => (
              <button
                key={b.label}
                onClick={() => setBand(i)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                  band === i
                    ? "bg-white/10 border-gold-400/50 text-gold-300"
                    : "bg-white/[0.03] border-white/10 text-slate-400 hover:border-white/30"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, idx) => (
            <article
              key={p.id}
              className="card-surface overflow-hidden flex flex-col"
              style={{ animation: `fade-up 0.5s ${idx * 60}ms ease-out both` }}
            >
              <Gallery images={p.images} alt={p.name} />
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-white text-lg leading-tight">{p.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{p.address} · D{p.district}</p>
                  </div>
                  <span className="badge badge-gold">{p.type}</span>
                </div>

                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-2xl font-bold gold-text">{fmt(p.price)}</span>
                  <span className="text-xs text-slate-500">· {fmt(p.psf)} psf</span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                    <div className="text-white font-bold">{p.beds}</div>
                    <div className="text-slate-500 text-[10px]">Beds</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                    <div className="text-white font-bold">{p.baths}</div>
                    <div className="text-slate-500 text-[10px]">Baths</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                    <div className="text-white font-bold">{p.sqft.toLocaleString()}</div>
                    <div className="text-slate-500 text-[10px]">Sqft</div>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400 leading-relaxed">{p.description}</p>

                <div className="mt-auto pt-5 flex gap-2">
                  <a
                    href={`https://wa.me/6591234567?text=${encodeURIComponent(
                      `Hi Adrian, I'd like to view ${p.name} at ${p.address}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-ghost !py-2.5 !text-xs"
                  >
                    Book Viewing
                  </a>
                  <a
                    href={`https://wa.me/6591234567?text=${encodeURIComponent(
                      `Hi Adrian, send me details on ${p.name} (${fmt(p.price)}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-gold !py-2.5 !text-xs"
                  >
                    View Details
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            No listings match your filters. Try widening the price band or contact me for off-market options.
          </div>
        )}
      </div>
    </section>
  );
}