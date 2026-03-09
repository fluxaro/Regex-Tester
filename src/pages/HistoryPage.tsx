import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaHistory } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import HistoryItem from '../components/HistoryItem';
import ToastNotification from '../components/ToastNotification';
import { getHistory, clearHistory, deleteHistoryItem } from '../utils/storage';
import type { HistoryItem as HistoryItemType } from '../utils/storage';
import { copyToClipboard } from '../utils/clipboard';

const HistoryPage = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<HistoryItemType[]>([]);
  const [toast, setToast] = useState({ message: '', isVisible: false });

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleSelect = (item: HistoryItemType) => {
    localStorage.setItem('current_pattern', JSON.stringify(item.pattern));
    localStorage.setItem('current_text', JSON.stringify(item.text));
    navigate('/');
  };

  const handleDelete = (id: string) => {
    deleteHistoryItem(id);
    setHistory(getHistory());
    showToast('History item deleted');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      clearHistory();
      setHistory([]);
      showToast('History cleared');
    }
  };

  const handleCopy = async (item: HistoryItemType) => {
    const success = await copyToClipboard(item.pattern);
    if (success) {
      showToast('Pattern copied to clipboard!');
    }
  };

  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">History</h2>
          <p className="text-gray-400">
            Your recent regex patterns ({history.length} items)
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 px-4 py-2 bg-error/20 hover:bg-error/30 border border-error/30 rounded-lg text-error transition-all"
          >
            <FaTrash className="w-4 h-4" />
            Clear All
          </button>
        )}
      </motion.div>

      {history.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-12 shadow-lg text-center"
        >
          <FaHistory className="w-16 h-16 text-gray-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No History Yet</h3>
          <p className="text-gray-400 mb-6">
            Your tested regex patterns will appear here
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-accent/20 hover:bg-accent/30 border border-accent/30 rounded-lg text-accent font-semibold transition-all"
          >
            Start Testing
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {history.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <HistoryItem
                item={item}
                onSelect={() => handleSelect(item)}
                onDelete={() => handleDelete(item.id)}
                onCopy={() => handleCopy(item)}
              />
            </motion.div>
          ))}
        </div>
      )}

      <ToastNotification
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
};

export default HistoryPage;
