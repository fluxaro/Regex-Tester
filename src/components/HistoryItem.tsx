import { motion } from 'framer-motion';
import { FaClock, FaCopy, FaTrash } from 'react-icons/fa';
import type { HistoryItem as HistoryItemType } from '../utils/storage';

interface HistoryItemProps {
  item: HistoryItemType;
  onSelect: () => void;
  onDelete: () => void;
  onCopy: () => void;
}

const HistoryItem = ({ item, onSelect, onDelete, onCopy }: HistoryItemProps) => {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-4 shadow-lg hover:border-accent/50 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <FaClock className="w-4 h-4 text-gray-400" />
            <span className="text-xs text-gray-400">{formatDate(item.timestamp)}</span>
            <span className="text-xs px-2 py-0.5 bg-accent/20 text-accent rounded-full border border-accent/30">
              {item.matchCount} {item.matchCount === 1 ? 'match' : 'matches'}
            </span>
          </div>
          
          <div className="bg-black/30 rounded-lg p-3 border border-white/10 mb-2">
            <p className="text-xs text-gray-500 mb-1">Pattern:</p>
            <code className="text-sm text-accent font-mono break-all">{item.pattern}</code>
            {item.flags && (
              <span className="ml-2 text-xs text-gray-400">/{item.flags}</span>
            )}
          </div>
          
          <div className="bg-black/30 rounded-lg p-3 border border-white/10">
            <p className="text-xs text-gray-500 mb-1">Text:</p>
            <code className="text-sm text-gray-300 font-mono line-clamp-2">{item.text}</code>
          </div>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={onSelect}
          className="flex-1 px-3 py-2 bg-accent/20 hover:bg-accent/30 border border-accent/30 rounded-lg text-accent text-sm transition-all"
        >
          Load
        </button>
        <button
          onClick={onCopy}
          className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 transition-all"
        >
          <FaCopy className="w-4 h-4" />
        </button>
        <button
          onClick={onDelete}
          className="px-3 py-2 bg-error/20 hover:bg-error/30 border border-error/30 rounded-lg text-error transition-all"
        >
          <FaTrash className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default HistoryItem;
