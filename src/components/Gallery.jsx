import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { galleryImages } from "../data/content";

const categories = ["all", "outreach", "medical", "feeding", "training", "worship"];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const filtered = galleryImages.filter((img) => filter === "all" || img.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, 12);

  return (
    <section id="gallery" className="bg-imwa-cream py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8"
        >
          <div>
            <div className="section-label mb-4">Visual Stories</div>
            <h2 className="display-headline text-4xl md:text-5xl text-imwa-charcoal">
              See the work<br />
              <span className="text-imwa-gold italic">in action</span>
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-xs font-body font-medium uppercase tracking-[0.1em] transition-all border ${
                  filter === cat
                    ? "bg-imwa-gold text-white border-imwa-gold"
                    : "bg-transparent text-imwa-muted border-imwa-muted/30 hover:border-imwa-gold hover:text-imwa-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          <AnimatePresence>
            {visible.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="break-inside-avoid group cursor-pointer relative overflow-hidden"
                onClick={() => setLightbox(img)}
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-imwa-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn className="text-white" size={28} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-xs font-body">{img.caption}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {!showAll && filtered.length > 12 && (
          <div className="text-center mt-12">
            <button onClick={() => setShowAll(true)} className="btn-outline">
              Load More Photos
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-imwa-gold transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X size={30} />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="max-w-4xl max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="max-w-full max-h-[80vh] object-contain"
              />
              <p className="text-white/60 font-body text-sm mt-3 text-center">{lightbox.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
