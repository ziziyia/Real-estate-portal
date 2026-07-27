"use client";

import { useState, useMemo, useEffect } from "react";
import xValueData from "@/data/xValue.json";

const TABS = [
  "ABSD + BSD",
  "Affordability & Loan",
  "Buyer Budget Matrix",
  "Mortgage Repayment",
  "Seller Cash Proceeds",
  "X-Value Estimator"
];

const CATEGORY = ["Buyer Tools", "Buyer Tools", "Buyer Tools", "Buyer Tools", "Seller Tools", "Market Insights"];

/* ---------- Helpers ---------- */
function fmt(n) {
  if (!isFinite(n)) return "—";
  return "$" + Math.round(n).toLocaleString("en-SG");
}
function fmtK(n) {
  if (!isFinite(n) || n === 0) return "—";
  if (Math.abs(n) >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  return "$" + Math.round(n / 1000) + "K";
}
function fmtM(n) {
  if (!isFinite(n)) return "—";
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  return "$" + Math.round(n / 1000) + "K";
}
function pct(x) {
  return (x * 100).toFixed(1) + "%";
}

/* ---------- BSD tiers (Singapore, residential, non-remission) ---------- */
function calcBSD(price) {
  const tiers = [
    [180_000, 0.01],
    [180_000, 0.02],
    [640_000, 0.03],
    [500_000, 0.04],
    [1_500_000, 0.05]
  ];
  let remaining = price;
  let total = 0;
  for (const [cap, rate] of tiers) {
    const take = Math.min(remaining, cap);
    total += take * rate;
    remaining -= take;
    if (remaining <= 0) break;
  }
  if (remaining > 0) total += remaining * 0.06;
  return total;
}

/* ---------- ABSD rates ---------- */
const ABSD_TABLE = {
  SC:        { 1: 0.00, 2: 0.20, 3: 0.30 },
  PR:        { 1: 0.05, 2: 0.30, 3: 0.30 },
  Foreigner: { 1: 0.60, 2: 0.60, 3: 0.60 }
};

function Row({ label, value, sub, bold, accent }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className={`text-sm ${bold ? "text-white font-bold" : accent ? "text-gold-300 font-semibold" : "text-slate-300"}`}>{label}</div>
        {sub && <div className="text-[11px] text-slate-500 mt-0.5">{sub}</div>}
      </div>
      <div className={`font-display calc-output text-right ${bold ? "text-2xl text-white font-bold" : accent ? "text-base gold-text font-bold" : "text-base text-slate-200"}`}>
        {value}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, suffix, min = 0, step = 100, hint }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">{label}</label>
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Math.max(min, Number(e.target.value) || 0))}
          min={min}
          step={step}
          className="input-dark pr-14 calc-output"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs">{suffix}</span>
      </div>
      {hint && <div className="text-[11px] text-slate-500 mt-1">{hint}</div>}
    </div>
  );
}

/* ============================================================
 * TOOL 1 — ABSD + BSD CALCULATOR
 * ============================================================ */
