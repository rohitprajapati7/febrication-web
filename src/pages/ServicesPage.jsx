import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { SERVICES } from '../data/services';

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services | SteelForce Industries</title>
        <meta name="description" content="Explore SteelForce Industries' complete range of industrial fabrication services: Structural, MS, SS, Industrial, and Shed Fabrication." />
      </Helmet>

      <PageHero
        badge="What We Offer"
        title="Industrial Fabrication Services"
        subtitle="Comprehensive fabrication solutions for every industry — from structural steel to pharmaceutical-grade SS, we've got you covered."
        image="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1600&q=80"
      />

      {/* Services Grid */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card overflow-hidden group card-hover"
              >
                <div className="grid md:grid-cols-2 h-full">
                  {/* Image */}
                  <div className="h-56 md:h-full overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                  {/* Content */}
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-3xl mb-3">{service.icon}</div>
                      <h2 className="font-heading text-2xl font-bold text-white mb-3">{service.title}</h2>
                      <p className="text-steel-400 text-sm leading-relaxed mb-4">{service.shortDesc}</p>
                      <ul className="space-y-1.5 mb-5">
                        {service.benefits.slice(0, 3).map((b) => (
                          <li key={b} className="text-steel-300 text-xs flex items-start gap-2">
                            <span className="text-orange-400 mt-0.5">✓</span> {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link to={`/services/${service.slug}`} className="btn-orange text-sm py-2 px-4 self-start">
                      Learn More <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose our services */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-black text-white">The <span className="gradient-text">SteelForce</span> Difference</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '🏭', label: '120,000+ sq ft', desc: 'Facility' },
              { icon: '👷', label: '180+', desc: 'Skilled Professionals' },
              { icon: '🔧', label: '50+', desc: 'Machines & Equipment' },
              { icon: '📋', label: '6', desc: 'International Certifications' },
            ].map((item) => (
              <motion.div key={item.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="glass-card p-6 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="font-heading text-3xl font-black text-orange-400">{item.label}</div>
                <div className="text-steel-400 text-sm mt-1">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
