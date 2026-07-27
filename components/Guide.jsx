"use client";

import { useState } from "react";

const TABS = ["HDB Rules", "Private / Condo", "Legal Process"];

/* ============================================================
 * HDB RULES
 * ============================================================ */
const HDB_DATA = [
  {
    title: "Minimum Occupation Period (MOP)",
    icon: "🕒",
    body:
      "After collecting keys, owners must occupy the flat for 5 years before they can sell or rent out the entire unit. Resale is allowed during MOP only to immediate family members (with HDB approval)."
  },
  {
    title: "CPF Usage Limits",
    icon: "💰",
    body:
      "You can use CPF OA funds for the downpayment and monthly mortgage, but it's subject to the Valuation Limit (VL) at the time of purchase. Excess monthly income accrued in your OA is refunded with 2.5% accrued interest after property sale."
  },
  {
    title: "Income Ceiling",
    icon: "📊",
    body:
      "New BTO applicants: $14,000 combined household monthly income (varies by flat type & scheme). Resale HDB has no income ceiling. Enhanced CPF Housing Grant up to $120,000 for first-time families on BTO."
  },
  {
    title: "HFE Letter Process",
    icon: "📝",
    body:
      "The HDB Flat Eligibility (HFE) Letter replaced the previous HDB Loan Eligibility (HLE) letter in May 2023. One consolidated letter confirms your eligibility to buy a new or resale flat, including grants and HDB loan eligibility. Apply via HDB MyInfo — typically issued in 1–2 weeks."
  },
  {
    title: "Single Singapore Citizen Scheme",
    icon: "👤",
    body:
      "Singles aged 35+ can buy a 2-room Flexi BTO directly. For resale, singles 21+ can buy a 5-room or smaller flat (with restrictions under the Single Singapore Citizen Joint Selection Scheme for new launches). Income ceiling $7,000 for singles on BTO."
  },
  {
    title: "Essential vs Non-Essential Occupations",
    icon: "🔑",
    body:
      "Public Scheme (at least one SC applicant owning ≥1 Singapore citizen). Non-Citizen Spouse Scheme, Single Scheme, and Joint Singles Scheme each have nuanced conditions — verify before applying."
  }
];

/* ============================================================
 * PRIVATE / CONDO RULES
 * ============================================================ */
const PRIVATE_DATA = [
  {
    title: "Decoupling",
    icon: "⚖️",
    body:
      "Buying a property jointly with your spouse? You can 'decouple' by transferring one share to each spouse, then having one spouse buy out the other's share. This restarts the ABSD counter for the buying spouse — effectively avoiding the 20–30% second-property ABSD."
  },
  {
    title: "Seller's Stamp Duty (SSD) Timeline",
    icon: "⏱️",
    body:
      "If you sell a private property within 3 years of purchase, SSD applies: 12% (year 1), 8% (year 2), 4% (year 3). After 3 years, no SSD. Buyer's intent matters — exemptions exist for married couples buying a matrimonial home with proceeds from a previous sale."
  },
  {
    title: "EC Eligibility",
    icon: "🏢",
    body:
      "Executive Condominiums (ECs) are hybrid public-private. Buyers must be SC, with household income ≤$16,000. After 5-year MOP, ECs can be sold to SC/PR only. After 10 years, ECs are fully privatised and sold to foreigners too."
  },
  {
    title: "Foreigners Buying Residential",
    icon: "🌏",
    body:
      "Foreigners can buy most private condos and landed homes with approval under the Residential Property Act. ABSD is 60% on any residential purchase. Restriction: landed housing in core districts (D1–D11) is generally off-limits to foreigners."
  },
  {
    title: "Freehold vs Leasehold",
    icon: "📜",
    body:
      "Freehold properties hold value better over decades but command ~20–30% premium. 99-year leasehold depreciates as remaining tenure shrinks. New launches under 60-year remaining lease may face tighter financing."
  },
  {
    title: "MCST & Management Fees",
    icon: "🛠️",
    body:
      "Condominiums are managed by a Management Corporation Strata Title (MCST). Management fees typically $300–$700/month for mid-size condos, more for luxury. Sinking funds for major works. Always review the management accounts before buying."
  }
];

/* ============================================================
 * LEGAL PROCESS
 * ============================================================ */
