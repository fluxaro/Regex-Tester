import { motion } from 'framer-motion';
import { FaFlag } from 'react-icons/fa';

interface FlagToggleProps {
  flags: string;
  onChange: (flags: string) => void;
}

const flagOptions = [
  { flag: 'g', label: 'Global', description: 'Find all matches' },
  { flag: 'i', label: 'Ignore Case', description: 'Case insensitive' },
  { flag: 'm', label: 'Multiline', description: '^$ match line breaks' },
  { flag: 's', label: 'Dot All', description: '. matches newlines' },
  { flag: 'u', label: 'Unicode', description: 'Unicode support' },
  { flag: 'y', label: 'Sticky', description: 'Match from lastIndex' },
];

const FlagToggle = ({ flags, onChange }: FlagToggleProps) => {
  const toggleFlag = (flag: string) => {
    if (flags.includes(flag)) {
      onChange(flags.replace(flag, ''));
    } else {
      onChange(flags + flag);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-4">
        <FaFlag className="w-5 h-5 text-accent" />
        <label className="text-sm font-semibold text-gray-200">Regex Flags</label>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {flagOptions.map((option) => (
          <button
            key={option.flag}
            onClick={() => toggleFlag(option.flag)}
            className={`p-3 rounded-lg border transition-all ${
              flags.includes(option.flag)
                ? 'bg-accent/20 border-accent text-accent'
                : 'bg-black/20 border-white/10 text-gray-300 hover:bg-white/5'
            }`}
          >
            <div className="font-mono text-lg font-bold">{option.flag}</div>
            <div className="text-xs mt-1">{option.label}</div>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default FlagToggle;
