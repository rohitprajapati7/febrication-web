import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';

const ALL_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80', thumb: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', category: 'Structural', title: 'Industrial Steel Structure' },
  { src: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&q=80', thumb: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80', category: 'MS Fabrication', title: 'MS Platform' },
  { src: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1200&q=80', thumb: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&q=80', category: 'SS Fabrication', title: 'SS Process Equipment' },
  { src: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1200&q=80', thumb: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=600&q=80', category: 'Industrial', title: 'Industrial Fabrication' },
  { src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80', thumb: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80', category: 'Shed', title: 'Industrial Shed' },
  { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1201&q=80', thumb: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=601&q=80', category: 'Structural', title: 'Factory Bridge' },
  { src: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1201&q=80', thumb: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=601&q=80', category: 'MS Fabrication', title: 'Multi-Level Platform' },
  { src: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1201&q=80', thumb: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=601&q=80', category: 'SS Fabrication', title: 'Pharma Equipment' },
  { src: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1201&q=80', thumb: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=601&q=80', category: 'Industrial', title: 'Machine Frame' },
  { src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1201&q=80', thumb: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=601&q=80', category: 'Shed', title: 'Warehouse Shed' },
  { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1202&q=80', thumb: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=602&q=80', category: 'Structural', title: 'Column Erection' },
  { src: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1202&q=80', thumb: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=602&q=80', category: 'MS Fabrication', title: 'MS Staircase' },
];

const CATEGORIES = ['All', 'Structural', 'MS Fabrication', 'SS Fabrication', 'Industrial', 'Shed'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered = activeCategory === 'All' ? ALL_IMAGES : ALL_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Gallery | SteelForce Industries</title>
        <meta name="description" content="Browse SteelForce Industries' project gallery — structural fabrication, MS platforms, SS equipment, industrial sheds, and more." />
      </Helmet>

      <PageHero
        badge="Gallery"
        title="Project Gallery"
        subtitle="A visual showcase of our fabrication work across India — click any image to view in full."
      />

      {/* Category Filter */}
      <section className="py-6 bg-navy-800 border-b border-orange-500/10 sticky top-[64px] md:top-[104px] z-30">
        <div className="container flex items-center gap-3 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded text-sm font-medium transition-all ${activeCategory === cat ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'bg-navy-700 text-steel-300 hover:bg-navy-600 border border-steel-500/20'}`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-steel-500 text-sm">{filtered.length} Images</span>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.thumb}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIndex(i)}
                  className="relative rounded-lg overflow-hidden cursor-pointer group aspect-square"
                >
                  <img src={img.thumb} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/50 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-center">
                      <div className="text-3xl mb-2">🔍</div>
                      <p className="text-sm font-semibold">{img.title}</p>
                      <p className="text-xs text-orange-300">{img.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={filtered.map((img) => ({ src: img.src, title: img.title }))}
      />

      <CTABanner />
    </>
  );
}
