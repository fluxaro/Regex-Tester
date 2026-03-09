import { motion } from 'framer-motion';
import { FaCode } from 'react-icons/fa';

interface RegexInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const RegexInput = ({ value, onChange, error }: RegexInputProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-3">
        <FaCode className="w-5 h-5 text-accent" />
        <label className="text-sm font-semibold text-gray-200">Regex Pattern</label>
      </div>
      
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter your regex pattern..."
          className={`w-full bg-black/30 border ${
            error ? 'border-error' : 'border-white/20'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-mono`}
        />
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2 text-sm text-error"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
};

export default RegexInput;
