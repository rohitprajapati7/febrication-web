import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiMapPin, FiFilter } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { PROJECTS } from '../data/projects';

const CATEGORIES = ['All', 'Structural', 'Industrial', 'Shed', 'Stainless Steel', 'MS Projects'];

export default function ProjectsPage() {
  const [active, setActive] = useState('All');
  const [visible, setVisible] = useState(6);

  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category.toLowerCase().includes(active.toLowerCase()) || p.category === active);

  return (
    <>
      <Helmet>
        <title>Our Projects | SteelForce Industries</title>
        <meta name="description" content="Explore SteelForce Industries' project portfolio across structural, MS, SS, industrial, and shed fabrication categories." />
      </Helmet>

      <PageHero
        badge="Portfolio"
        title="Our Project Portfolio"
        subtitle="1,200+ completed projects across India — structural steel, SS process equipment, pre-engineered sheds, and more."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
      />

      {/* Filter Bar */}
      <section className="py-8 bg-navy-800 border-b border-orange-500/10 sticky top-[64px] md:top-[104px] z-30">
        <div className="container flex items-center gap-3 flex-wrap">
          <FiFilter className="text-steel-400" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActive(cat); setVisible(6); }}
              className={`px-4 py-2 rounded text-sm font-medium transition-all ${
                active === cat
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-navy-700 text-steel-300 hover:bg-navy-600 border border-steel-500/20'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-steel-500 text-sm">{filtered.length} Projects</span>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.slice(0, visible).map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <Link to={`/projects/${project.slug}`} className="glass-card overflow-hidden block card-hover group h-full">
                    <div className="relative h-60 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded font-semibold">{project.category}</span>
                      </div>
                      <div className="absolute bottom-3 left-3">
                        <span className="text-white font-semibold text-sm">{project.year}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading text-xl font-bold text-white mb-2">{project.title}</h3>
                      <div className="flex items-center gap-2 text-steel-400 text-sm">
                        <FiMapPin size={14} className="text-orange-400" />
                        {project.location}
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs text-steel-500">
                        <span>Client: {project.client}</span>
                        <span>{project.area}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Load More */}
          {visible < filtered.length && (
            <div className="text-center mt-12">
              <button onClick={() => setVisible(visible + 6)} className="btn-orange">
                Load More Projects
              </button>
            </div>
          )}
          {filtered.length === 0 && (
            <p className="text-center text-steel-400 py-20">No projects found in this category.</p>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
