"use client";

import agent from "@/data/agent.json";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="container-x py-12 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center font-display font-black text-slate-950">
              A
            </div>
            <div>
              <div className="font-display font-bold text-white">{agent.name}</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-[0.2em]">{agent.title}</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400 max-w-sm">
            Independent guidance for HDB resale, private property and new launches across Singapore.
            Numbers first, transparency always.
          </p>
          <div className="mt-4 text-xs text-slate-500">CEA Reg. {agent.cea} · {agent.agency}</div>
        </div>

        <div className="md:col-span-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-white font-semibold mb-3">Explore</div>
            <ul className="space-y-2 text-slate-400">
              <li><a className="hover:text-gold-400" href="#new-launches">New Launches</a></li>
              <li><a className="hover:text-gold-400" href="#for-sale">For Sale</a></li>
              <li><a className="hover:text-gold-400" href="#calculators">Calculators</a></li>
              <li><a className="hover:text-gold-400" href="#guide">SG Guide</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold mb-3">Contact</div>
            <ul className="space-y-2 text-slate-400">
              <li><a className="hover:text-gold-400" href="mailto:adrian@example.com">adrian@example.com</a></li>
              <li><a className="hover:text-gold-400" href="tel:+6591234567">+65 9123 4567</a></li>
              <li>WhatsApp available</li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="text-white font-semibold mb-3 text-sm">Disclaimers</div>
          <p className="text-xs text-slate-500 leading-relaxed">
            All figures shown are illustrative and based on publicly available information.
            Property details and prices may change without notice. Buyers should verify with developers,
            lawyers and banks before committing. This site does not constitute financial advice.
          </p>
        </div>
      </div>
      <div className="border-t border-white/5 py-5">
        <div className="container-x flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} {agent.name} · {agent.agency}. All rights reserved.</div>
          <div>Made with care in Singapore 🇸🇬</div>
        </div>
      </div>
    </footer>
  );
}