import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { INDUSTRIES } from '../data/data';

export default function IndustriesPage() {
  return (
    <>
      <Helmet>
        <title>Industries We Serve | SteelForce Industries</title>
        <meta name="description" content="SteelForce Industries serves construction, pharma, chemical, food processing, textile, and engineering industries with precision fabrication." />
      </Helmet>

      <PageHero
        badge="Sectors We Serve"
        title="Industries We Serve"
        subtitle="Our precision fabrication solutions power some of India's most demanding industries — from pharmaceutical cleanrooms to heavy engineering plants."
        image="https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1600&q=80"
      />

      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((industry, i) => (
              <motion.div
                key={industry.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card overflow-hidden card-hover group"
              >
                <div className="h-52 overflow-hidden relative">
                  <img src={industry.image} alt={industry.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="text-2xl">{industry.icon}</span>
                    <h3 className="font-heading text-xl font-bold text-white">{industry.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-steel-400 text-sm leading-relaxed mb-4">{industry.overview}</p>
                  <div className="mb-4">
                    <p className="text-steel-500 text-xs uppercase tracking-wide mb-2">Services Used</p>
                    <div className="flex flex-wrap gap-2">
                      {industry.services.map((s) => (
                        <span key={s} className="text-xs bg-orange-500/10 border border-orange-500/20 text-orange-300 px-2 py-1 rounded">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-steel-500 text-xs uppercase tracking-wide mb-2">Case Studies</p>
                    {industry.caseStudies.map((cs) => (
                      <p key={cs} className="text-steel-300 text-xs flex items-center gap-1 mb-1">
                        <span className="text-orange-400">→</span> {cs}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