function AbsdBsdCalc() {
  const [citizen, setCitizen] = useState("SC");
  const [count, setCount] = useState(1);
  const [price, setPrice] = useState(1800000);

  const result = useMemo(() => {
    const bsd = calcBSD(price);
    const absdKey = citizen === "Foreigner" ? "Foreigner" : citizen;
    const absdRate = ABSD_TABLE[absdKey][count] ?? 0.30;
    const absd = price * absdRate;
    return { bsd, absd, absdRate, total: bsd + absd };
  }, [citizen, count, price]);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Citizenship</label>
          <div className="grid grid-cols-3 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
            {["SC", "PR", "Foreigner"].map((c) => (
              <button
                key={c}
                onClick={() => setCitizen(c)}
                className={`py-2 rounded-lg text-sm font-semibold transition ${
                  citizen === c ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >{c}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Property Count</label>
          <div className="grid grid-cols-3 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={`py-2 rounded-lg text-sm font-semibold transition ${
                  count === n ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >{n === 3 ? "3rd+" : `${n}${n === 1 ? "st" : "nd"}`}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Purchase Price</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
            <input
              type="number"
              value={price}
              step={50000}
              min={100000}
              onChange={(e) => setPrice(Math.max(0, Number(e.target.value) || 0))}
              className="input-dark pl-7 calc-output"
            />
          </div>
          <input
            type="range"
            min={300000}
            max={10000000}
            step={50000}
            value={Math.min(price, 10000000)}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full mt-3 accent-gold-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>$300K</span><span>$10M</span>
          </div>
        </div>
      </div>

      <div className="card-surface p-6 md:p-7">
        <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">Estimated Tax</div>
        <div className="font-display text-4xl md:text-5xl font-bold gold-text calc-output">
          {fmt(result.total)}
        </div>
        <div className="text-xs text-slate-500 mt-1">BSD + ABSD combined</div>

        <div className="mt-6 space-y-3">
          <Row label="Buyer's Stamp Duty (BSD)" value={fmt(result.bsd)} sub="Tiered: 1%–6%" />
          <Row label={`Additional Buyer's Stamp Duty (${pct(result.absdRate)})`} value={fmt(result.absd)} sub={`${citizen} · ${count === 3 ? "3rd+" : count + (count === 1 ? "st" : "nd")} property`} />
          <div className="h-px bg-white/10 my-2" />
          <Row label="Total duties payable" value={fmt(result.total)} bold />
        </div>

        <p className="text-[11px] text-slate-500 mt-5 leading-relaxed">
          BSD tiers: 1% on first $180K, 2% next $180K, 3% next $640K, 4% next $500K, 5% next $1.5M, 6% thereafter.
          ABSD figures reflect rates effective for the relevant buyer profile and are subject to IRAS confirmation.
        </p>
      </div>
    </div>
  );
}

/* ============================================================
 * TOOL 2 — AFFORDABILITY & LOAN CALCULATOR
 * ============================================================ */
function AffordabilityCalc() {
  const [income, setIncome] = useState(12000);
  const [coIncome, setCoIncome] = useState(0);
  const [age, setAge] = useState(32);
  const [debts, setDebts] = useState(0);
  const [cpfOA, setCpfOA] = useState(50000);
  const [cash, setCash] = useState(80000);
  const [propertyType, setPropertyType] = useState("Condo");

  const isHdb = propertyType === "HDB" || propertyType === "EC";

  const result = useMemo(() => {
    const totalIncome = income + coIncome;
    const ratio = isHdb ? 0.30 : 0.55;
    const monthlyLimit = totalIncome * ratio;
    const servicingCapacity = Math.max(0, monthlyLimit - debts);

    const indicativeRate = 0.035 / 12;
    const tenureYears = isHdb ? 25 : 30;
    const tenureMonths = tenureYears * 12;
    const r = indicativeRate;
    const n = tenureMonths;
    const maxLoan = servicingCapacity > 0
      ? servicingCapacity * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)))
      : 0;

    const ltv = isHdb ? 0.80 : 0.75;
    const availableFunds = cpfOA + cash;
    const maxPropertyPrice = availableFunds + maxLoan;

    return {
      servicingCapacity,
      maxLoan,
      maxPropertyPrice,
      ratio,
      tenureYears
    };
  }, [income, coIncome, age, debts, cpfOA, cash, isHdb]);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Property Type</label>
          <div className="grid grid-cols-4 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
            {["HDB", "EC", "Condo", "Landed"].map((c) => (
              <button
                key={c}
                onClick={() => setPropertyType(c)}
                className={`py-2 rounded-lg text-xs font-semibold transition ${
                  propertyType === c ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >{c}</button>
            ))}
          </div>
          <div className="text-[11px] text-slate-500 mt-2">
            {isHdb ? "MSR 30% applies (HDB/EC)" : "TDSR 55% applies (Private)"}
          </div>
        </div>

        <Field label="Monthly Income (you)" suffix="$" value={income} onChange={setIncome} min={0} step={500} />
        <Field label="Co-borrower Income (optional)" suffix="$" value={coIncome} onChange={setCoIncome} min={0} step={500} />
        <Field label="Age (next birthday)" suffix="yrs" value={age} onChange={setAge} min={21} max={65} step={1} />
        <Field label="Existing Monthly Debts" suffix="$" value={debts} onChange={setDebts} min={0} step={100} hint="Car loan, credit card lines, other mortgages" />
        <Field label="CPF OA Available" suffix="$" value={cpfOA} onChange={setCpfOA} min={0} step={5000} />
        <Field label="Cash Available (downpayment)" suffix="$" value={cash} onChange={setCash} min={0} step={5000} />
      </div>

      <div className="card-surface p-6 md:p-7">
        <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">Estimated Max Property Price</div>
        <div className="font-display text-4xl md:text-5xl font-bold gold-text calc-output">{fmtM(result.maxPropertyPrice)}</div>
        <div className="text-xs text-slate-500 mt-1">
          Based on {(result.ratio * 100).toFixed(0)}% servicing ratio over {result.tenureYears} yrs @ 3.5% indicative
        </div>

        <div className="mt-6 space-y-3">
          <Row label="Servicing capacity / month" value={"$" + Math.round(result.servicingCapacity).toLocaleString()} />
          <Row label="Indicative maximum loan" value={fmtM(result.maxLoan)} sub="Subject to bank approval & age" />
          <div className="h-px bg-white/10 my-2" />
          <Row label="Estimated max property price" value={fmtM(result.maxPropertyPrice)} bold />
        </div>

        <div className="mt-5 p-3 rounded-lg bg-gold-500/[0.06] border border-gold-500/20 text-xs text-slate-300">
          <span className="text-gold-300 font-semibold">Note:</span> Computed using indicative 3.5% p.a. interest and standard amortization.
          Banks may apply stress-test rates, capping tenure at age 65, or reduce LTV based on profile.
          ABSD & cash downpayment not factored in.
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 * TOOL 3 — BUYER MAXIMUM AFFORDABILITY & BUDGET MATRIX
 * ============================================================ */
function BuyerBudgetMatrix() {
  const [propType, setPropType] = useState("Condo");
  const [fixedSalary, setFixedSalary] = useState(8000);
  const [allowance, setAllowance] = useState(500);
  const [variable, setVariable] = useState(2000);
  const [age, setAge] = useState(32);
  const [debts, setDebts] = useState(0);
  const [cash, setCash] = useState(80000);
  const [cpf, setCpf] = useState(60000);

  const isHdb = propType === "HDB" || propType === "EC";
  const maxTenure = isHdb ? 25 : 30;
  const tenure = Math.max(5, Math.min(maxTenure, 65 - age));
  const ltv = isHdb ? 0.80 : 0.75;

  const result = useMemo(() => {
    const haircutVar = variable * 0.7;
    const qualifyingIncome = fixedSalary + allowance + haircutVar;

    const tdsrCap = 0.55 * qualifyingIncome;
    const msrCap = isHdb ? 0.30 * qualifyingIncome : Infinity;
    const monthlyServicing = Math.max(0, Math.min(tdsrCap, msrCap) - debts);

    const r = 0.035 / 12;
    const n = tenure * 12;
    const maxLoanByServicing = monthlyServicing > 0
      ? monthlyServicing * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)))
      : 0;

    const cashLimit = cash / 0.05;
    const capitalLimit = (cash + cpf) / 0.20;
    const loanLimit = maxLoanByServicing / ltv;

    const maxPrice = Math.max(0, Math.min(cashLimit, capitalLimit, loanLimit));

    const cashDownpayment = maxPrice * 0.05;
    const additionalDownpayment = maxPrice * 0.15;
    const loanAmount = maxPrice * ltv;

    const binding =
      cashLimit <= capitalLimit && cashLimit <= loanLimit ? "cash" :
      capitalLimit <= loanLimit ? "capital" : "loan";

    return {
      haircutVar,
      qualifyingIncome,
      monthlyServicing,
      maxLoanByServicing,
      maxPrice,
      cashDownpayment,
      additionalDownpayment,
      loanAmount,
      tenure,
      binding
    };
  }, [fixedSalary, allowance, variable, age, debts, cash, cpf, propType, isHdb, ltv, tenure]);

  const summary = `Hi Adrian, my Buyer Budget Matrix suggests I can afford up to $${Math.round(result.maxPrice).toLocaleString()}. I'd like a deeper review.`;
  const wa = `https://wa.me/6591234567?text=${encodeURIComponent(summary)}`;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Property Type</label>
          <div className="grid grid-cols-4 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
            {["HDB", "EC", "Condo", "Landed"].map((c) => (
              <button
                key={c}
                onClick={() => setPropType(c)}
                className={`py-2 rounded-lg text-xs font-semibold transition ${
                  propType === c ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >{c}</button>
            ))}
          </div>
          <div className="text-[11px] text-slate-500 mt-2">
            {isHdb
              ? `MSR 30% + TDSR 55% · ${maxTenure}-yr max · ${(ltv * 100).toFixed(0)}% LTV`
              : `TDSR 55% · ${maxTenure}-yr max · ${(ltv * 100).toFixed(0)}% LTV`}
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Monthly Income Components</label>
          <div className="space-y-3">
            <Field label="Fixed Salary" suffix="$" value={fixedSalary} onChange={setFixedSalary} min={0} step={500} hint="100% counted" />
            <Field label="Fixed Allowance" suffix="$" value={allowance} onChange={setAllowance} min={0} step={100} hint="100% counted (if contractually fixed)" />
            <Field label="Variable / Bonus (24-mo avg)" suffix="$" value={variable} onChange={setVariable} min={0} step={200} hint="30% haircut applied (70% counted)" />
          </div>
        </div>

        <Field label="Age (next birthday)" suffix="yrs" value={age} onChange={setAge} min={21} max={65} step={1} hint={`Auto-derived max loan tenure: ${tenure} years`} />
        <Field label="Outstanding Monthly Debts" suffix="$" value={debts} onChange={setDebts} min={0} step={100} hint="Car loans, personal loans, existing mortgages" />

        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Capital Available</label>
          <div className="space-y-3">
            <Field label="Cash on Hand" suffix="$" value={cash} onChange={setCash} min={0} step={5000} hint="Min 5% of price must be cash" />
            <Field label="CPF OA Balance" suffix="$" value={cpf} onChange={setCpf} min={0} step={5000} hint="Can be used for the next 15%" />
          </div>
        </div>
      </div>

      <div className="card-surface p-6 md:p-7">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Maximum Purchase Price</div>
          <span className="badge badge-gold capitalize">{result.binding} limits</span>
        </div>
        <div className="font-display text-4xl md:text-5xl font-bold gold-text calc-output">
          {fmtM(result.maxPrice)}
        </div>
        <div className="text-xs text-slate-500 mt-1">
          {result.binding === "cash" && "Your cash is the binding constraint — top up cash to raise the limit."}
          {result.binding === "capital" && "Your total capital (cash + CPF) is the binding constraint."}
          {result.binding === "loan" && "Your loan eligibility is the binding constraint — TDSR/MSR cap reached."}
        </div>

        <div className="mt-6 space-y-2.5">
          <Row label="Qualifying income (post-haircut)" value={fmt(result.qualifyingIncome)} sub={`Variable haircut: −$${Math.round(variable * 0.3).toLocaleString()}`} />
          <Row
            label={`Max monthly servicing (${isHdb ? "MSR 30%" : "TDSR 55%"})`}
            value={"$" + Math.round(result.monthlyServicing).toLocaleString()}
            sub={`After existing debts $${debts.toLocaleString()}`}
          />
          <Row label="Maximum eligible loan" value={fmtM(result.maxLoanByServicing)} sub={`${tenure}-yr tenure @ 3.5% indicative`} />
        </div>

        <div className="h-px bg-white/10 my-5" />

        <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Required Downpayment Breakdown</div>
        <div className="space-y-2.5">
          <div className="bg-rose-500/[0.06] -mx-2 px-3 py-2 rounded-lg border border-rose-500/20">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-rose-200 font-semibold">5% Cash (minimum)</span>
              <span className="font-display text-lg font-bold text-rose-200 calc-output">{fmt(result.cashDownpayment)}</span>
            </div>
            <div className="text-[10px] text-rose-300/70 mt-0.5">Must be cash, not CPF</div>
          </div>
          <div className="bg-amber-500/[0.06] -mx-2 px-3 py-2 rounded-lg border border-amber-500/20">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-amber-200 font-semibold">15% CPF or Cash</span>
              <span className="font-display text-lg font-bold text-amber-200 calc-output">{fmt(result.additionalDownpayment)}</span>
            </div>
            <div className="text-[10px] text-amber-300/70 mt-0.5">Combined with 5% = 20% total downpayment</div>
          </div>
          <div className="bg-sky-500/[0.06] -mx-2 px-3 py-2 rounded-lg border border-sky-500/20">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-sky-200 font-semibold">{isHdb ? "80%" : "75%"} Bank / HDB Loan</span>
              <span className="font-display text-lg font-bold text-sky-200 calc-output">{fmt(result.loanAmount)}</span>
            </div>
            <div className="text-[10px] text-sky-300/70 mt-0.5">{isHdb ? "HDB loan or bank loan (max 80% LTV)" : "Bank loan (max 75% LTV)"}</div>
          </div>
        </div>

        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-gold w-full mt-6">
          Send My Numbers for Review
        </a>

        <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
          Income haircut applied per MAS guidance (30% haircut on variable income).
          Bank stress-test rate (typically +1–3%) may reduce loan eligibility. ABSD, BSD,
          legal and agent fees are not included.
        </p>
      </div>
    </div>
  );
}

/* ============================================================
 * TOOL 4 — MORTGAGE REPAYMENT CALCULATOR
 * ============================================================ */
function MortgageCalc() {
  const [loan, setLoan] = useState(1200000);
  const [rate, setRate] = useState(3.5);
  const [tenure, setTenure] = useState(25);
  const [propertyType, setPropertyType] = useState("Condo");
  const isHdb = propertyType === "HDB" || propertyType === "EC";
  const maxTenure = isHdb ? 25 : 30;

  const result = useMemo(() => {
    const t = Math.min(tenure, maxTenure);
    const r = rate / 100 / 12;
    const n = t * 12;
    const M = loan > 0 && r > 0
      ? loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
      : (loan > 0 && n > 0 ? loan / n : 0);
    const totalPayment = M * n;
    const totalInterest = totalPayment - loan;
    return { M, totalPayment, totalInterest, t };
  }, [loan, rate, tenure, maxTenure]);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Property Type</label>
          <div className="grid grid-cols-4 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
            {["HDB", "EC", "Condo", "Landed"].map((c) => (
              <button
                key={c}
                onClick={() => setPropertyType(c)}
                className={`py-2 rounded-lg text-xs font-semibold transition ${
                  propertyType === c ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >{c}</button>
            ))}
          </div>
          <div className="text-[11px] text-slate-500 mt-2">Max tenure: {maxTenure} years</div>
        </div>

        <Field label="Loan Amount" suffix="$" value={loan} onChange={setLoan} min={50000} step={10000} />
        <Field label="Interest Rate (p.a.)" suffix="%" value={rate} onChange={setRate} min={0} max={15} step={0.1} />
        <Field label="Tenure" suffix="yrs" value={result.t} onChange={(v) => setTenure(Math.min(v, maxTenure))} min={1} max={maxTenure} step={1} />
      </div>

      <div className="card-surface p-6 md:p-7">
        <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">Monthly Installment</div>
        <div className="font-display text-4xl md:text-5xl font-bold gold-text calc-output">
          ${Math.round(result.M).toLocaleString("en-SG")}
        </div>
        <div className="text-xs text-slate-500 mt-1">Over {result.t} years @ {rate}% p.a.</div>

        <div className="mt-6 space-y-3">
          <Row label="Total payment" value={fmt(result.totalPayment)} />
          <Row label="Total interest" value={fmt(result.totalInterest)} sub={`${pct(result.totalInterest / Math.max(loan, 1))} of loan`} />
          <Row label="Principal to interest ratio" value={`${pct(loan / Math.max(result.totalPayment, 1))} / ${pct(result.totalInterest / Math.max(result.totalPayment, 1))}`} />
        </div>

        <div className="mt-5">
          <div className="flex h-3 rounded-full overflow-hidden bg-white/5">
            <div className="bg-gradient-to-r from-gold-400 to-gold-600" style={{ width: `${(loan / Math.max(result.totalPayment, 1)) * 100}%` }} />
            <div className="bg-slate-700" style={{ width: `${(result.totalInterest / Math.max(result.totalPayment, 1)) * 100}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 mt-2">
            <span>Principal</span><span>Interest</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 * TOOL 5 — SELLER CASH PROCEEDS & MULTI-CPF EQUITY
 * ============================================================ */
function SellerCashProceeds() {
  const [propType, setPropType] = useState("HDB");
  const [price, setPrice] = useState(1200000);
  const [sellers, setSellers] = useState(2);
  const [loanBal, setLoanBal] = useState(450000);
  const [yearsHeld, setYearsHeld] = useState(5);
  const [commissionRate, setCommissionRate] = useState(2);
  const [legalFees, setLegalFees] = useState(1800);
  const [hdbLevy, setHdbLevy] = useState(0);
  const [loanPenalty, setLoanPenalty] = useState(0);
  const [cpfData, setCpfData] = useState([
    { principal: 80000, interest: 22000 },
    { principal: 60000, interest: 18000 },
    { principal: 0, interest: 0 },
    { principal: 0, interest: 0 }
  ]);

  useEffect(() => {
    if (propType === "HDB") {
      setCommissionRate(2);
      setLegalFees(1800);
    } else {
      setCommissionRate(2);
      setLegalFees(2800);
    }
  }, [propType]);

  const result = useMemo(() => {
    const commission = (commissionRate / 100) * price;
    const gst = commission * 0.09;
    const ssdRate =
      yearsHeld <= 1 ? 0.16 :
      yearsHeld <= 2 ? 0.12 :
      yearsHeld <= 3 ? 0.08 :
      yearsHeld <= 4 ? 0.04 : 0;
    const ssd = propType === "HDB" ? 0 : price * ssdRate;
    const active = cpfData.slice(0, sellers);
    const totalPrincipal = active.reduce((s, c) => s + c.principal, 0);
    const totalInterest = active.reduce((s, c) => s + c.interest, 0);
    const totalCPF = totalPrincipal + totalInterest;
    const totalFees = commission + gst + legalFees + ssd + hdbLevy + loanPenalty;
    const netCash = price - loanBal - totalCPF - totalFees;

    return { commission, gst, ssd, ssdRate, totalPrincipal, totalInterest, totalCPF, totalFees, netCash, active };
  }, [propType, price, sellers, loanBal, yearsHeld, commissionRate, legalFees, hdbLevy, loanPenalty, cpfData]);

  const setCpf = (idx, field, value) => {
    setCpfData((prev) => prev.map((c, i) => (i === idx ? { ...c, [field]: Math.max(0, Number(value) || 0) } : c)));
  };

  const summary = `Hi Adrian, my Seller Cash Proceeds calculator shows ~$${Math.round(result.netCash).toLocaleString()} net to bank after CPF refund and fees. Could you send me a Professional Valuation & Sale Plan PDF?`;
  const wa = `https://wa.me/6591234567?text=${encodeURIComponent(summary)}`;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Property Type</label>
          <div className="grid grid-cols-2 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
            {["HDB", "Private"].map((c) => (
              <button
                key={c}
                onClick={() => setPropType(c)}
                className={`py-2 rounded-lg text-sm font-semibold transition ${
                  propType === c ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >{c}</button>
            ))}
          </div>
        </div>

        <Field label="Estimated Selling Price" suffix="$" value={price} onChange={setPrice} min={100000} step={50000} />
        <Field label="Outstanding Loan Balance" suffix="$" value={loanBal} onChange={setLoanBal} min={0} step={10000} />

        <Field
          label="Years Held (for SSD)"
          suffix="yrs"
          value={yearsHeld}
          onChange={setYearsHeld}
          min={0}
          max={20}
          step={1}
          hint={propType === "HDB" ? "HDB does not have SSD" : "SSD: 16% / 12% / 8% / 4% for years 1–4, then 0%"}
        />

        <div>
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Number of Co-Sellers</label>
          <div className="grid grid-cols-4 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => setSellers(n)}
                className={`py-2 rounded-lg text-sm font-semibold transition ${
                  sellers === n ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >{n}</button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold block">CPF Refund per Seller (incl. 2.5% accrued interest)</label>
          {cpfData.slice(0, sellers).map((cpf, idx) => (
            <div key={idx} className="card-surface p-3">
              <div className="text-xs text-slate-300 mb-2 font-semibold flex items-center justify-between">
                <span>Seller {idx + 1}</span>
                <span className="text-[10px] text-slate-500 normal-case font-normal">
                  Owed back to OA: ${(cpf.principal + cpf.interest).toLocaleString()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="text-[10px] text-slate-500 mb-1">Principal</div>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs">$</span>
                    <input
                      type="number"
                      value={cpf.principal}
                      onChange={(e) => setCpf(idx, "principal", e.target.value)}
                      className="input-dark !py-2 !pl-6 text-xs"
                      min={0}
                      step={1000}
                    />
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 mb-1">Accrued Interest</div>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs">$</span>
                    <input
                      type="number"
                      value={cpf.interest}
                      onChange={(e) => setCpf(idx, "interest", e.target.value)}
                      className="input-dark !py-2 !pl-6 text-xs"
                      min={0}
                      step={1000}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Field
          label={`Agent Commission (${propType === "HDB" ? "HDB locked 2%" : "Private — customizable"})`}
          suffix="%"
          value={commissionRate}
          onChange={setCommissionRate}
          min={0}
          max={5}
          step={0.1}
        />
        <Field
          label="Legal / Conveyancing Fees"
          suffix="$"
          value={legalFees}
          onChange={setLegalFees}
          min={0}
          step={100}
          hint={propType === "HDB" ? "HDB preset $1,800" : "Private range $2,500–$3,000"}
        />

        {propType === "HDB" && (
          <Field
            label="HDB Resale Levy (if applicable)"
            suffix="$"
            value={hdbLevy}
            onChange={setHdbLevy}
            min={0}
            step={5000}
            hint="Applies to upgraders from a subsidized flat"
          />
        )}

        <Field
          label="Early Loan Redemption Penalty (if any)"
          suffix="$"
          value={loanPenalty}
          onChange={setLoanPenalty}
          min={0}
          step={500}
          hint="Typically 0.75%–1.5% of outstanding loan"
        />
      </div>

      <div className="card-surface p-6 md:p-7">
        <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">Net Cash Proceeds to Bank</div>
        <div className={`font-display text-4xl md:text-5xl font-bold calc-output ${result.netCash >= 0 ? "gold-text" : "text-red-400"}`}>
          ${Math.round(result.netCash).toLocaleString("en-SG")}
        </div>
        <div className="text-xs text-slate-500 mt-1">After all deductions and CPF refunds</div>

        <div className="mt-6 space-y-2.5">
          <Row label="Gross selling price" value={"$" + price.toLocaleString()} bold />
          <div className="h-px bg-white/10 my-2" />
          <Row label="Outstanding loan repayment" value={"-$" + loanBal.toLocaleString()} sub="Redemption of HDB/bank loan" />
          <Row
            label={`CPF principal refund (${sellers} seller${sellers > 1 ? "s" : ""})`}
            value={"-$" + result.totalPrincipal.toLocaleString()}
            sub="Returned to CPF OA"
          />
          <Row
            label="CPF accrued interest"
            value={"-$" + result.totalInterest.toLocaleString()}
            sub="2.5% accrued interest to OA"
          />
          <Row label={`Agent commission (${commissionRate}%)`} value={"-$" + Math.round(result.commission).toLocaleString()} />
          <Row label="GST on commission (9%)" value={"-$" + Math.round(result.gst).toLocaleString()} />
          <Row label="Legal / conveyancing fees" value={"-$" + legalFees.toLocaleString()} />
          {propType !== "HDB" && result.ssd > 0 && (
            <Row
              label={`Seller's Stamp Duty (${(result.ssdRate * 100).toFixed(0)}%)`}
              value={"-$" + Math.round(result.ssd).toLocaleString()}
              sub={`Held ${yearsHeld} year${yearsHeld === 1 ? "" : "s"}`}
            />
          )}
          {hdbLevy > 0 && <Row label="HDB resale levy" value={"-$" + hdbLevy.toLocaleString()} />}
          {loanPenalty > 0 && <Row label="Loan redemption penalty" value={"-$" + loanPenalty.toLocaleString()} />}
          <div className="h-px bg-white/10 my-2" />
          <Row label="Net cash to bank account" value={"$" + Math.round(result.netCash).toLocaleString()} bold />
        </div>

        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-gold w-full mt-6">
          Get a Professional Valuation & Sale Plan PDF
        </a>

        <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
          CPF refund includes accrued 2.5% interest owed back to your OA.
          SSD rates are illustrative per your calculator specification — verify with IRAS for your exact holding period.
          All figures are estimates; final numbers may differ based on actual transaction costs.
        </p>
      </div>
    </div>
  );
}

/* ============================================================
 * TOOL 6 — PROPERTY X-VALUE & LIVE TRANSACTION ESTIMATOR
 * ============================================================ */
function XValueEstimator() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [sqft, setSqft] = useState(1000);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const isNumeric = /^\d+$/.test(q);
    return xValueData.properties.filter((p) => {
      if (p.name.toLowerCase().includes(q)) return true;
      if (p.address.toLowerCase().includes(q)) return true;
      if (String(p.district) === q || `d${p.district}` === q) return true;
      if (isNumeric && p.postalPrefix && p.postalPrefix.startsWith(q)) return true;
      if (p.type.toLowerCase().includes(q)) return true;
      return false;
    }).slice(0, 6);
  }, [query]);

  const selected = useMemo(
    () => xValueData.properties.find((p) => p.id === selectedId) || null,
    [selectedId]
  );

  const districtInfo = useMemo(
    () => (selected ? xValueData.districts[String(selected.district)] || null : null),
    [selected]
  );

  const estimate = useMemo(() => {
    if (!selected) return null;
    return {
      low: selected.lowPSF * sqft,
      mid: selected.medianPSF * sqft,
      high: selected.highPSF * sqft,
      dLow: districtInfo ? districtInfo.lowPSF * sqft : null,
      dMid: districtInfo ? districtInfo.medianPSF * sqft : null,
      dHigh: districtInfo ? districtInfo.highPSF * sqft : null,
      medianPos: ((selected.medianPSF - selected.lowPSF) / Math.max(selected.highPSF - selected.lowPSF, 1)) * 100
    };
  }, [selected, sqft, districtInfo]);

  const wa = `https://wa.me/6591234567?text=${encodeURIComponent(
    `Hi Adrian, is my ${selected ? selected.name : "property"} worth more than the average X-Value? I'd like an in-person detailed asset valuation.`
  )}`;

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="max-w-2xl">
        <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">
          Search by postal code, HDB estate, condo name, or district
        </label>
        <div className="relative">
          <input
            type="text"
            value={selected ? selected.name : query}
            onChange={(e) => { setQuery(e.target.value); setSelectedId(null); }}
            placeholder="e.g. Tiong Bahru, D15, 238859, or 'Sail'"
            className="input-dark pl-10"
          />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        {results.length > 0 && !selectedId && (
          <div className="mt-2 card-surface overflow-hidden">
            {results.map((r) => (
              <button
                key={r.id}
                onClick={() => { setSelectedId(r.id); setSqft(r.typicalSqft || 1000); setQuery(""); }}
                className="w-full text-left px-4 py-3 hover:bg-white/[0.04] transition flex justify-between items-center border-b border-white/5 last:border-0"
              >
                <div>
                  <div className="text-sm font-semibold text-white">{r.name}</div>
                  <div className="text-xs text-slate-400">D{r.district} · {r.address}</div>
                </div>
                <span className="badge badge-gold">{r.type}</span>
              </button>
            ))}
          </div>
        )}
        {query.length >= 2 && results.length === 0 && !selectedId && (
          <div className="mt-2 text-xs text-slate-500">No matches. Try a different keyword.</div>
        )}
      </div>

      {selected && estimate && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left column */}
          <div className="space-y-5">
            <Field label="Property Size" suffix="sqft" value={sqft} onChange={setSqft} min={200} max={20000} step={50} hint={`Typical for ${selected.type}: ${selected.typicalSqft.toLocaleString()} sqft`} />

            <div className="card-surface p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Selected Property</div>
                  <div className="font-display font-bold text-xl text-white mt-1">{selected.name}</div>
                  <div className="text-xs text-slate-400 mt-1">{selected.address} · D{selected.district}</div>
                </div>
                <span className="badge badge-gold">{selected.type}</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                  <div className="text-white font-bold text-lg calc-output">${selected.medianPSF.toLocaleString()}</div>
                  <div className="text-slate-500 text-[10px]">Median PSF</div>
                </div>
                <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                  <div className="text-white font-bold text-lg">{selected.recentTransactions}</div>
                  <div className="text-slate-500 text-[10px]">Recent txns</div>
                </div>
                <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                  <div className="text-white font-bold text-xs">{selected.lastUpdated}</div>
                  <div className="text-slate-500 text-[10px]">Last updated</div>
                </div>
              </div>
            </div>

            <div className="card-surface p-5">
              <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Recent PSF Range</div>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span>${selected.lowPSF}</span>
                <span className="text-gold-400 font-semibold">${selected.medianPSF}</span>
                <span>${selected.highPSF}</span>
              </div>
              <div className="relative h-3 bg-gradient-to-r from-slate-700 via-gold-400/80 to-slate-700 rounded-full">
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-1.5 h-5 bg-white rounded-full shadow"
                  style={{ left: `calc(${estimate.medianPos}% - 3px)` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 mt-2">
                <span>Low</span><span>Median</span><span>High</span>
              </div>
            </div>
          </div>

          {/* Right column — X-Value */}
          <div className="card-surface p-6 md:p-7">
            <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">X-Value Estimate</div>
            <div className="font-display text-3xl md:text-4xl font-bold gold-text calc-output">
              {fmtK(estimate.low)} – {fmtK(estimate.high)}
            </div>
            <div className="text-xs text-slate-500 mt-1">For {sqft.toLocaleString()} sqft</div>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-300">Low estimate</span>
                <span className="font-display text-base text-white calc-output">{fmt(estimate.low)}</span>
              </div>
              <div className="bg-gold-500/[0.06] -mx-2 px-3 py-2 rounded-lg border border-gold-500/20">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-gold-300 font-semibold">Median (X-Value)</span>
                  <span className="font-display text-lg text-gold-300 font-bold calc-output">{fmt(estimate.mid)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-300">High estimate</span>
                <span className="font-display text-base text-white calc-output">{fmt(estimate.high)}</span>
              </div>
            </div>

            {districtInfo && (
              <>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">
                    District D{selected.district} Average
                  </div>
                  <div className="text-[11px] text-slate-500 mb-3">{districtInfo.label}</div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                      <div className="text-white font-bold calc-output">{fmt(estimate.dLow)}</div>
                      <div className="text-slate-500 text-[10px]">Low</div>
                    </div>
                    <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                      <div className="text-white font-bold calc-output">{fmt(estimate.dMid)}</div>
                      <div className="text-slate-500 text-[10px]">Median</div>
                    </div>
                    <div className="bg-white/[0.03] rounded-lg py-2 border border-white/5">
                      <div className="text-white font-bold calc-output">{fmt(estimate.dHigh)}</div>
                      <div className="text-slate-500 text-[10px]">High</div>
                    </div>
                  </div>
                </div>
              </>
            )}

            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full mt-6"
            >
              Request an In-Person Detailed Asset Valuation
            </a>

            <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
              X-Value is an indicative estimate based on recent URA / HDB transactions.
              Actual valuation depends on floor, view, condition, tenure and current market sentiment.
            </p>
          </div>
        </div>
      )}

      {!selected && (
        <div className="card-surface p-8 md:p-10 text-center">
          <div className="text-gold-400 text-3xl mb-3">⌖</div>
          <h3 className="font-display text-xl font-bold text-white mb-2">Find your property's X-Value</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Search by postal code, HDB estate, condo name, or district. We'll show recent transactions,
            median PSF and an estimated market value range.
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================
 * SHELL
 * ============================================================ */
export default function Calculators() {
  const [tab, setTab] = useState(0);

  return (
    <section id="calculators" className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-eyebrow">Financial Calculators</span>
          <h2 className="section-title">Run the numbers — instantly</h2>
          <div className="divider-gold mx-auto mt-4" />
          <p className="text-slate-400 mt-4">
            No forms, no email gate. Adjust inputs and watch outputs update in real time.
          </p>
        </div>

        <div className="card-surface p-3 md:p-4 max-w-6xl mx-auto">
          <div className="flex justify-center mb-3">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-gold-400 px-3 py-1 rounded-full bg-gold-500/[0.08] border border-gold-500/20">
              {CATEGORY[tab]}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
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

          <div className="px-2 md:px-4 pb-4">
            {tab === 0 && <AbsdBsdCalc />}
            {tab === 1 && <AffordabilityCalc />}
            {tab === 2 && <BuyerBudgetMatrix />}
            {tab === 3 && <MortgageCalc />}
            {tab === 4 && <SellerCashProceeds />}
            {tab === 5 && <XValueEstimator />}
          </div>
        </div>
      </div>
    </section>
  );
}