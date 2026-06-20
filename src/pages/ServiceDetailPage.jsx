import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import InquiryForm from '../components/InquiryForm';
import { SERVICES } from '../data/services';
import { useState } from 'react';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState(null);

  if (!service) return <Navigate to="/services" replace />;

  const related = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{service.title} | SteelForce Industries</title>
        <meta name="description" content={service.shortDesc} />
      </Helmet>

      <PageHero
        badge="Our Services"
        title={service.title}
        subtitle={service.shortDesc}
        image={service.heroImage}
      />

      {/* ── OVERVIEW ── */}
      <section className="section-py bg-navy-900">
        <div className="container grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">Service Overview</span>
            <h2 className="font-heading text-4xl font-black text-white mb-5">What We <span className="gradient-text">Provide</span></h2>
            <p className="text-steel-400 leading-relaxed text-lg">{service.description}</p>
          </div>
          {/* Quick facts */}
          <div className="glass-card p-6 h-fit">
            <h4 className="font-heading text-xl font-bold text-white mb-4 border-b border-orange-500/20 pb-3">Quick Facts</h4>
            <ul className="space-y-3">
              {[
                { label: 'Industries', value: service.industries.join(', ') },
                { label: 'Process Steps', value: `${service.process.length} stage process` },
                { label: 'Lead Time', value: 'Project-specific' },
                { label: 'Certification', value: 'ISO 9001:2015' },
              ].map(({ label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-orange-400 mt-2 shrink-0" />
                  <div>
                    <p className="text-steel-500 text-xs uppercase tracking-wide">{label}</p>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-orange w-full justify-center mt-6 text-sm">
              Get a Quote <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">Why Choose This Service</span>
            <h2 className="font-heading text-4xl font-black text-white">Key <span className="gradient-text">Benefits</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 glass-card p-5"
              >
                <FiCheckCircle className="text-orange-400 shrink-0 mt-0.5" size={20} />
                <span className="text-steel-300 text-sm">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS TIMELINE ── */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">How We Work</span>
            <h2 className="font-heading text-4xl font-black text-white">Our <span className="gradient-text">Process</span></h2>
          </div>
          <div className="relative">
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-orange-500/20 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {service.process.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-orange-500 text-white font-heading font-black text-lg flex items-center justify-center mx-auto mb-4 relative z-10 shadow-lg shadow-orange-500/30">
                    {step.step}
                  </div>
                  <h4 className="font-heading text-base font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-steel-400 text-xs leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES SERVED ── */}
      <section className="py-14 bg-navy-800">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-black text-white">Industries <span className="gradient-text">Served</span></h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {service.industries.map((ind) => (
              <span key={ind} className="bg-navy-700 border border-orange-500/20 text-steel-300 px-5 py-2.5 rounded-full text-sm font-medium hover:border-orange-500/50 hover:text-orange-300 transition-all">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECT GALLERY SLIDER ── */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-black text-white">Project <span className="gradient-text">Gallery</span></h2>
          </div>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 3500 }}
            pagination={{ clickable: true }}
            navigation
            className="pb-12"
          >
            {[service.heroImage, service.image, ...SERVICES.filter(s => s.slug !== slug).map(s => s.image)].slice(0, 5).map((img, i) => (
              <SwiperSlide key={i}>
                <div className="rounded-xl overflow-hidden h-64">
                  <img src={img} alt={`${service.title} project ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section-py bg-navy-800">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-black text-white">Frequently Asked <span className="gradient-text">Questions</span></h2>
          </div>
          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-white font-semibold text-sm pr-4">{faq.q}</span>
                  <span className={`text-orange-400 text-xl transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-5 pb-5"
                  >
                    <p className="text-steel-400 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INQUIRY FORM ── */}
      <section className="section-py bg-navy-900">
        <div className="container max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl font-black text-white">Inquire About <span className="gradient-text">{service.title}</span></h2>
            <p className="text-steel-400 mt-2">Fill out the form and we'll get back to you within 24 hours.</p>
          </div>
          <div className="glass-card p-8">
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* ── RELATED SERVICES ── */}
      <section className="py-14 bg-navy-800">
        <div className="container">
          <h2 className="font-heading text-2xl font-bold text-white mb-8">Related <span className="gradient-text">Services</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((s) => (
              <Link key={s.id} to={`/services/${s.slug}`} className="glass-card overflow-hidden card-hover group">
                <div className="h-40 overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-4">
                  <h4 className="font-heading text-lg font-bold text-white mb-1">{s.title}</h4>
                  <span className="text-orange-400 text-sm flex items-center gap-1">Learn More <FiArrowRight size={12} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
