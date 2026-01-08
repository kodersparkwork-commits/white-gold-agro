import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export function WhatsAppFloat() {
  const phoneNumber = "919876543210"; // Placeholder number
  const message = "Hello, I would like to know more about your products.";

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20bd5a] transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <FaWhatsapp size={28} />
      <span className="sr-only">Chat on WhatsApp</span>
    </motion.a>
  );
}
