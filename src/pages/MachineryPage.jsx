import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { MACHINERY } from '../data/data';

export default function MachineryPage() {
  return (
    <>
      <Helmet>
        <title>Machinery & Equipment | SteelForce Industries</title>
        <meta name="description" content="State-of-the-art CNC plasma cutters, welding systems, press brakes, and overhead cranes — SteelForce Industries' manufacturing infrastructure." />
      </Helmet>

      <PageHero
        badge="Infrastructure"
        title="State-of-the-Art Machinery"
        subtitle="Our 120,000 sq ft facility is equipped with the latest CNC and automated fabrication equipment for precision at scale."
        image="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1600&q=80"
      />

      {/* Machinery Grid */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MACHINERY.map((machine, i) => (
              <motion.div
                key={machine.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card overflow-hidden card-hover"
              >
                <div className="h-52 overflow-hidden">
                  <img src={machine.image} alt={machine.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">{machine.brand}</span>
                  <h3 className="font-heading text-2xl font-bold text-white my-2">{machine.name}</h3>
                  <p className="text-steel-400 text-sm mb-5 leading-relaxed">{machine.description}</p>
                  <div className="border-t border-orange-500/10 pt-4">
                    <p className="text-steel-500 text-xs uppercase tracking-wide mb-3">Specifications</p>
                    <ul className="space-y-2">
                      {Object.entries(machine.specs).map(([key, val]) => (
                        <li key={key} className="flex items-center justify-between text-sm">
                          <span className="text-steel-400">{key}</span>
                          <span className="text-white font-medium">{val}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Slider */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-black text-white">Facility <span className="gradient-text">Gallery</span></h2>
          </div>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            navigation
            className="pb-12"
          >
            {MACHINERY.map((machine) => (
              <SwiperSlide key={machine.id}>
                <div className="rounded-xl overflow-hidden h-56">
                  <img src={machine.image} alt={machine.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Capacity Highlights */}
      <section className="py-14 bg-navy-900">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Monthly Capacity', value: '800 MT', desc: 'Steel fabrication' },
              { label: 'Plant Area', value: '120,000+', desc: 'Square feet' },
              { label: 'Machines', value: '50+', desc: 'CNC & automated' },
              { label: 'Crane Capacity', value: '50T', desc: 'Maximum lift' },
            ].map((item) => (
              <div key={item.label} className="glass-card p-6 text-center">
                <div className="font-heading text-3xl font-black text-orange-400">{item.value}</div>
                <div className="text-white font-semibold mt-1">{item.label}</div>
                <div className="text-steel-400 text-xs mt-1">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
