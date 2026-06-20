import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';

const PATH_LABELS = {
  about: 'About Us',
  services: 'Services',
  projects: 'Projects',
  machinery: 'Machinery',
  industries: 'Industries',
  gallery: 'Gallery',
  certifications: 'Certifications',
  careers: 'Careers',
  contact: 'Contact',
  'structural-fabrication': 'Structural Fabrication',
  'ms-fabrication': 'MS Fabrication',
  'ss-fabrication': 'SS Fabrication',
  'industrial-fabrication': 'Industrial Fabrication',
  'shed-fabrication': 'Shed Fabrication',
};

export default function Breadcrumbs() {
  const location = useLocation();
  const [crumbs, setCrumbs] = useState([]);

  useEffect(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    const built = parts.map((part, i) => ({
      label: PATH_LABELS[part] || part.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      path: '/' + parts.slice(0, i + 1).join('/'),
      isLast: i === parts.length - 1,
    }));
    setCrumbs(built);
  }, [location]);

  if (crumbs.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="py-3 bg-navy-800/50 border-b border-orange-500/10">
      <div className="container flex items-center gap-1.5 text-sm flex-wrap">
        <Link to="/" className="text-steel-400 hover:text-orange-400 transition-colors flex items-center gap-1">
          <FiHome size={13} /> Home
        </Link>
        {crumbs.map((crumb) => (
          <span key={crumb.path} className="flex items-center gap-1.5">
            <FiChevronRight size={12} className="text-steel-500" />
            {crumb.isLast ? (
              <span className="text-orange-400 font-medium">{crumb.label}</span>
            ) : (
              <Link to={crumb.path} className="text-steel-400 hover:text-orange-400 transition-colors">
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}