const LEGAL_STEPS = [
  {
    step: "01",
    title: "Engage a real estate agent",
    detail: "Sign the Estate Agent's Agreement (typically 3 months exclusivity, negotiable). Verify agent's CEA registration before committing.",
    timeline: "Day 1"
  },
  {
    step: "02",
    title: "Option to Purchase (OTP)",
    detail: "Buyer pays the Option Fee (typically 1% of price) to secure the property. OTP is non-refundable but grants 14 days (private) or 21 days (HDB) to decide.",
    timeline: "Day 1–3"
  },
  {
    step: "03",
    title: "Exercise Option & pay Exercise Fee",
    detail: "Buyer exercises the OTP within the validity period, paying an Exercise Fee (typically 4% private / 1% HDB less the Option Fee already paid).",
    timeline: "Within 14–21 days"
  },
  {
    step: "04",
    title: "Engage a conveyancing lawyer",
    detail: "Lawyer conducts title search, prepares the Sale & Purchase Agreement (S&PA) or exercises the HDB resale completion. Fees typically $2,500–$3,500 private; ~$300 HDB.",
    timeline: "Week 1"
  },
  {
    step: "05",
    title: "Loan in-principle & valuation",
    detail: "Bank issues Letter of Offer, conducts valuation. Buyer accepts loan terms. CPF OA usage forms (if applicable) submitted via lawyer.",
    timeline: "Week 2–4"
  },
  {
    step: "06",
    title: "Legal completion",
    detail: "Balance payment (cash + CPF + loan) disbursed at completion. Title transferred, keys handed over. Property is now yours.",
    timeline: "Week 6–10"
  }
];

const CONVEYANCING_FEES = [
  { type: "Private resale (≤ $1.5M)", fee: "$2,500 – $3,000" },
  { type: "Private resale ($1.5M – $3M)", fee: "$3,000 – $4,000" },
  { type: "Private resale (> $3M)", fee: "$4,000 – $6,000+" },
  { type: "HDB resale", fee: "$300 – $500 (HDB flat)" },
  { type: "New launch (sub-sale)", fee: "$2,000 – $3,500" }
];

function CardGrid({ items }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((it) => (
        <div key={it.title} className="card-surface p-6">
          <div className="text-3xl mb-3">{it.icon}</div>
          <h4 className="font-display font-bold text-white text-lg mb-2 leading-tight">{it.title}</h4>
          <p className="text-sm text-slate-400 leading-relaxed">{it.body}</p>
        </div>
      ))}
    </div>
  );
}

function LegalView() {
  return (
    <div className="space-y-10">
      <div className="relative">
        <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400/60 via-white/10 to-transparent hidden md:block" />
        <div className="space-y-6">
          {LEGAL_STEPS.map((s) => (
            <div key={s.step} className="flex gap-5 md:gap-7 items-start">
              <div className="relative shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950 font-display font-black flex items-center justify-center shadow-glow">
                {s.step}
              </div>
              <div className="card-surface flex-1 p-5 md:p-6">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h4 className="font-display font-bold text-white text-lg leading-tight">{s.title}</h4>
                  <span className="badge badge-gold shrink-0">{s.timeline}</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{s.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-4 text-white">Estimated Conveyancing Fees</h3>
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/[0.03] border-b border-white/10">
              <tr>
                <th className="text-left px-5 py-3 text-slate-400 font-semibold">Transaction Type</th>
                <th className="text-right px-5 py-3 text-slate-400 font-semibold">Indicative Fees</th>
              </tr>
            </thead>
            <tbody>
              {CONVEYANCING_FEES.map((row) => (
                <tr key={row.type} className="border-b border-white/5 last:border-0">
                  <td className="px-5 py-3 text-slate-200">{row.type}</td>
                  <td className="px-5 py-3 text-right gold-text font-display font-bold">{row.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500 mt-3">
          Figures are indicative and exclude disbursements, GST and complex transactions.
        </p>
      </div>
    </div>
  );
}

export default function Guide() {
  const [tab, setTab] = useState(0);

  return (
    <section id="guide" className="relative py-20 md:py-28 bg-slate-950/40">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-eyebrow">SG Real Estate Guide</span>
          <h2 className="section-title">The rules of the game, simplified</h2>
          <div className="divider-gold mx-auto mt-4" />
          <p className="text-slate-400 mt-4">
            Quick-reference guides for HDB, private property and the legal buying process.
            Bookmark and revisit before every transaction.
          </p>
        </div>

        <div className="card-surface p-3 md:p-5">
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {TABS.map((t, i) => (
              <button
                key={t}
                onClick={() => setTab(i)}
                className={`tab-btn ${tab === i ? "active" : ""}`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="px-1 md:px-4">
            {tab === 0 && <CardGrid items={HDB_DATA} />}
            {tab === 1 && <CardGrid items={PRIVATE_DATA} />}
            {tab === 2 && <LegalView />}
          </div>
        </div>
      </div>
    </section>
  );
}