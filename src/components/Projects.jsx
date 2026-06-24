import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { projects } from "../data/content";

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        className="bg-imwa-cream max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={project.image} alt={project.title} className="w-full h-72 object-cover" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 text-white p-2 hover:bg-black/70 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-8 lg:p-12">
          <div className="section-label mb-3">{project.tagline}</div>
          <h2 className="display-headline text-3xl text-imwa-charcoal mb-5">{project.title}</h2>
          <p className="text-imwa-muted font-body text-lg leading-relaxed mb-8">{project.description}</p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            {project.stats.map((s) => (
              <div key={s.l} className="bg-imwa-sand p-4 text-center">
                <div className="font-display font-bold text-2xl text-imwa-earth">{s.v}</div>
                <div className="text-imwa-muted text-xs font-body uppercase tracking-wider mt-1">{s.l}</div>
              </div>
            ))}
          </div>

          {project.gallery && project.gallery.length > 1 && (
            <div>
              <div className="section-label mb-4">Gallery</div>
              <div className="grid grid-cols-3 gap-2">
                {project.gallery.slice(0, 6).map((img, i) => (
                  <img key={i} src={img} alt="" className="w-full h-28 object-cover" />
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-imwa-sand">
            <a href="#donate" onClick={onClose} className="btn-gold">
              Support This Project
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="bg-white py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="section-label mb-4">What We Do</div>
            <h2 className="display-headline text-4xl md:text-5xl text-imwa-charcoal">
              Six ways IMWA is<br />
              <span className="text-imwa-gold italic">changing The Gambia</span>
            </h2>
          </div>
          <p className="text-imwa-muted font-body max-w-sm">
            Every program is rooted in Scripture and shaped by the real needs of the communities we serve.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group cursor-pointer card-shadow hover:shadow-xl transition-shadow duration-300"
              onClick={() => setSelected(project)}
            >
              <div className="overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-imwa-charcoal/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-3">
                    {project.stats.slice(0, 2).map((s) => (
                      <div key={s.l} className="bg-white/20 backdrop-blur-sm px-3 py-1">
                        <span className="text-white font-display font-bold text-sm">{s.v}</span>
                        <span className="text-white/70 font-body text-xs ml-1">{s.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-imwa-cream p-7">
                <div className="section-label mb-2 text-[10px]">{project.tagline}</div>
                <h3 className="font-display font-bold text-xl text-imwa-charcoal mb-3 group-hover:text-imwa-earth transition-colors">
                  {project.title}
                </h3>
                <p className="text-imwa-muted font-body text-sm leading-relaxed line-clamp-3 mb-5">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-imwa-gold font-body text-sm font-medium">
                  Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
