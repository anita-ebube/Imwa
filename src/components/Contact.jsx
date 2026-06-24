import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="bg-imwa-charcoal py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label text-imwa-gold mb-4">Get In Touch</div>
          <h2 className="display-headline text-4xl md:text-5xl text-white">
            Let's build the Kingdom<br />
            <span className="text-imwa-gold italic">together</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/70 font-body text-lg leading-relaxed mb-10">
              Whether you want to partner, volunteer, donate, or simply learn more about what God is doing through IMWA in The Gambia — we want to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-imwa-gold/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-imwa-gold" size={18} />
                </div>
                <div>
                  <div className="text-white font-body font-medium mb-1">Location</div>
                  <p className="text-white/50 font-body text-sm">Sotokoi Village, The Gambia<br />West Africa</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-imwa-gold/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="text-imwa-gold" size={18} />
                </div>
                <div>
                  <div className="text-white font-body font-medium mb-1">WhatsApp (Preferred)</div>
                  <a href="https://wa.me/220XXXXXXX" className="text-imwa-gold font-body text-sm hover:text-imwa-gold-light transition-colors">
                    +220 XXX XXXX (WhatsApp Enabled)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-imwa-gold/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-imwa-gold" size={18} />
                </div>
                <div>
                  <div className="text-white font-body font-medium mb-1">Email</div>
                  <a href="mailto:info@imwa.org" className="text-imwa-gold font-body text-sm hover:text-imwa-gold-light transition-colors">
                    info@imwa.org
                  </a>
                </div>
              </div>
            </div>

            {/* Ways to engage */}
            <div className="mt-12">
              <div className="section-label text-white/40 mb-5">Ways to Partner</div>
              <div className="grid grid-cols-2 gap-3">
                {["Pray for the Work", "Give Financially", "Volunteer in the Field", "Become a Partner Church", "Send Medical Supplies", "Share Our Story"].map((way) => (
                  <div key={way} className="flex items-center gap-2 text-white/60 font-body text-sm">
                    <div className="w-1.5 h-1.5 bg-imwa-gold rounded-full flex-shrink-0" />
                    {way}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white/60 font-body text-xs uppercase tracking-wider block mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-imwa-gold transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="text-white/60 font-body text-xs uppercase tracking-wider block mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-imwa-gold transition-colors"
                    placeholder="Smith"
                  />
                </div>
              </div>
              <div>
                <label className="text-white/60 font-body text-xs uppercase tracking-wider block mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-imwa-gold transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="text-white/60 font-body text-xs uppercase tracking-wider block mb-2">I'm interested in</label>
                <select className="w-full bg-imwa-charcoal border border-white/10 text-white/70 px-4 py-3 font-body text-sm focus:outline-none focus:border-imwa-gold transition-colors">
                  <option>Donating to IMWA</option>
                  <option>Volunteering in the Field</option>
                  <option>Church Partnership</option>
                  <option>Media / Press Inquiry</option>
                  <option>General Information</option>
                </select>
              </div>
              <div>
                <label className="text-white/60 font-body text-xs uppercase tracking-wider block mb-2">Message</label>
                <textarea
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-imwa-gold transition-colors resize-none"
                  placeholder="Tell us how you'd like to get involved..."
                />
              </div>
              <button type="submit" className="btn-gold w-full justify-center py-4">
                <Send size={16} />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
