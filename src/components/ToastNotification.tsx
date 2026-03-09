import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';
import { useEffect } from 'react';

interface ToastNotificationProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

const ToastNotification = ({ message, isVisible, onClose }: ToastNotificationProps) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-lg p-4 flex items-center gap-3 min-w-[300px]"
        >
          <FaCheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
          <p className="text-white text-sm flex-1">{message}</p>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ToastNotification;
