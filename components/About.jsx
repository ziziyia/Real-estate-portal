"use client";

import data from "@/data/agent.json";

const Star = ({ filled = true }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? "#f5c044" : "none"} stroke="#f5c044" strokeWidth="1.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default function About() {
  const { agent, testimonials } = data;

  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="container-x">
        {/* Intro */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title">A decade of guiding clients home</h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="lg:col-span-7">
            <p className="text-lg text-slate-300 leading-relaxed">{agent.bio}</p>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              {agent.stats.map((s) => (
                <div key={s.label} className="card-surface p-4">
                  <div className="font-display text-2xl font-bold gold-text">{s.value}</div>
                  <div className="text-[11px] text-slate-400 mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {agent.values.map((v, idx) => (
            <div key={v.title} className="card-surface p-6 md:p-7">
              <div className="text-gold-400 font-display font-bold text-sm mb-1">0{idx + 1}</div>
              <h4 className="font-display font-bold text-white text-lg mb-2">{v.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Video embed */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <span className="section-eyebrow">Watch · 2 minutes</span>
            <h3 className="font-display text-2xl md:text-3xl font-bold">Hear it from me directly</h3>
          </div>
          <div className="card-surface overflow-hidden aspect-video max-w-4xl mx-auto">
            <iframe
              src={agent.videoEmbed}
              title="Meet Adrian"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <span className="section-eyebrow">Client Stories</span>
            <h3 className="font-display text-2xl md:text-3xl font-bold">What clients say</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {testimonials.map((t) => (
              <article key={t.name} className="card-surface p-6 md:p-7 relative">
                <div className="absolute -top-3 left-6 text-5xl text-gold-400/30 font-display leading-none">"</div>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} filled={i < t.rating} />
                  ))}
                </div>
                <p className="text-slate-200 leading-relaxed italic">{t.quote}</p>
                <div className="mt-5 pt-5 border-t border-white/10">
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}