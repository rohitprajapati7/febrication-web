import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiPhone, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { COMPANY } from '../config/company';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  {
    label: 'About', path: '/about',
    children: [
      { label: 'Our Story', path: '/about' },
      { label: 'Our Team', path: '/about#team' },
      { label: 'Certifications', path: '/certifications' },
      { label: 'Careers', path: '/careers' },
    ]
  },
  {
    label: 'Services', path: '/services',
    children: [
      { label: 'Gates & Grills', path: '/services/gates-grills' },
      { label: 'Railings & Balustrades', path: '/services/railings-balustrades' },
      { label: 'Spiral Staircases', path: '/services/spiral-staircases' },
      { label: 'Structural Fabrication', path: '/services/structural-fabrication' },
      { label: 'Decorative Metalwork', path: '/services/decorative-metalwork' },
    ]
  },
  { label: 'Projects', path: '/projects' },
  { label: 'Machinery', path: '/machinery' },
  {
    label: 'More', path: '#',
    children: [
      { label: 'Industries We Serve', path: '/industries' },
      { label: 'Gallery', path: '/gallery' },
      { label: 'Certifications', path: '/certifications' },
      { label: 'Careers', path: '/careers' },
    ]
  },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();
  const timerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaMenu(null);
  }, [location]);

  const handleMouseEnter = (label) => { clearTimeout(timerRef.current); setMegaMenu(label); };
  const handleMouseLeave = () => { timerRef.current = setTimeout(() => setMegaMenu(null), 150); };

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:block bg-navy-950 border-b border-white/5 py-2">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 text-steel-400 hover:text-orange-400 transition-colors text-xs font-sans">
              <FiPhone size={11} /> {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 text-steel-400 hover:text-orange-400 transition-colors text-xs font-sans">
              <FiMail size={11} /> {COMPANY.email}
            </a>
          </div>
          <div className="flex items-center gap-4 text-xs text-steel-500 font-sans">
            <span>Mon–Sat: 9 AM – 7 PM</span>
            <span className="text-orange-500/50">|</span>
            <span className="text-orange-400/80">Trusted by Architects since the 1960s</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-navy-900/96 backdrop-blur-xl shadow-xl shadow-black/20 border-b border-white/5'
            : 'bg-navy-900 border-b border-white/5'
        }`}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* ── LOGO ── */}
          <Link to="/" className="flex items-center gap-3.5 group">
            {/* Icon mark */}
            <div className="relative w-10 h-10 flex-shrink-0">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-orange-500/30 group-hover:border-orange-500/60 transition-colors" />
              {/* Inner fill */}
              <div className="absolute inset-[3px] rounded-full bg-orange-500/10 group-hover:bg-orange-500/20 transition-colors flex items-center justify-center">
                {/* Steel beam icon */}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="8" width="16" height="3" rx="0.5" fill="#E8621A" opacity="0.9"/>
                  <rect x="4" y="3" width="3" height="14" rx="0.5" fill="#E8621A" opacity="0.7"/>
                  <rect x="13" y="3" width="3" height="14" rx="0.5" fill="#E8621A" opacity="0.7"/>
                </svg>
              </div>
            </div>

            {/* Wordmark */}
            <div className="leading-none">
              <div className="font-display text-white text-xl tracking-tight group-hover:text-cream-100 transition-colors">
                Laxmi Iron Works
              </div>
              <div className="text-orange-400/70 text-[10px] font-sans tracking-overline uppercase mt-0.5 font-medium">
                Precision · Passion · Perfection
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && handleMouseEnter(link.label)}
                onMouseLeave={handleMouseLeave}
              >
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-1 px-3.5 py-2 text-sm font-sans font-medium rounded-sm transition-all duration-200 ${
                      isActive && link.path !== '#'
                        ? 'text-orange-400'
                        : 'text-steel-300 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                  {link.children && (
                    <FiChevronDown
                      size={13}
                      className={`transition-transform duration-200 opacity-60 ${megaMenu === link.label ? 'rotate-180' : ''}`}
                    />
                  )}
                </NavLink>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.children && megaMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute top-full left-0 mt-2 w-60 glass-card py-2 shadow-card"
                      onMouseEnter={() => clearTimeout(timerRef.current)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2.5 text-sm text-steel-300 hover:text-white hover:bg-orange-500/8 transition-all duration-200 font-sans"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden md:inline-flex btn-primary text-sm py-2.5 px-5">
              Get Quote
            </Link>
            <button
              className="lg:hidden text-steel-300 p-2 hover:text-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-navy-800 border-t border-white/5 overflow-hidden"
            >
              <div className="container py-4 space-y-0.5">
                {NAV_LINKS.map((link) => (
                  <div key={link.label}>
                    {link.children ? (
                      <>
                        <button
                          onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
                          className="w-full flex justify-between items-center px-3 py-3 text-sm font-medium text-steel-300 hover:text-white font-sans"
                        >
                          {link.label}
                          <FiChevronDown
                            className={`transition-transform duration-200 opacity-60 ${mobileExpanded === link.label ? 'rotate-180' : ''}`}
                            size={14}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileExpanded === link.label && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              className="overflow-hidden pl-5"
                            >
                              {link.children.map((child) => (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  className="block px-3 py-2.5 text-sm text-steel-400 hover:text-orange-400 border-l border-orange-500/15 hover:border-orange-500/50 transition-all font-sans"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink
                        to={link.path}
                        end={link.path === '/'}
                        className={({ isActive }) =>
                          `block px-3 py-3 text-sm font-medium font-sans ${isActive ? 'text-orange-400' : 'text-steel-300 hover:text-white'}`
                        }
                      >
                        {link.label}
                      </NavLink>
                    )}
                  </div>
                ))}
                <div className="pt-4 border-t border-white/5">
                  <Link to="/contact" className="btn-primary w-full justify-center text-sm py-3">
                    Get Free Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
