import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import AnimatedCounter from '../components/AnimatedCounter';
import { COMPANY } from '../config/company';
import { TEAM } from '../data/data';

const TIMELINE = [
  { year: 1999, title: 'Founded', desc: 'Started as a small MS fabrication workshop in Bhosari, Pune with 5 employees.' },
  { year: 2004, title: 'First Major Project', desc: 'Secured our first large-scale structural steel project for Bajaj Auto\'s new plant.' },
  { year: 2008, title: 'ISO 9001 Certified', desc: 'Achieved ISO 9001 certification, formalizing our quality management systems.' },
  { year: 2012, title: 'Plant Expansion', desc: 'Expanded to a 120,000 sq ft facility with new CNC plasma and press brake equipment.' },
  { year: 2016, title: 'SS Fabrication Division', desc: 'Launched dedicated SS fabrication division for pharmaceutical and food-grade projects.' },
  { year: 2019, title: '1000+ Projects', desc: 'Crossed the milestone of 1,000 completed projects with 98%+ on-time delivery.' },
  { year: 2022, title: 'ASME U-Stamp', desc: 'Received ASME U-Stamp authorization for pressure vessel fabrication.' },
  { year: 2024, title: 'CE Marking', desc: 'Received CE Marking under EN 1090 for structural steel products for European market.' },
];

const VALUES = [
  { icon: '🎯', title: 'Quality First', desc: 'Every weld, every cut, every finish — inspected to international standards before delivery.' },
  { icon: '⏱️', title: 'On-Time Delivery', desc: '98.5% on-time delivery record across 1,200+ projects. We never compromise on commitments.' },
  { icon: '🛡️', title: 'Safety Always', desc: 'Zero-accident culture with rigorous safety training and ISO 45001 compliant systems.' },
  { icon: '💡', title: 'Innovation', desc: 'Continuously investing in new technology and processes to stay at the cutting edge.' },
  { icon: '🤝', title: 'Partnership', desc: 'We don\'t just fabricate — we become a long-term manufacturing partner for our clients.' },
  { icon: '🌱', title: 'Sustainability', desc: 'ISO 14001 certified environmental practices and responsible steel sourcing.' },
];

