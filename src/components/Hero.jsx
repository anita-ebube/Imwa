import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";

const heroSlides = [
  {
    image: "/images/image21.png",
    headline: "Where Faith",
    headline2: "Meets the Field",
    sub: "Planting churches, healing communities, and reaching the unreached across The Gambia and West Africa.",
  },
  {
    image: "/images/image6.png",
    headline: "Healing Hands,",
    headline2: "Faithful Hearts",
    sub: "Free medical care bringing Christ's compassion to villages that have never seen a doctor.",
  },
  {
    image: "/images/image24.png",
    headline: "Training Those",
    headline2: "Who Train Others",
    sub: "19 Training Centers. 456 disciples. A multiplication movement that cannot be stopped.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[current];

  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden grain-overlay">
      {/* Background images with crossfade */}
      {heroSlides.map((s, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          animate={{ opacity: i === current ? 1 : 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <img
            src={s.image}
            alt=""
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-imwa-charcoal/90 via-imwa-charcoal/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-imwa-charcoal/70 via-transparent to-transparent" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="section-label text-imwa-gold mb-5 opacity-90">
            International Missionary Work Association · The Gambia
          </div>

          <h1 className="display-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-3 leading-[0.95]">
            {slide.headline}
          </h1>
          <h1 className="display-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-imwa-gold mb-8 leading-[0.95] italic">
            {slide.headline2}
          </h1>

          <p className="text-white/75 font-body text-lg max-w-xl leading-relaxed mb-10">
            {slide.sub}
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="btn-gold">
              See Our Work
            </a>
            <a href="#about" className="btn-outline border-white/40 text-white hover:bg-white/10 hover:border-white">
              Our Mission
            </a>
          </div>
        </motion.div>

        {/* Slide indicators */}
        <div className="flex gap-2 mt-16">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-0.5 transition-all duration-500 ${
                i === current ? "w-10 bg-imwa-gold" : "w-4 bg-white/30"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 right-8 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-white/50" size={28} />
      </motion.div>

      {/* Impact ticker */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-imwa-gold/90 backdrop-blur-sm py-3">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex gap-8 overflow-hidden">
            {[
              "33 Churches Planted",
              "366+ New Believers",
              "19 Training Centers",
              "456+ Disciples Trained",
              "20+ Widows Supported",
            ].map((item, i) => (
              <span key={i} className="text-white font-body text-xs uppercase tracking-[0.15em] font-medium whitespace-nowrap">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
