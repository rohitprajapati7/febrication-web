import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPhone } from 'react-icons/fi';
import { COMPANY } from '../config/company';

export default function CTABanner({ title, subtitle, showQuote = true, showCall = true }) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #0B1829 0%, #112238 55%, #162A47 100%)',
        }}
      />
      {/* Pattern */}
      <div className="absolute inset-0 pattern-diagonal opacity-50" />
      {/* Left accent bar */}
      <div className="absolute left-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-orange-500/40 to-transparent" />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag justify-center mb-4">Let's Create Together</div>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
            {title || (
              <>Ready to Start Your{' '}
              <em className="font-elegant not-italic text-orange-400">Next Project?</em></>
            )}
          </h2>
          <p className="text-steel-400 font-sans font-light text-lg max-w-xl mx-auto mb-10">
            {subtitle || `Talk to our fabrication experts. Free consultation, honest pricing, and ${COMPANY.stats[0].value}+ years of proven quality.`}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {showQuote && (
              <Link to="/contact" className="btn-primary">
                Get Free Quote <FiArrowRight size={14} />
              </Link>
            )}
            {showCall && (
              <a href={`tel:${COMPANY.phone}`} className="btn-outline">
                <FiPhone size={14} /> {COMPANY.phone}
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
