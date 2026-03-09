import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

interface ExampleCardProps {
  title: string;
  description: string;
  pattern: string;
  sampleText: string;
  category: string;
  onClick: () => void;
}

const ExampleCard = ({ title, description, pattern, sampleText, category, onClick }: ExampleCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg cursor-pointer hover:border-accent/50 transition-all"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-xs px-2 py-1 bg-accent/20 text-accent rounded-full border border-accent/30">
            {category}
          </span>
          <h3 className="text-lg font-semibold text-white mt-2">{title}</h3>
        </div>
        <FaArrowRight className="w-5 h-5 text-accent" />
      </div>
      
      <p className="text-sm text-gray-400 mb-4">{description}</p>
      
      <div className="space-y-2">
        <div className="bg-black/30 rounded-lg p-3 border border-white/10">
          <p className="text-xs text-gray-500 mb-1">Pattern:</p>
          <code className="text-sm text-accent font-mono">{pattern}</code>
        </div>
        
        <div className="bg-black/30 rounded-lg p-3 border border-white/10">
          <p className="text-xs text-gray-500 mb-1">Sample:</p>
          <code className="text-sm text-gray-300 font-mono line-clamp-2">{sampleText}</code>
        </div>
      </div>
    </motion.div>
  );
};

export default ExampleCard;
