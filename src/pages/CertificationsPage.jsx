import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiDownload, FiCheckCircle } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { CERTIFICATIONS } from '../data/data';

const QUALITY_STANDARDS = [
  { name: 'IS 2062', desc: 'Hot rolled medium and high tensile structural steel' },
  { name: 'AWS D1.1', desc: 'Structural welding code — Steel' },
  { name: 'ASME Section IX', desc: 'Welding and brazing qualifications' },
  { name: 'ASME Section VIII Div. 1', desc: 'Pressure vessel design and fabrication' },
  { name: 'IS 800', desc: 'General construction in steel' },
  { name: 'EN 1090', desc: 'Execution of steel structures' },
];

export default function CertificationsPage() {
  return (
    <>
      <Helmet>
        <title>Certifications & Quality Standards | SteelForce Industries</title>
        <meta name="description" content="SteelForce Industries holds ISO 9001, ISO 14001, ISO 45001, ASME U-Stamp, CE Marking, and AWS certifications." />
      </Helmet>

      <PageHero
        badge="Quality Assured"
        title="Certifications & Standards"
        subtitle="Our international certifications reflect our uncompromising commitment to quality, safety, and environmental responsibility."
        image="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1600&q=80"
      />

      {/* ISO Certificates */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-orange-400 font-heading text-sm uppercase tracking-widest font-semibold mb-3 block">Our Accreditations</span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white">ISO <span className="gradient-text">Certifications</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 card-hover"
              >
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 rounded-full bg-orange-500/10 border-2 border-orange-500/40 flex items-center justify-center shrink-0">
                    <span className="font-heading font-black text-orange-400 text-xs text-center leading-tight">
                      {cert.name.length > 8 ? cert.name.split(':')[0] : cert.name}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-bold text-white mb-1">{cert.name}</h3>
                    <p className="text-orange-400 text-sm font-medium mb-1">{cert.body}</p>
                    <p className="text-steel-400 text-sm mb-1">{cert.scope}</p>
                    <p className="text-steel-500 text-xs">Certified since {cert.year}</p>
                  </div>
                </div>
                <button className="mt-5 w-full btn-outline text-sm py-2 flex items-center justify-center gap-2" onClick={() => alert('Download certificate PDF')}>
                  <FiDownload size={14} /> Download Certificate
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-black text-white">Quality <span className="gradient-text">Standards</span> We Follow</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {QUALITY_STANDARDS.map((std, i) => (
              <motion.div
                key={std.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 glass-card p-5"
              >
                <FiCheckCircle className="text-orange-400 shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="font-heading text-lg font-bold text-white">{std.name}</p>
                  <p className="text-steel-400 text-sm">{std.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Standards */}
      <section className="section-py bg-navy-900">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl font-black text-white mb-6">Safety First Culture</h2>
          <p className="text-steel-400 mb-8 leading-relaxed">
            Safety is not just a policy at SteelForce — it's a culture. With ISO 45001:2018 certification and zero LTI record for 3+ consecutive years, our commitment to worker safety is measurable and proven.
          </p>
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: '0', label: 'Lost Time Injuries (2022–2024)' },
              { value: '180+', label: 'Safety-trained employees' },
              { value: '365', label: 'Days/year safety monitoring' },
            ].map((item) => (
              <div key={item.label} className="glass-card p-5">
                <div className="font-heading text-3xl font-black text-orange-400">{item.value}</div>
                <div className="text-steel-400 text-xs mt-2">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
