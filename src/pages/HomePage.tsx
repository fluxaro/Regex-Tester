import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaLightbulb } from 'react-icons/fa';
import RegexInput from '../components/RegexInput';
import TextInput from '../components/TextInput';
import FlagToggle from '../components/FlagToggle';
import MatchResults from '../components/MatchResults';
import ToastNotification from '../components/ToastNotification';
import { evaluateRegex } from '../utils/regexEvaluator';
import { saveToHistory, getSettings } from '../utils/storage';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const settings = getSettings();
  const [pattern, setPattern] = useLocalStorage('current_pattern', '');
  const [text, setText] = useLocalStorage('current_text', '');
  const [flags, setFlags] = useState(settings.defaultFlags);
  const [toast, setToast] = useState({ message: '', isVisible: false });

  const result = evaluateRegex(pattern, text, flags);

  useEffect(() => {
    if (result.isValid && pattern && text && result.totalMatches > 0) {
      if (settings.autoSave) {
        saveToHistory(pattern, flags, text, result.totalMatches);
      }
    }
  }, [pattern, text, flags, result.isValid, result.totalMatches, settings.autoSave]);

  const handleClear = () => {
    setPattern('');
    setText('');
    setFlags(settings.defaultFlags);
  };

  const handleGenerateExample = () => {
    navigate('/examples');
  };

  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-white mb-2">
          Premium Regex Tester
        </h2>
        <p className="text-gray-400">
          Test and validate your regular expressions in real-time
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 space-y-6">
          <RegexInput
            value={pattern}
            onChange={setPattern}
            error={!result.isValid ? result.error : undefined}
          />
          
          <TextInput value={text} onChange={setText} />
          
          <MatchResults
            text={text}
            matches={result.matches}
            onCopy={() => showToast('Matches copied to clipboard!')}
          />
        </div>

        <div className="space-y-6">
          <FlagToggle flags={flags} onChange={setFlags} />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg space-y-3"
          >
            <button
              onClick={handleGenerateExample}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-accent/20 hover:bg-accent/30 border border-accent/30 rounded-lg text-accent font-semibold transition-all"
            >
              <FaLightbulb className="w-5 h-5" />
              Browse Examples
            </button>
            
            <button
              onClick={handleClear}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-error/20 hover:bg-error/30 border border-error/30 rounded-lg text-error font-semibold transition-all"
            >
              <FaTrash className="w-5 h-5" />
              Clear All
            </button>
          </motion.div>

          {result.isValid && result.totalMatches > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-accent/20 to-blue-500/20 backdrop-blur-lg rounded-xl border border-accent/30 p-6 shadow-lg"
            >
              <div className="text-center">
                <div className="text-5xl font-bold text-accent mb-2">
                  {result.totalMatches}
                </div>
                <div className="text-gray-300 text-sm">
                  {result.totalMatches === 1 ? 'Match Found' : 'Matches Found'}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <ToastNotification
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
};

export default HomePage;
