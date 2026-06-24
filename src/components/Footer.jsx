import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-imwa-charcoal-mid border-t border-white/5 py-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-imwa-gold flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">IM</span>
              </div>
              <div>
                <span className="text-white font-display font-bold text-lg leading-none block">IMWA</span>
                <span className="text-imwa-gold text-[9px] uppercase tracking-[0.2em] font-body font-medium leading-none">International Missionary Work Association</span>
              </div>
            </div>
            <p className="text-white/40 font-body text-sm leading-relaxed max-w-sm">
              Reaching the unreached in The Gambia and West Africa through evangelism, church planting, medical outreach, and the training of local missionaries.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="text-white/30 font-body text-xs uppercase tracking-[0.15em] mb-5">Explore</div>
            <ul className="space-y-3">
              {["About IMWA", "Our Projects", "Impact", "Gallery", "Stories", "Donate", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s/g, "")}`} className="text-white/50 hover:text-imwa-gold font-body text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <div className="text-white/30 font-body text-xs uppercase tracking-[0.15em] mb-5">Get Involved</div>
            <div className="space-y-3">
              <a href="#donate" className="btn-gold text-xs py-2.5 w-full justify-center">Give Now</a>
              <a href="#contact" className="btn-outline text-xs py-2.5 w-full justify-center border-white/20 text-white/60 hover:text-white hover:border-white/50">Contact Us</a>
            </div>
            <p className="text-white/30 font-body text-xs mt-5 leading-relaxed">
              Based in Sotokoi Village,<br />The Gambia, West Africa
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/20 font-body text-xs">
            © {new Date().getFullYear()} IMWA · International Missionary Work Association · All rights reserved
          </p>
          <p className="text-white/20 font-body text-xs flex items-center gap-1">
            Built with <Heart size={10} className="text-imwa-gold" /> for the unreached
          </p>
        </div>
      </div>
    </footer>
  );
}
