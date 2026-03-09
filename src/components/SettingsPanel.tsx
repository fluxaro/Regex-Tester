import { motion } from 'framer-motion';
import { FaCog } from 'react-icons/fa';
import type { Settings } from '../utils/storage';

interface SettingsPanelProps {
  settings: Settings;
  onChange: (settings: Settings) => void;
}

const SettingsPanel = ({ settings, onChange }: SettingsPanelProps) => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg"
      >
        <div className="flex items-center gap-2 mb-4">
          <FaCog className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-white">Default Flags</h3>
        </div>
        
        <input
          type="text"
          value={settings.defaultFlags}
          onChange={(e) => onChange({ ...settings, defaultFlags: e.target.value })}
          placeholder="e.g., gi"
          className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-mono"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Font Size</h3>
        
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="12"
            max="20"
            value={settings.fontSize}
            onChange={(e) => onChange({ ...settings, fontSize: parseInt(e.target.value) })}
            className="flex-1"
          />
          <span className="text-accent font-mono">{settings.fontSize}px</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
        
        <div className="space-y-3">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-gray-300">Auto-save regex & text</span>
            <input
              type="checkbox"
              checked={settings.autoSave}
              onChange={(e) => onChange({ ...settings, autoSave: e.target.checked })}
              className="w-5 h-5 rounded border-white/20 bg-black/30 text-accent focus:ring-accent focus:ring-offset-0"
            />
          </label>
          
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-gray-300">Enable animations</span>
            <input
              type="checkbox"
              checked={settings.enableAnimations}
              onChange={(e) => onChange({ ...settings, enableAnimations: e.target.checked })}
              className="w-5 h-5 rounded border-white/20 bg-black/30 text-accent focus:ring-accent focus:ring-offset-0"
            />
          </label>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsPanel;