const GALLERY = [
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80',
  'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&q=80',
  'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=800&q=80',
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=81',
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | SteelForce Industries</title>
        <meta name="description" content="SteelForce Industries — 25 years of industrial fabrication excellence. Learn about our company history, mission, values, and leadership team." />
      </Helmet>

      <PageHero
        badge="About Us"
        title="25 Years of Engineering Excellence"
        subtitle="India's premier industrial fabrication company — trusted by 450+ clients across manufacturing, pharma, chemical, and infrastructure sectors."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
      />

      {/* ── COMPANY INTRO ── */}
      <section className="section-py bg-navy-900">
        <div className="container grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">Our Story</span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white mb-5">
              Built on <span className="gradient-text">Precision & Trust</span>
            </h2>
            <p className="text-steel-400 mb-4 leading-relaxed">
              What began as a 3,000 sq ft fabrication shed in 1999 has grown into a world-class industrial manufacturing facility spanning 120,000+ sq ft. SteelForce Industries was founded by Mr. Vikram Singh with a simple principle: deliver what you promise, and promise only what you can deliver.
            </p>
            <p className="text-steel-400 mb-4 leading-relaxed">
              Today, we employ 180+ professionals — engineers, certified welders, quality inspectors, and project managers — delivering complex fabrication projects across India and exporting to UAE, UK, and Southeast Asia.
            </p>
            <p className="text-steel-400 mb-8 leading-relaxed">
              Our 120,000 sq ft plant is equipped with CNC plasma cutters, automated SAW welding, CNC press brakes, shot blasting, and a fully equipped quality lab — making us one of the most comprehensively equipped fabrication shops in Western India.
            </p>
            <ul className="space-y-3">
              {['120,000+ sq ft state-of-the-art facility', 'CNC plasma, laser, and press brake equipment', 'Automated SAW and robotic welding', 'In-house NDT testing lab (UT, RT, MT, PT)'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-steel-300">
                  <FiCheckCircle className="text-orange-400 shrink-0" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80" alt="SteelForce facility" className="rounded-xl w-full h-96 object-cover" />
              <div className="absolute -bottom-6 -right-6 glass-card p-5 max-w-xs">
                <p className="font-heading text-3xl font-black text-orange-400">25+</p>
                <p className="text-white font-semibold">Years of Industrial Excellence</p>
                <p className="text-steel-400 text-sm">Since 1999 · Pune, India</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="section-py bg-navy-800">
        <div className="container grid md:grid-cols-2 gap-8">
          {[
            { badge: 'Our Mission', title: 'Mission', icon: '🎯', content: 'To deliver world-class industrial fabrication solutions that exceed client expectations in quality, safety, and timeliness — while continuously investing in technology, people, and processes to maintain our position as India\'s most trusted fabrication partner.' },
            { badge: 'Our Vision', title: 'Vision', icon: '🔭', content: 'To be recognized globally as a benchmark fabrication company — known for engineering precision, uncompromising quality, and a commitment to building infrastructure that powers the world\'s industries.' },
          ].map((item) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="glass-card p-8">
              <div className="text-5xl mb-5">{item.icon}</div>
              <span className="text-orange-400 text-sm uppercase tracking-widest font-semibold">{item.badge}</span>
              <h3 className="font-heading text-3xl font-black text-white my-3">{item.title}</h3>
              <p className="text-steel-400 leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">What We Stand For</span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white">Core <span className="gradient-text">Values</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-6 card-hover">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h4 className="font-heading text-xl font-bold text-white mb-2">{v.title}</h4>
                <p className="text-steel-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">Our Journey</span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white">Company <span className="gradient-text">History</span></h2>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-orange-500/20" />
            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:ml-auto md:pl-10'}`}
                >
                  {/* Dot */}
                  <div className={`absolute ${i % 2 === 0 ? 'left-0 md:right-[-5px] md:left-auto' : 'left-0 md:left-[-5px]'} top-3 w-3 h-3 rounded-full bg-orange-500 border-2 border-navy-900`} />
                  <div className="glass-card p-5">
                    <span className="text-orange-400 font-heading text-sm font-bold">{item.year}</span>
                    <h4 className="font-heading text-xl font-bold text-white mt-1 mb-2">{item.title}</h4>
                    <p className="text-steel-400 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="section-py bg-navy-900" id="team">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">The People Behind</span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white">Leadership <span className="gradient-text">Team</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card overflow-hidden card-hover text-center group">
                <div className="h-56 overflow-hidden">
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-5">
                  <h4 className="font-heading text-xl font-bold text-white mb-1">{member.name}</h4>
                  <p className="text-orange-400 text-sm font-semibold mb-2">{member.role}</p>
                  <p className="text-steel-500 text-xs">{member.experience} • {member.specialization}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE GALLERY ── */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="font-heading text-4xl font-black text-white">Our <span className="gradient-text">Facility</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY.map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`rounded-lg overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''} h-48`}>
                <img src={src} alt={`Facility ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 bg-navy-950 border-y border-orange-500/10">
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-10">
          {COMPANY.stats.map((stat) => <AnimatedCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />)}
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white">Why Choose <span className="gradient-text">SteelForce?</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              '25+ years of proven industry experience',
              'State-of-the-art 120,000 sq ft facility',
              '180+ skilled and certified professionals',
              'ISO 9001, 14001, 45001 certified',
              'On-time delivery with 98.5% success rate',
              'Competitive pricing with no quality compromise',
              'Single-point contact from design to delivery',
              'In-house NDT testing and quality lab',
              'Emergency / fast-track fabrication capability',
            ].map((reason, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-center gap-3 p-4 bg-navy-800 rounded-lg border border-orange-500/10 hover:border-orange-500/30 transition-colors">
                <FiCheckCircle className="text-orange-400 shrink-0" size={20} />
                <span className="text-steel-300 text-sm">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
