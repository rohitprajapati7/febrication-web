import { Helmet } from 'react-helmet-async';
import { FiPhone, FiMail, FiMapPin, FiClock, FiMessageSquare } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import PageHero from '../components/PageHero';
import InquiryForm from '../components/InquiryForm';
import { COMPANY } from '../config/company';
import { motion } from 'framer-motion';

const DEPT_CONTACTS = [
  { dept: 'Sales & Quotations', name: 'Rajan Mehta', phone: '+91 98765 43210', email: 'sales@steelforce.in' },
  { dept: 'Project Management', name: 'Suresh Patil', phone: '+91 97654 32109', email: 'projects@steelforce.in' },
  { dept: 'Quality & Inspection', name: 'Kavita Joshi', phone: '+91 96543 21098', email: 'quality@steelforce.in' },
  { dept: 'HR & Careers', name: 'Neha Singh', phone: '+91 95432 10987', email: 'hr@steelforce.in' },
];

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Us | SteelForce Industries</title>
        <meta name="description" content="Contact SteelForce Industries — Phone, email, WhatsApp, or visit us at Pune MIDC. Get a free fabrication quote today." />
      </Helmet>

      <PageHero
        badge="Get In Touch"
        title="Contact SteelForce Industries"
        subtitle="Ready to start your project? Reach out to our expert team for a free consultation and detailed quotation."
      />

      {/* Contact Details & Form */}
      <section className="section-py bg-navy-900">
        <div className="container grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div>
            <h2 className="font-heading text-3xl font-black text-white mb-6">How to Reach <span className="gradient-text">Us</span></h2>
            <div className="space-y-5 mb-10">
              {[
                { icon: FiMapPin, label: 'Visit Us', value: `${COMPANY.address.line1}, ${COMPANY.address.line2}`, href: '#map' },
                { icon: FiPhone, label: 'Call Us', value: `${COMPANY.phone} / ${COMPANY.phone2}`, href: `tel:${COMPANY.phone}` },
                { icon: FiMail, label: 'Email Us', value: `${COMPANY.email} / ${COMPANY.email2}`, href: `mailto:${COMPANY.email}` },
                { icon: FiClock, label: 'Working Hours', value: 'Mon–Sat: 9:00 AM – 6:30 PM', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 glass-card hover:border-orange-500/30 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 group-hover:bg-orange-500 group-hover:border-orange-500 transition-colors">
                    <Icon className="text-orange-400 group-hover:text-white transition-colors" size={18} />
                  </div>
                  <div>
                    <p className="text-steel-500 text-xs uppercase tracking-wide">{label}</p>
                    <p className="text-white font-medium mt-0.5">{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent('Hello! I need a fabrication quotation.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded font-semibold transition-colors mb-10"
            >
              <FaWhatsapp size={22} />
              Chat on WhatsApp
            </a>

            {/* Dept Contacts */}
            <h3 className="font-heading text-2xl font-bold text-white mb-4">Department Contacts</h3>
            <div className="space-y-3">
              {DEPT_CONTACTS.map((dc) => (
                <div key={dc.dept} className="glass-card p-4">
                  <p className="text-orange-400 text-xs font-semibold uppercase tracking-wide mb-1">{dc.dept}</p>
                  <p className="text-white font-semibold">{dc.name}</p>
                  <div className="flex gap-4 mt-1 text-steel-400 text-sm">
                    <a href={`tel:${dc.phone}`} className="hover:text-orange-400 transition-colors">{dc.phone}</a>
                    <a href={`mailto:${dc.email}`} className="hover:text-orange-400 transition-colors">{dc.email}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <div className="glass-card p-6 md:p-8 mb-8">
              <h3 className="font-heading text-2xl font-bold text-white mb-2">Send Us an Inquiry</h3>
              <p className="text-steel-400 text-sm mb-6">We respond within 24 business hours.</p>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section id="map" className="h-80 md:h-[500px] relative">
        <iframe
          src={COMPANY.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="SteelForce Industries Location"
          className="w-full h-full"
        />
        {/* Overlay card */}
        <div className="absolute top-5 left-5 glass-card p-4 max-w-xs">
          <p className="font-heading font-bold text-white">SteelForce Industries</p>
          <p className="text-steel-400 text-xs mt-1">{COMPANY.address.line1}</p>
          <p className="text-steel-400 text-xs">{COMPANY.address.line2}</p>
        </div>
      </section>
    </>
  );
}
