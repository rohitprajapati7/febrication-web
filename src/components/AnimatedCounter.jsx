import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';

export default function AnimatedCounter({ value, suffix = '', prefix = '', label }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="font-display text-5xl md:text-6xl text-white tracking-tight">
        {prefix}
        {inView ? <CountUp end={value} duration={2.5} separator="," /> : '0'}
        <span className="text-orange-400">{suffix}</span>
      </div>
      <div className="divider-orange mx-auto mt-3" style={{ width: '24px' }} />
      <p className="text-steel-500 text-xs font-sans font-medium uppercase tracking-widest mt-0">{label}</p>
    </motion.div>
  );
}
