import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cross, Heart, Globe, Users } from "lucide-react";

const pillars = [
  {
    icon: Globe,
    title: "Reach the Unreached",
    body: "Planting the Gospel in communities where Christ has never been named — through motorcycle missions, open-air outreach, and door-to-door witness.",
  },
  {
    icon: Users,
    title: "Make Disciples",
    body: "The Timothy Initiative model: every believer becomes a disciple-maker. 19 training centers. Pauls train Timothys who train Tituses who plant churches.",
  },
  {
    icon: Heart,
    title: "Serve the Whole Person",
    body: "Free medical care, food banking, and legal advocacy — because the Gospel is not just words. We meet people at their point of deepest need.",
  },
  {
    icon: Cross,
    title: "Protect the Persecuted",
    body: "Muslim background believers face rejection, kidnapping, and eviction. IMWA stands with them — legally, physically, spiritually.",
  },
];

export default function Mission() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="bg-imwa-cream py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="/images/image21.png"
              alt="IMWA community gathering in The Gambia"
              className="w-full object-cover aspect-[4/3]"
            />
            {/* Gold accent border */}
            <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-imwa-gold/30 pointer-events-none" />
            {/* Label badge */}
            <div className="absolute bottom-5 left-5 bg-imwa-charcoal/80 backdrop-blur-sm px-4 py-2">
              <span className="text-imwa-gold font-body text-xs uppercase tracking-[0.15em]">Sotokoi Village · The Gambia</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="section-label mb-5">Who We Are</div>
            <p className="text-imwa-muted font-body text-lg leading-relaxed mb-6">
              IMWA — the International Missionary Work Association — is a faith-driven organization based in The Gambia, West Africa. Founded by Pastor Fadil C., IMWA exists to bring the transforming message of Jesus Christ to unreached communities through evangelism, church planting, humanitarian work, and the training of local missionaries.
            </p>
            <p className="text-imwa-muted font-body text-lg leading-relaxed">
              We believe the Gospel changes everything — bodies healed, families restored, communities transformed, and eternal destinies secured.
            </p>
            <div className="mt-8 pt-8 border-t border-imwa-sand">
              <div className="flex gap-12">
                <div>
                  <div className="font-display font-bold text-3xl text-imwa-earth">2015</div>
                  <div className="text-imwa-muted text-sm font-body">Founded</div>
                </div>
                <div>
                  <div className="font-display font-bold text-3xl text-imwa-earth">The Gambia</div>
                  <div className="text-imwa-muted text-sm font-body">West Africa</div>
                </div>
                <div>
                  <div className="font-display font-bold text-3xl text-imwa-earth">6+</div>
                  <div className="text-imwa-muted text-sm font-body">Programs</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              className="group"
            >
              <div className="w-12 h-12 bg-imwa-sand flex items-center justify-center mb-5 group-hover:bg-imwa-gold transition-colors duration-300">
                <p.icon className="text-imwa-earth group-hover:text-white transition-colors duration-300" size={20} />
              </div>
              <h3 className="font-display font-bold text-xl text-imwa-charcoal mb-3">{p.title}</h3>
              <p className="text-imwa-muted font-body text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
