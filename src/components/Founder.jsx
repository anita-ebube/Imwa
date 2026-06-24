import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

export default function Founder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-imwa-earth py-28 lg:py-36 relative overflow-hidden" ref={ref}>
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <img src="/images/image21.png" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-imwa-earth/80" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="/images/image24.png"
                alt="Pastor Fadil C. — IMWA Founder"
                className="w-full object-cover aspect-[3/4] max-h-[600px]"
              />
              {/* Gold frame accent */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-imwa-gold/40 pointer-events-none" />
            </div>
            {/* Floating quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="absolute -bottom-8 left-6 bg-imwa-gold p-6 max-w-xs"
            >
              <Quote className="text-white mb-3" size={24} />
              <p className="text-white font-display italic text-lg leading-snug">
                "God didn't call me to be comfortable. He called me to go."
              </p>
              <p className="text-white/70 font-body text-xs mt-3 uppercase tracking-wider">— Pastor Fadil C.</p>
            </motion.div>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:pl-8 mt-16 lg:mt-0"
          >
            <div className="section-label text-imwa-gold/80 mb-5">The Founder</div>
            <h2 className="display-headline text-4xl md:text-5xl text-white mb-8 leading-tight">
              Pastor Fadil C.<br />
              <span className="text-imwa-gold italic">A life poured out</span>
            </h2>

            <div className="space-y-5 text-white/75 font-body text-base leading-relaxed">
              <p>
                Pastor Fadil C. grew up in The Gambia — a predominantly Muslim nation where the cross is rare and the cost of following Christ is real. His own calling came not in a cathedral, but in the dust of a village where he witnessed suffering that no one was addressing.
              </p>
              <p>
                In 2015, he founded IMWA with nothing but a vision, a motorcycle, and an unshakeable conviction: that the unreached people of West Africa deserve to hear the Gospel, receive healing, and be defended when they pay the price of faith.
              </p>
              <p>
                Today, he leads a network of missionaries, trainers, medical volunteers, and legal advocates — a movement that multiplies itself through the TTI discipleship model and refuses to stop until every community has been reached.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { label: "Years in Ministry", value: "9+" },
                { label: "Communities Reached", value: "20+" },
                { label: "Missionaries Led", value: "19+" },
                { label: "Nations Connected", value: "3+" },
              ].map((s) => (
                <div key={s.label} className="border-l-2 border-imwa-gold/40 pl-4">
                  <div className="font-display font-bold text-2xl text-imwa-gold">{s.value}</div>
                  <div className="text-white/50 text-sm font-body">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#contact" className="btn-white">
                Connect with Pastor Fadil
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
