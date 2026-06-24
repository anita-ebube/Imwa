import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const isNum = !isNaN(parseInt(target));
    if (!isNum) { setCount(target); return; }
    
    const end = parseInt(target);
    const start = 0;
    const steps = 60;
    let step = 0;
    const increment = end / steps;
    const timer = setInterval(() => {
      step++;
      const val = Math.min(Math.round(start + increment * step), end);
      setCount(val);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {typeof count === "number" ? count.toLocaleString() : count}{suffix}
    </span>
  );
}

const metrics = [
  { value: "33", suffix: "", label: "Churches Planted", detail: "Across The Gambia & West Africa" },
  { value: "366", suffix: "+", label: "New Believers", detail: "Transformed by the Gospel" },
  { value: "456", suffix: "+", label: "Disciples Trained", detail: "Through TTI partnership" },
  { value: "19", suffix: "", label: "Training Centers", detail: "Active discipleship hubs" },
  { value: "66", suffix: "+", label: "Medical Patients", detail: "Treated free of charge" },
  { value: "20", suffix: "+", label: "Widows Supported", detail: "Through community programs" },
];

export default function ImpactStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="impact" className="bg-imwa-charcoal py-28 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-imwa-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-imwa-earth/20 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="section-label text-imwa-gold mb-4">By the Numbers</div>
          <h2 className="display-headline text-4xl md:text-5xl text-white">
            Impact that speaks<br />
            <span className="text-imwa-gold italic">for itself</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-imwa-charcoal p-10 text-center group hover:bg-imwa-charcoal-mid transition-colors duration-300"
            >
              <div className="font-display font-bold text-5xl md:text-6xl text-imwa-gold mb-2">
                <Counter target={m.value} suffix={m.suffix} />
              </div>
              <div className="text-white font-body font-medium text-lg mb-1">{m.label}</div>
              <div className="text-white/40 font-body text-sm">{m.detail}</div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center mt-16 max-w-2xl mx-auto"
        >
          <p className="font-display italic text-2xl text-white/80 mb-4">
            "Every number represents a name. Every name, a story of grace."
          </p>
          <p className="text-imwa-gold text-sm font-body tracking-[0.15em] uppercase">— Pastor Fadil C., Founder</p>
        </motion.div>
      </div>
    </section>
  );
}
