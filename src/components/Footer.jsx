import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { COMPANY } from '../config/company';

const QUICK_LINKS = [
  { label: 'About Us', path: '/about' },
  { label: 'Our Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Machinery', path: '/machinery' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'Gates & Grills', path: '/services/gates-grills' },
  { label: 'Railings & Balustrades', path: '/services/railings-balustrades' },
  { label: 'Spiral Staircases', path: '/services/spiral-staircases' },
  { label: 'Structural Fabrication', path: '/services/structural-fabrication' },
  { label: 'Decorative Metalwork', path: '/services/decorative-metalwork' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5">
      {/* Top CTA strip */}
      <div className="border-b border-white/5 py-6 bg-orange-500/5">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display text-2xl text-white">Ready to start your project?</p>
            <p className="text-steel-400 text-sm font-sans font-light mt-0.5">Get a free consultation from our expert fabricators.</p>
          </div>
          <Link to="/contact" className="btn-primary shrink-0">
            Get Free Quote <FiArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="container py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand column */}
        <div>
          <Link to="/" className="flex items-center gap-3 mb-6 group">
            <div className="w-9 h-9 rounded-full border border-orange-500/40 flex items-center justify-center bg-orange-500/8">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="8" width="16" height="3" rx="0.5" fill="#E8621A" opacity="0.9"/>
                <rect x="4" y="3" width="3" height="14" rx="0.5" fill="#E8621A" opacity="0.7"/>
                <rect x="13" y="3" width="3" height="14" rx="0.5" fill="#E8621A" opacity="0.7"/>
              </svg>
            </div>
            <div>
              <div className="font-display text-white text-lg leading-tight">Laxmi Iron Works</div>
              <div className="text-orange-400/60 text-[9px] tracking-widest uppercase font-sans mt-0.5">Since the 1960s</div>
            </div>
          </Link>
          <p className="text-steel-500 text-sm font-sans font-light leading-relaxed mb-6">
            Trusted by top architects in Ahmedabad. Delivering precision fabrication across India since the 1960s.
          </p>
          {/* Tagline */}
          <p className="font-elegant text-orange-400/70 text-base italic mb-6">Precision. Passion. Perfection.</p>
          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {[
              { icon: FaInstagram, href: COMPANY.social.instagram, label: 'Instagram' },
              { icon: FaFacebook, href: COMPANY.social.facebook, label: 'Facebook' },
              { icon: FaLinkedin, href: COMPANY.social.linkedin, label: 'LinkedIn' },
              { icon: FaYoutube, href: COMPANY.social.youtube, label: 'YouTube' },
              { icon: FaWhatsapp, href: `https://wa.me/${COMPANY.whatsapp}`, label: 'WhatsApp' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-full bg-navy-700 border border-white/8 flex items-center justify-center text-steel-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-widest mb-5 pb-2 border-b border-white/5">Quick Links</h4>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-steel-500 text-sm font-sans hover:text-orange-400 flex items-center gap-2 transition-colors group">
                  <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300">
                    <FiArrowRight size={11} />
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-widest mb-5 pb-2 border-b border-white/5">Services</h4>
          <ul className="space-y-2.5">
            {SERVICE_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-steel-500 text-sm font-sans hover:text-orange-400 flex items-center gap-2 transition-colors group">
                  <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300">
                    <FiArrowRight size={11} />
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-widest mb-3 pb-2 border-b border-white/5">Certifications</h4>
            <div className="flex flex-wrap gap-1.5">
              {COMPANY.certifications.map((c) => (
                <span key={c.name} className="text-xs bg-navy-700 border border-white/8 text-steel-400 px-2.5 py-1 rounded-full font-sans">
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-widest mb-5 pb-2 border-b border-white/5">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <FiMapPin className="text-orange-400 mt-0.5 flex-shrink-0" size={15} />
              <p className="text-steel-500 text-sm font-sans font-light">
                {COMPANY.address.line1}<br />
                {COMPANY.address.line2}
              </p>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-orange-400 flex-shrink-0" size={15} />
              <a href={`tel:${COMPANY.phone}`} className="text-steel-500 text-sm font-sans hover:text-orange-400 transition-colors">{COMPANY.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <FiMail className="text-orange-400 flex-shrink-0" size={15} />
              <a href={`mailto:${COMPANY.email}`} className="text-steel-500 text-sm font-sans hover:text-orange-400 transition-colors">{COMPANY.email}</a>
            </li>
          </ul>

          {/* Mini map */}
          <div className="mt-5 rounded-xl overflow-hidden h-28 border border-white/5">
            <iframe
              src={COMPANY.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Laxmi Iron Works Location"
            />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-steel-600 text-xs font-sans">© {new Date().getFullYear()} Laxmi Iron Works, Ahmedabad. All rights reserved.</p>
          <p className="text-steel-600 text-xs font-sans font-light italic">Precision. Passion. Perfection.</p>
        </div>
      </div>
    </footer>
  );
}
