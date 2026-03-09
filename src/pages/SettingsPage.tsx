import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSave } from 'react-icons/fa';
import SettingsPanel from '../components/SettingsPanel';
import ToastNotification from '../components/ToastNotification';
import { getSettings, saveSettings } from '../utils/storage';
import type { Settings } from '../utils/storage';

const SettingsPage = () => {
  const [settings, setSettings] = useState<Settings>(getSettings());
  const [toast, setToast] = useState({ message: '', isVisible: false });

  const handleSave = () => {
    saveSettings(settings);
    showToast('Settings saved successfully!');
  };

  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
  };

  useEffect(() => {
    const savedSettings = getSettings();
    setSettings(savedSettings);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-white mb-2">Settings</h2>
        <p className="text-gray-400">
          Customize your regex testing experience
        </p>
      </motion.div>

      <SettingsPanel settings={settings} onChange={setSettings} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <button
          onClick={handleSave}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-accent/20 hover:bg-accent/30 border border-accent/30 rounded-xl text-accent font-semibold text-lg transition-all"
        >
          <FaSave className="w-5 h-5" />
          Save Settings
        </button>
      </motion.div>

      <ToastNotification
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
};

export default SettingsPage;
