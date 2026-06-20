import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { FiUpload, FiBriefcase, FiMapPin, FiClock, FiCheckCircle } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { CAREERS } from '../data/data';

const BENEFITS = [
  { icon: '💰', title: 'Competitive Salary', desc: 'Industry-leading compensation packages with performance bonuses.' },
  { icon: '📈', title: 'Career Growth', desc: 'Clear career progression paths with regular skill development programs.' },
  { icon: '🏥', title: 'Health Insurance', desc: 'Comprehensive health coverage for you and your family.' },
  { icon: '🎓', title: 'Training & Development', desc: 'AWS, ASNT, and other professional certifications sponsored by us.' },
  { icon: '🕐', title: 'Work-Life Balance', desc: '5-day work week with flexible timing for eligible roles.' },
  { icon: '🏆', title: 'Employee Recognition', desc: 'Annual awards, long-service recognition, and team celebrations.' },
];

export default function CareersPage() {
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', experience: '', message: '' });
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { toast.error('Please fill in required fields.'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500)); // simulate API
    toast.success('Application submitted! We\'ll contact you within 5 business days.', { duration: 6000 });
    setForm({ name: '', email: '', phone: '', experience: '', message: '' });
    setResume(null);
    setSelected(null);
    setLoading(false);
  };

  return (
    <>
      <Helmet>
        <title>Careers | SteelForce Industries</title>
        <meta name="description" content="Join the SteelForce Industries team — exciting career opportunities in structural engineering, welding, quality, and business development." />
      </Helmet>

      <PageHero
        badge="Join Our Team"
        title="Build Your Career with Us"
        subtitle="Work with India's most respected industrial fabrication company. Exciting opportunities for engineers, welders, quality experts, and business developers."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
      />

      {/* Benefits */}
      <section className="section-py bg-navy-900">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-black text-white">Why Join <span className="gradient-text">SteelForce?</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-6 card-hover">
                <div className="text-4xl mb-4">{b.icon}</div>
                <h4 className="font-heading text-xl font-bold text-white mb-2">{b.title}</h4>
                <p className="text-steel-400 text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-black text-white">Current <span className="gradient-text">Openings</span></h2>
          </div>
          <div className="space-y-5">
            {CAREERS.map((job, i) => (
              <motion.div key={job.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass-card p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-heading text-xl font-bold text-white">{job.title}</h3>
                      <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded font-semibold">{job.type}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-steel-400 mb-3">
                      <span className="flex items-center gap-1"><FiBriefcase size={13} /> {job.department}</span>
                      <span className="flex items-center gap-1"><FiMapPin size={13} /> {job.location}</span>
                      <span className="flex items-center gap-1"><FiClock size={13} /> {job.experience}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((s) => (
                        <span key={s} className="text-xs bg-navy-700 border border-orange-500/20 text-steel-300 px-2 py-0.5 rounded">{s}</span>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => setSelected(job)} className="btn-orange shrink-0 text-sm">Apply Now</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-6 w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-heading text-2xl font-bold text-white">Apply — {selected.title}</h3>
                <p className="text-steel-400 text-sm">{selected.department} · {selected.location}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-steel-400 hover:text-white text-2xl">×</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[{ label: 'Full Name *', name: 'name', type: 'text', placeholder: 'Your full name' }, { label: 'Email *', name: 'email', type: 'email', placeholder: 'your@email.com' }, { label: 'Phone *', name: 'phone', type: 'text', placeholder: '+91 98765 43210' }, { label: 'Years of Experience', name: 'experience', type: 'text', placeholder: 'e.g. 5 years' }].map((f) => (
                <div key={f.name}>
                  <label className="block text-steel-400 text-xs font-medium mb-1.5 uppercase tracking-wide">{f.label}</label>
                  <input name={f.name} type={f.type} value={form[f.name]} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })} placeholder={f.placeholder} className="w-full bg-navy-800 border border-steel-500/20 text-white placeholder-steel-500 rounded px-3 py-2.5 text-sm" />
                </div>
              ))}
              <div>
                <label className="block text-steel-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Cover Message</label>
                <textarea name="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Why are you interested in this role?" rows={3} className="w-full bg-navy-800 border border-steel-500/20 text-white placeholder-steel-500 rounded px-3 py-2.5 text-sm resize-none" />
              </div>
              <div>
                <label className="block text-steel-400 text-xs font-medium mb-2 uppercase tracking-wide">Upload Resume</label>
                <label className="flex items-center gap-3 p-3 border border-dashed border-steel-500/30 rounded cursor-pointer hover:border-orange-500/40 transition-colors">
                  <FiUpload className="text-orange-400" />
                  <span className="text-steel-400 text-sm">{resume ? resume.name : 'Click to upload PDF/DOC'}</span>
                  <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files[0])} />
                </label>
              </div>
              <button type="submit" disabled={loading} className="btn-orange w-full justify-center">
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </motion.div>
        </div>
      )}

      <CTABanner />
    </>
  );
}
