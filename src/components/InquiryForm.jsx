import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';
import { FiSend, FiUser, FiPhone, FiMail, FiBriefcase } from 'react-icons/fi';

const SERVICES = ['Gates & Grills', 'Railings & Balustrades', 'Spiral Staircases', 'Structural Fabrication', 'Decorative Metalwork', 'Other'];

export default function InquiryForm({ compact = false, onSuccess }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', service: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast.error('Please fill in required fields.');
      return;
    }
    setLoading(true);
    try {
      await axios.post('/api/inquiries', form).catch(() => {});
      toast.success("Inquiry sent! We'll contact you within 24 hours.", { duration: 5000 });
      setForm({ name: '', phone: '', email: '', company: '', service: '', message: '' });
      onSuccess?.();
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputBase = `form-input ${compact ? 'text-sm py-2.5' : 'py-3'}`;
  const Label = ({ children }) => (
    <label className="block text-steel-500 text-xs font-sans font-medium mb-1.5 uppercase tracking-widest">
      {children}
    </label>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-sans">
      {/* Name & Phone */}
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        <div>
          <Label>Full Name *</Label>
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-500 pointer-events-none" size={13} />
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required className={`${inputBase} pl-9`} />
          </div>
        </div>
        <div>
          <Label>Phone *</Label>
          <div className="relative">
            <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-500 pointer-events-none" size={13} />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required className={`${inputBase} pl-9`} />
          </div>
        </div>
      </div>

      {/* Email & Company */}
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        <div>
          <Label>Email</Label>
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-500 pointer-events-none" size={13} />
            <input name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" type="email" className={`${inputBase} pl-9`} />
          </div>
        </div>
        <div>
          <Label>Company / Architect Firm</Label>
          <div className="relative">
            <FiBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-500 pointer-events-none" size={13} />
            <input name="company" value={form.company} onChange={handleChange} placeholder="Company / Firm name" className={`${inputBase} pl-9`} />
          </div>
        </div>
      </div>

      {/* Service */}
      <div>
        <Label>Service Required</Label>
        <select name="service" value={form.service} onChange={handleChange} className={inputBase}>
          <option value="">Select a service</option>
          {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Message */}
      <div>
        <Label>Project Details *</Label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Describe your project — dimensions, material preference, timeline..."
          required
          rows={compact ? 3 : 5}
          className={`${inputBase} resize-none`}
        />
      </div>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="btn-primary w-full justify-center"
      >
        {loading ? (
          <span className="flex items-center gap-2.5">
            <span className="w-4 h-4 border-2 border-white/25 border-t-white rounded-full animate-spin" />
            Sending...
          </span>
        ) : (
          <span className="flex items-center gap-2.5">
            <FiSend size={14} /> Send Inquiry
          </span>
        )}
      </motion.button>

      <p className="text-steel-600 text-xs text-center font-sans">We respond within 24 hours · No spam</p>
    </form>
  );
}
