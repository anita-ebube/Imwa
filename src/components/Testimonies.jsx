import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonies } from "../data/content";

export default function Testimonies() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((i) => (i - 1 + testimonies.length) % testimonies.length);
  const next = () => setIdx((i) => (i + 1) % testimonies.length);

  const t = testimonies[idx];

  return (
    <section id="stories" className="bg-imwa-sand py-28 lg:py-36 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label mb-4">From the Field</div>
          <h2 className="display-headline text-4xl md:text-5xl text-imwa-charcoal">
            Stories that stay<br />
            <span className="text-imwa-gold italic">with you</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white p-10 lg:p-16 relative"
            >
              <Quote className="text-imwa-gold/30 absolute top-8 left-8" size={64} />
              <div className="relative z-10">
                <div className="section-label text-imwa-gold mb-6">{t.category}</div>
                <blockquote className="font-display italic text-2xl md:text-3xl text-imwa-charcoal leading-relaxed mb-10">
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-imwa-sand flex items-center justify-center">
                    <span className="font-display font-bold text-imwa-earth text-lg">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-body font-medium text-imwa-charcoal">{t.name}</div>
                    <div className="text-imwa-muted text-sm font-body">{t.location}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonies.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`h-1 transition-all duration-300 ${
                    i === idx ? "w-8 bg-imwa-gold" : "w-3 bg-imwa-muted/30"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-11 h-11 border border-imwa-earth/20 flex items-center justify-center hover:bg-imwa-earth hover:border-imwa-earth hover:text-white text-imwa-earth transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-11 h-11 border border-imwa-earth/20 flex items-center justify-center hover:bg-imwa-earth hover:border-imwa-earth hover:text-white text-imwa-earth transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* TTI Stats callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-24 grid md:grid-cols-3 gap-0 bg-imwa-charcoal"
        >
          {[
            { v: "19", l: "Pauls", d: "Lead disciplers in the TTI network" },
            { v: "159", l: "Timothys", d: "Direct disciples sent out to evangelize" },
            { v: "456", l: "Tituses", d: "Disciples of Timothys — now missionaries themselves" },
          ].map((s, i) => (
            <div key={s.l} className={`p-10 text-center ${i < 2 ? "md:border-r border-white/10" : ""}`}>
              <div className="font-display font-bold text-5xl text-imwa-gold mb-1">{s.v}</div>
              <div className="text-white font-body font-semibold text-lg mb-2">{s.l}</div>
              <div className="text-white/40 font-body text-sm">{s.d}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
