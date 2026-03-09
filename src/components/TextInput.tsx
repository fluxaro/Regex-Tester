import { motion } from 'framer-motion';
import { FaFileAlt } from 'react-icons/fa';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}

const TextInput = ({ value, onChange }: TextInputProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-3">
        <FaFileAlt className="w-5 h-5 text-accent" />
        <label className="text-sm font-semibold text-gray-200">Test String</label>
      </div>
      
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter text to test against your regex..."
        rows={8}
        className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-mono resize-none"
      />
    </motion.div>
  );
};

export default TextInput;
