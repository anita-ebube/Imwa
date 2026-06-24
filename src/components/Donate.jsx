import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Repeat, Users, BookOpen, Check } from "lucide-react";

const donationTypes = [
  {
    icon: Heart,
    label: "One-Time Gift",
    description: "Make an immediate impact with a single donation to IMWA's general fund.",
    amounts: [25, 50, 100, 250],
  },
  {
    icon: Repeat,
    label: "Monthly Partner",
    description: "Become a sustained force for transformation with a recurring monthly gift.",
    amounts: [15, 30, 60, 120],
  },
  {
    icon: Users,
    label: "Sponsor a Missionary",
    description: "Directly sponsor a field missionary's monthly support and operational costs.",
    amounts: [50, 100, 200, 500],
  },
  {
    icon: BookOpen,
    label: "Sponsor a Project",
    description: "Fund a specific project — feeding, medical outreach, training, or legal aid.",
    amounts: [100, 250, 500, 1000],
  },
];

const impactTiers = [
  { amount: 25, impact: "Feeds one family for a week through our food banking program" },
  { amount: 50, impact: "Covers free medical consultations for 5 patients in Sotokoi" },
  { amount: 100, impact: "Supports a TTI training session for 10 emerging disciples" },
  { amount: 250, impact: "Provides one month of support for a field missionary" },
  { amount: 500, impact: "Funds a medical outreach day serving an entire village" },
  { amount: 1000, impact: "Establishes a new Training Center for a community" },
];

export default function Donate() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeType, setActiveType] = useState(0);
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState("");

  const finalAmount = custom ? parseInt(custom) : amount;
  const matchingImpact = impactTiers.filter((t) => t.amount <= finalAmount).pop();

  return (
    <section id="donate" className="bg-imwa-cream py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label mb-4">Partner With Us</div>
          <h2 className="display-headline text-4xl md:text-5xl text-imwa-charcoal">
            Your generosity<br />
            <span className="text-imwa-gold italic">has a face and a name</span>
          </h2>
          <p className="text-imwa-muted font-body text-lg mt-5 max-w-xl mx-auto">
            Every dollar you give becomes food for the hungry, medicine for the sick, training for a missionary, or legal defense for a persecuted believer.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Donation form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 lg:p-10 card-shadow"
          >
            <h3 className="font-display font-bold text-2xl text-imwa-charcoal mb-6">Make a Gift</h3>
            
            {/* Donation type */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {donationTypes.map((type, i) => (
                <button
                  key={type.label}
                  onClick={() => { setActiveType(i); setAmount(type.amounts[1]); setCustom(""); }}
                  className={`flex items-center gap-3 p-3 border text-left transition-all ${
                    activeType === i
                      ? "border-imwa-gold bg-imwa-gold/5"
                      : "border-imwa-sand hover:border-imwa-gold/50"
                  }`}
                >
                  <type.icon
                    size={16}
                    className={activeType === i ? "text-imwa-gold" : "text-imwa-muted"}
                  />
                  <span className={`font-body text-xs font-medium ${
                    activeType === i ? "text-imwa-earth" : "text-imwa-muted"
                  }`}>{type.label}</span>
                </button>
              ))}
            </div>

            {/* Amount selector */}
            <div className="mb-6">
              <p className="text-imwa-muted font-body text-sm mb-3">Select amount</p>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {donationTypes[activeType].amounts.map((a) => (
                  <button
                    key={a}
                    onClick={() => { setAmount(a); setCustom(""); }}
                    className={`py-2.5 border font-body font-medium text-sm transition-all ${
                      amount === a && !custom
                        ? "bg-imwa-gold text-white border-imwa-gold"
                        : "border-imwa-sand text-imwa-muted hover:border-imwa-gold hover:text-imwa-gold"
                    }`}
                  >
                    ${a}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-imwa-muted font-body">$</span>
                <input
                  type="number"
                  placeholder="Custom amount"
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  className="w-full border border-imwa-sand pl-7 pr-4 py-2.5 font-body text-sm focus:outline-none focus:border-imwa-gold bg-transparent"
                />
              </div>
            </div>

            {/* Impact display */}
            {matchingImpact && (
              <div className="bg-imwa-sand p-4 flex items-start gap-3 mb-6">
                <Check className="text-imwa-green mt-0.5 flex-shrink-0" size={16} />
                <p className="text-imwa-earth font-body text-sm">
                  <span className="font-semibold">${finalAmount}</span> — {matchingImpact.impact}
                </p>
              </div>
            )}

            <button className="btn-gold w-full justify-center text-base py-4">
              Give ${finalAmount || amount} {donationTypes[activeType].label === "Monthly Partner" ? "/month" : ""}
            </button>
            <p className="text-imwa-muted font-body text-xs text-center mt-3">
              Secure payment · Tax receipt provided · 100% goes to the field
            </p>
          </motion.div>

          {/* Impact stories */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="font-display font-bold text-2xl text-imwa-charcoal">What your gift does</h3>

            {impactTiers.map((tier, i) => (
              <motion.div
                key={tier.amount}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-start gap-5 group"
              >
                <div className="w-16 h-12 bg-imwa-sand flex items-center justify-center flex-shrink-0 group-hover:bg-imwa-gold transition-colors duration-300">
                  <span className="font-display font-bold text-imwa-earth group-hover:text-white text-sm transition-colors">${tier.amount}</span>
                </div>
                <p className="text-imwa-muted font-body text-sm leading-relaxed pt-3">{tier.impact}</p>
              </motion.div>
            ))}

            <div className="pt-4 border-t border-imwa-sand">
              <div className="section-label mb-3">Partner Organizations</div>
              <p className="text-imwa-muted font-body text-sm">
                IMWA partners with The Timothy Initiative, Farming God's Way, and international volunteer organizations. All donations are managed with transparency and accountability.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
