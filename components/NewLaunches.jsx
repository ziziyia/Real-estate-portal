"use client";

import { useState, useMemo } from "react";
import data from "@/data/newLaunches.json";

const REGIONS = ["All", "CCR", "RCR", "OCR"];
const REGION_DESC = {
  CCR: "Core Central — D01–D04, D06, D07, D09, D10, D11",
  RCR: "Rest of Central — D05, D08, D12–D15",
  OCR: "Outside Central — D16–D28"
};

const statusBadge = (status) =>
  status === "Selling Fast"
    ? "badge badge-red"
    : status === "Preview Soon"
    ? "badge badge-blue"
    : "badge badge-slate";

function formatPrice(n) {
  return "$" + n.toLocaleString("en-SG");
}

export default function NewLaunches() {
  const [region, setRegion] = useState("All");
  const [district, setDistrict] = useState("All");
  const [active, setActive] = useState(null);

  const districts = useMemo(() => {
    const all = data.newLaunches.map((p) => p.district);
    return ["All", ...Array.from(new Set(all)).sort((a, b) => a - b)];
  }, []);

  const filtered = useMemo(() => {
    return data.newLaunches.filter((p) => {
      const rOK = region === "All" || p.region === region;
      const dOK = district === "All" || String(p.district) === String(district);
      return rOK && dOK;
    });
  }, [region, district]);

  return (
    <section id="new-launches" className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="section-eyebrow">New Launches</span>
            <h2 className="section-title">Curated new launch projects</h2>
            <div className="divider-gold mt-4" />
            <p className="text-slate-400 mt-4 max-w-xl">
              Filter by region and district. Cards show project name, developer, indicative PSF,
              tenure and status — everything you need at a glance before requesting the brochure.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {REGIONS.map((r) => (
              <button
                key={r}
                onClick={() => {
                  setRegion(r);
                  setDistrict("All");
                }}
                className={`tab-btn ${region === r ? "active" : ""}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">District:</span>
          <div className="flex flex-wrap gap-2">
            {districts.map((d) => (
              <button
                key={d}
                onClick={() => setDistrict(String(d))}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                  String(district) === String(d)
                    ? "bg-white/10 border-gold-400/50 text-gold-300"
                    : "bg-white/[0.03] border-white/10 text-slate-400 hover:border-white/30"
                }`}
              >
                {d === "All" ? "All" : `D${d}`}
              </button>
            ))}
          </div>
        </div>

        {region !== "All" && (
          <div className="mb-6 text-xs text-slate-500">
            {REGION_DESC[region]}
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p, idx) => (
            <article
              key={p.id}
              className="card-surface overflow-hidden flex flex-col group"
              style={{ animation: `fade-up 0.5s ${idx * 60}ms ease-out both` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={statusBadge(p.status)}>{p.status}</span>
                  <span className="badge badge-slate">{p.region}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-display font-bold text-white text-lg leading-tight drop-shadow">{p.name}</h3>
                  <p className="text-xs text-slate-300 mt-0.5">{p.developer}</p>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                  <div>
                    <div className="text-slate-500">District</div>
                    <div className="text-white font-semibold">D{p.district}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Indicative PSF</div>
                    <div className="text-white font-semibold">{formatPrice(p.indicativePSF)}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Estimated TOP</div>
                    <div className="text-white font-semibold">{p.estimatedTOP}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Tenure</div>
                    <div className="text-white font-semibold text-[11px]">{p.tenure}</div>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-1.5 mb-4">
                  {p.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="text-[10px] px-2 py-1 rounded bg-white/[0.04] border border-white/10 text-slate-300">
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex gap-2">
                  <button
                    onClick={() => setActive(p)}
                    className="flex-1 btn-ghost !py-2 !text-xs"
                  >
                    Download Brochure
                  </button>
                  <a
                    href={`https://wa.me/6591234567?text=${encodeURIComponent(
                      `Hi Adrian, I'd like to enquire about ${p.name} by ${p.developer}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-gold !py-2 !text-xs"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">No projects match your filters.</div>
        )}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="bg-slate-900 border border-white/10 rounded-2xl max-w-lg w-full p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-bold">{active.name}</h3>
            <p className="text-sm text-slate-400 mt-1">{active.developer} · District {active.district}</p>
            <p className="mt-5 text-sm text-slate-300">
              Your brochure download will start in a moment. For immediate viewing and pricing,
              tap Enquire and I'll WhatsApp you the latest unit availability.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={`https://wa.me/6591234567?text=${encodeURIComponent(
                  `Hi Adrian, please send the ${active.name} brochure.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex-1"
              >
                Get Brochure via WhatsApp
              </a>
              <button onClick={() => setActive(null)} className="btn-ghost">Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}