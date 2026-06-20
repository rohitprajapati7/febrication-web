import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCheckCircle, FiMapPin } from 'react-icons/fi';
import { useInView } from 'react-intersection-observer';
import AnimatedCounter from '../components/AnimatedCounter';
import CTABanner from '../components/CTABanner';
import InquiryForm from '../components/InquiryForm';
import { COMPANY } from '../config/company';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { TESTIMONIALS } from '../data/data';

const HERO_SLIDES = [
  {
    tag: 'Ahmedabad · Since the 1960s',
    title: 'Crafting Steel,',
    italic: 'Building Legacy.',
    subtitle: 'Trusted by top architects across India for precision-crafted gates, railings, spiral staircases, and structural fabrication.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80',
    cta: { label: 'Explore Our Work', path: '/projects' },
  },
  {
    tag: 'Precision · Passion · Perfection',
    title: 'Every Weld, a',
    italic: 'Work of Art.',
    subtitle: 'From ornamental gates to structural sheds — 60+ years of fabrication excellence delivered across India.',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1920&q=80',
    cta: { label: 'Our Services', path: '/services' },
  },
  {
    tag: '1,200+ Projects Delivered',
    title: 'Where Architecture',
    italic: 'Meets Metal.',
    subtitle: 'Spiral staircases, designer railings, custom gates and structural steel — fabricated with passion, delivered with precision.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80',
    cta: { label: 'Get Free Quote', path: '/contact' },
  },
];

