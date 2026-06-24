import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { timeline } from "../data/content";

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-white py-28" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label mb-4">Our Journey</div>
          <h2 className="display-headline text-4xl text-imwa-charcoal">
            Nine years of <span className="text-imwa-gold italic">faithfulness</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-imwa-sand -translate-x-1/2 hidden md:block" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`md:flex items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  <div className="bg-imwa-cream p-6">
                    <p className="text-imwa-muted font-body text-sm leading-relaxed">{item.event}</p>
                  </div>
                </div>

                {/* Year */}
                <div className="flex-shrink-0 w-20 h-20 bg-imwa-gold flex items-center justify-center md:mx-0 my-3 md:my-0">
                  <span className="font-display font-bold text-white text-sm">{item.year}</span>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
