"use client";

import { useState } from "react";

const INTENTS = ["Buy", "Sell", "Rent", "Consult"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", intent: "Buy", message: "" });
  const [status, setStatus] = useState("idle");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", phone: "", email: "", intent: "Buy", message: "" });
    }, 900);
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-slate-950/40">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left info */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Let's start the conversation</h2>
            <div className="divider-gold mt-4" />
            <p className="text-slate-400 mt-5 leading-relaxed">
              Whether you're just exploring, planning your first purchase, or ready to list your property —
              I'd love to hear what you're working on. No obligation, no pushy sales.
            </p>

            <div className="mt-8 space-y-4">
              <Info
                title="WhatsApp (preferred)"
                value="+65 9123 4567"
                href="https://wa.me/6591234567"
                accent
              />
              <Info title="Email" value="adrian@example.com" href="mailto:adrian@example.com" />
              <Info title="Office" value="PropNex Realty, 480 Lorong 6 Toa Payoh" />
              <Info title="Hours" value="Mon–Sat · 9:00 AM – 9:00 PM" />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={onSubmit} className="card-surface p-6 md:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    className="input-dark"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Phone *</label>
                  <input
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className="input-dark"
                    placeholder="+65 9xxx xxxx"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  className="input-dark"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Intent</label>
                <div className="grid grid-cols-4 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
                  {INTENTS.map((i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => set("intent", i)}
                      className={`py-2 rounded-lg text-sm font-semibold transition ${
                        form.intent === i ? "bg-gradient-to-br from-gold-400 to-gold-600 text-slate-950" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2 block">Message</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  className="input-dark resize-none"
                  placeholder="Briefly share what you're looking for, your timeline, or any specific property you have in mind."
                />
              </div>

              <div className="flex items-center justify-between flex-wrap gap-3">
                <p className="text-[11px] text-slate-500 max-w-xs">
                  By submitting, you consent to be contacted regarding your enquiry.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-gold disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Sending…" : status === "sent" ? "Sent ✓" : "Send Enquiry"}
                </button>
              </div>

              {status === "sent" && (
                <div className="text-xs text-green-400 bg-green-400/10 border border-green-400/30 rounded-lg px-4 py-3">
                  Got it. I'll WhatsApp you within 24 hours to schedule a time.
                </div>
              )}
              {status === "error" && (
                <div className="text-xs text-red-400 bg-red-400/10 border border-red-400/30 rounded-lg px-4 py-3">
                  Please fill in name, phone and email so I can reach you.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ title, value, href, accent }) {
  const content = (
    <div className={`card-surface p-4 ${accent ? "border-gold-400/30" : ""}`}>
      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">{title}</div>
      <div className={`mt-1 ${accent ? "text-gold-300 font-semibold" : "text-white"}`}>{value}</div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block">{content}</a>
  ) : content;
}