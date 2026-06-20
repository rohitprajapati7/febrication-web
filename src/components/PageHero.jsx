import { motion } from 'framer-motion';
import Breadcrumbs from './Breadcrumbs';

export default function PageHero({ badge, title, subtitle, image }) {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* BG Image */}
      {image && (
        <>
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          {/* Rich gradient overlay — left heavy */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/97 via-navy-900/88 to-navy-900/50" />
        </>
      )}
      {!image && <div className="absolute inset-0 bg-navy-950" />}

      {/* Diagonal pattern */}
      <div className="absolute inset-0 pattern-diagonal opacity-40" />

      {/* Vertical orange accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-orange-500/40 to-transparent" />

      <div className="container relative z-10">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs />
        </div>

        {/* Badge */}
        {badge && (
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="section-tag mb-4"
          >
            {badge}
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display text-5xl md:text-6xl lg:text-7xl text-white max-w-3xl mb-4"
        >
          {title}
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="divider-orange origin-left"
        />

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-steel-300 font-sans font-light text-lg max-w-2xl mt-0"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