function FadeUp({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Laxmi Iron Works | Precision Fabrication Experts — Ahmedabad</title>
        <meta name="description" content="Laxmi Iron Works — Trusted by top architects in Ahmedabad. Custom gates, railings, spiral staircases, and structural fabrication since the 1960s." />
        <meta property="og:title" content="Laxmi Iron Works | Precision Fabrication" />
        <meta property="og:description" content="Precision. Passion. Perfection. Leading fabrication experts delivering quality across India since the 1960s." />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: COMPANY.name,
          telephone: COMPANY.phone,
          email: COMPANY.email,
          slogan: COMPANY.tagline,
          address: {
            '@type': 'PostalAddress',
            streetAddress: COMPANY.address.line1,
            addressLocality: COMPANY.address.city,
            addressRegion: COMPANY.address.state,
            postalCode: COMPANY.address.pincode,
            addressCountry: 'IN',
          },
          foundingDate: '1960',
        })}</script>
      </Helmet>

      {/* ═══════════════════════════════════
          HERO
      ═══════════════════════════════════ */}
      <section className="relative h-screen min-h-[640px] max-h-[960px]">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          className="h-full"
        >
          {HERO_SLIDES.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full w-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/30" />
                {/* Subtle diagonal pattern */}
                <div className="absolute inset-0 pattern-diagonal opacity-60" />

                {/* Content */}
                <div className="container relative z-10 h-full flex items-center">
                  <div className="max-w-2xl">
                    {/* Tag */}
                    <motion.div
                      key={`tag-${i}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                      className="section-tag mb-5"
                    >
                      {slide.tag}
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                      key={`h1-${i}`}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.1 }}
                      className="font-display text-6xl md:text-7xl lg:text-8xl text-white leading-tight mb-3"
                    >
                      {slide.title}
                      <br />
                      <em className="font-elegant text-orange-400 not-italic">{slide.italic}</em>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                      key={`p-${i}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.2 }}
                      className="text-steel-300 text-lg font-sans font-light leading-relaxed mb-10 max-w-lg"
                    >
                      {slide.subtitle}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                      key={`cta-${i}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="flex flex-wrap gap-4"
                    >
                      <Link to={slide.cta.path} className="btn-primary">
                        {slide.cta.label} <FiArrowRight size={14} />
                      </Link>
                      <Link to="/contact" className="btn-outline">
                        Request Quote
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Bottom stats ribbon */}
                <div className="absolute bottom-0 left-0 right-0 bg-navy-950/85 backdrop-blur-md border-t border-white/5 py-4 hidden md:block">
                  <div className="container grid grid-cols-4 divide-x divide-white/8">
                    {COMPANY.stats.map((s) => (
                      <div key={s.label} className="text-center px-4">
                        <div className="font-display text-2xl text-orange-400">{s.value}{s.suffix}</div>
                        <div className="text-steel-500 text-xs font-sans mt-0.5">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ═══════════════════════════════════
          ABOUT PREVIEW
      ═══════════════════════════════════ */}
      <section className="section-py bg-navy-900">
        <div className="container grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <FadeUp>
            <div className="section-tag">About Laxmi Iron Works</div>
            <h2 className="font-display text-5xl md:text-6xl text-white mt-2 mb-5">
              Six Decades of{' '}
              <em className="font-elegant not-italic text-orange-400">Craftsmanship</em>
            </h2>
            <div className="divider-orange" />
            <p className="text-steel-400 font-sans leading-relaxed mb-4 font-light">
              Founded in the 1960s, Laxmi Iron Works has been a name synonymous with quality, precision, and reliability in the fabrication industry. What started as a small iron workshop in Ahmedabad has grown into a full-scale fabrication facility trusted by leading architects, builders, and contractors across India.
            </p>
            <p className="text-steel-400 font-sans leading-relaxed mb-8 font-light">
              From handcrafted ornamental gates to large-scale structural fabrication — every project we take on carries our legacy of precision and our promise of perfection.
            </p>
            <ul className="space-y-3 mb-8">
              {COMPANY.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-steel-300 font-sans text-sm">
                  <div className="w-1 h-1 rounded-full bg-orange-400 flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary">
              Our Story <FiArrowRight size={14} />
            </Link>
          </FadeUp>

          {/* Right — image collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-3 relative"
          >
            <div className="col-span-2 rounded-xl overflow-hidden h-60">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" alt="Fabrication work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
            </div>
            <div className="rounded-xl overflow-hidden h-44">
              <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80" alt="Metal work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
            </div>
            <div className="rounded-xl overflow-hidden h-44">
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" alt="Gates" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
            </div>
            {/* Floating label */}
            <div className="absolute -bottom-4 -right-4 glass-card px-5 py-4 text-center shadow-orange">
              <p className="font-display text-3xl text-orange-400">60+</p>
              <p className="text-steel-300 text-xs font-sans mt-0.5">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          STATS
      ═══════════════════════════════════ */}
      <section className="py-20 bg-navy-800 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pattern-diagonal opacity-40" />
        <div className="container relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {COMPANY.stats.map((stat) => (
            <AnimatedCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════
          SERVICES
      ═══════════════════════════════════ */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <FadeUp>
            <div className="text-center mb-14">
              <div className="section-tag justify-center">What We Craft</div>
              <h2 className="font-display text-5xl md:text-6xl text-white mt-3">
                Our Core{' '}
                <em className="font-elegant not-italic text-orange-400">Services</em>
              </h2>
              <div className="divider-orange mx-auto mt-0" />
              <p className="text-steel-400 font-sans font-light mt-4 max-w-xl mx-auto">
                From intricate ornamental gates to heavy structural sheds — complete iron and steel fabrication under one roof.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="glass-card overflow-hidden card-hover group"
              >
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="text-2xl mb-3">{service.icon}</div>
                  <h3 className="font-sans font-semibold text-white text-lg mb-2 tracking-tight">{service.title}</h3>
                  <p className="text-steel-400 text-sm font-sans font-light leading-relaxed mb-5 line-clamp-3">{service.shortDesc}</p>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-orange-400 text-sm font-sans font-medium flex items-center gap-2 hover:gap-3 transition-all duration-300 group/link"
                  >
                    Learn More
                    <FiArrowRight size={13} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}

            {/* View All card */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="glass-card flex flex-col items-center justify-center p-10 text-center border-dashed border-orange-500/20 card-hover"
            >
              <div className="w-14 h-14 rounded-full border border-orange-500/25 flex items-center justify-center mb-5">
                <FiArrowRight className="text-orange-400" size={20} />
              </div>
              <h3 className="font-sans font-semibold text-white mb-2">All Services</h3>
              <p className="text-steel-400 text-sm font-sans font-light mb-5">Explore our complete fabrication solutions</p>
              <Link to="/services" className="btn-primary text-sm py-2 px-5">View All</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          INDUSTRIES
      ═══════════════════════════════════ */}
      <section className="py-16 bg-navy-800">
        <div className="container">
          <FadeUp>
            <div className="text-center mb-10">
              <div className="section-tag justify-center">Sectors We Serve</div>
              <h2 className="font-display text-4xl md:text-5xl text-white mt-3">
                Industries We <em className="font-elegant not-italic text-orange-400">Serve</em>
              </h2>
            </div>
          </FadeUp>
          <div className="flex flex-wrap justify-center gap-3">
            {['Residential & Villas', 'Hotels & Hospitality', 'Commercial Offices', 'Retail & Showrooms', 'Industrial & Factories', 'Healthcare', 'Educational Institutions', 'Restaurants & Cafes'].map((ind, i) => (
              <motion.span
                key={ind}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-navy-700 border border-white/8 text-steel-300 hover:text-orange-300 hover:border-orange-500/30 px-5 py-2.5 rounded-full text-sm font-sans transition-all cursor-default"
              >
                {ind}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          PROJECTS SLIDER
      ═══════════════════════════════════ */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-5">
              <div>
                <div className="section-tag">Our Portfolio</div>
                <h2 className="font-display text-5xl md:text-6xl text-white mt-3">
                  Featured <em className="font-elegant not-italic text-orange-400">Projects</em>
                </h2>
                <div className="divider-orange" />
              </div>
              <Link to="/projects" className="btn-outline shrink-0">View All Projects <FiArrowRight size={14} /></Link>
            </div>
          </FadeUp>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            className="pb-12"
          >
            {PROJECTS.map((project) => (
              <SwiperSlide key={project.id}>
                <Link to={`/projects/${project.slug}`} className="block glass-card overflow-hidden card-hover group h-full">
                  <div className="h-60 overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-xs bg-orange-500 text-white px-3 py-1 rounded-full font-sans font-medium">{project.category}</span>
                    <span className="absolute top-3 right-3 text-xs text-white/60 font-sans">{project.year}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-sans font-semibold text-white text-base mb-1.5">{project.title}</h3>
                    <div className="flex items-center gap-1.5 text-steel-400 text-xs font-sans">
                      <FiMapPin size={11} className="text-orange-400/70" />
                      {project.location} · {project.client}
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ═══════════════════════════════════
          CERTIFICATIONS
      ═══════════════════════════════════ */}
      <section className="py-16 bg-navy-800">
        <div className="container">
          <FadeUp>
            <div className="text-center mb-10">
              <div className="section-tag justify-center">Quality Assured</div>
              <h2 className="font-display text-4xl text-white mt-3">Certifications & <em className="font-elegant not-italic text-orange-400">Standards</em></h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {COMPANY.certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center card-hover"
              >
                <div className="w-14 h-14 rounded-full border border-orange-500/25 flex items-center justify-center mx-auto mb-4">
                  <span className="font-sans font-semibold text-orange-400 text-xs leading-tight">{cert.name.split(':')[0]}</span>
                </div>
                <h4 className="font-sans font-semibold text-white text-sm mb-1">{cert.name}</h4>
                <p className="text-steel-500 text-xs font-sans">{cert.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════ */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <FadeUp>
            <div className="text-center mb-12">
              <div className="section-tag justify-center">Client Reviews</div>
              <h2 className="font-display text-5xl text-white mt-3">
                What Our Clients <em className="font-elegant not-italic text-orange-400">Say</em>
              </h2>
            </div>
          </FadeUp>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
            autoplay={{ delay: 5000 }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="glass-card p-6 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-orange-400 text-base">★</span>
                    ))}
                  </div>
                  {/* Opening quote */}
                  <div className="font-elegant text-5xl text-orange-500/20 leading-none mb-2">"</div>
                  <p className="text-steel-300 text-sm font-sans font-light leading-relaxed flex-1 mb-5">{t.text}</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-white font-sans font-medium text-sm">{t.name}</p>
                      <p className="text-steel-500 text-xs font-sans">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ═══════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════ */}
      <CTABanner />

      {/* ═══════════════════════════════════
          CONTACT PREVIEW
      ═══════════════════════════════════ */}
      <section className="section-py bg-navy-900">
        <div className="container grid lg:grid-cols-2 gap-14 items-start">
          <FadeUp>
            <div className="section-tag">Start a Project</div>
            <h2 className="font-display text-5xl md:text-6xl text-white mt-3 mb-3">
              Let's Build Something{' '}
              <em className="font-elegant not-italic text-orange-400">Beautiful.</em>
            </h2>
            <div className="divider-orange" />
            <p className="text-steel-400 font-sans font-light mb-8">Tell us about your project. Our team responds within 24 hours with a detailed consultation.</p>
            <div className="space-y-3">
              {[
                { label: 'Phone', value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
                { label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                { label: 'Location', value: `${COMPANY.address.city}, ${COMPANY.address.state}`, href: '#' },
              ].map(({ label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 p-4 bg-navy-800 rounded-xl border border-white/5 hover:border-orange-500/20 transition-colors group">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0 group-hover:scale-150 transition-transform" />
                  <div>
                    <p className="text-steel-500 text-xs font-sans uppercase tracking-widest">{label}</p>
                    <p className="text-white font-sans font-medium text-sm mt-0.5">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </FadeUp>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card p-7 md:p-9"
          >
            <InquiryForm />
          </motion.div>
        </div>
      </section>
    </>
  );
}
