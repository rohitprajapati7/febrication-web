import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { COMPANY } from '../config/company';

export default function WhatsAppButton() {
  const msg = encodeURIComponent('Hello! I am interested in your fabrication services. Please share more details.');
  return (
    <motion.a
      href={`https://wa.me/${COMPANY.whatsapp}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-14 right-5 z-40 w-12 h-12 bg-green-500 hover:bg-green-400 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/40 pulse-orange transition-colors"
      style={{ boxShadow: '0 0 0 0 rgba(34,197,94,0.4)' }}
    >
      <FaWhatsapp size={24} />
    </motion.a>
  );
}
