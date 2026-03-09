export interface HistoryItem {
  id: string;
  pattern: string;
  flags: string;
  text: string;
  timestamp: number;
  matchCount: number;
}

export interface Settings {
  theme: 'dark' | 'light';
  defaultFlags: string;
  highlightColor: string;
  fontSize: number;
  autoSave: boolean;
  enableAnimations: boolean;
}

const HISTORY_KEY = 'regexglass_history';
const SETTINGS_KEY = 'regexglass_settings';

export const saveToHistory = (pattern: string, flags: string, text: string, matchCount: number): void => {
  const history = getHistory();
  const newItem: HistoryItem = {
    id: Date.now().toString(),
    pattern,
    flags,
    text: text.substring(0, 100),
    timestamp: Date.now(),
    matchCount,
  };
  
  history.unshift(newItem);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
};

export const getHistory = (): HistoryItem[] => {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const clearHistory = (): void => {
  localStorage.removeItem(HISTORY_KEY);
};

export const deleteHistoryItem = (id: string): void => {
  const history = getHistory().filter(item => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
};

export const getSettings = (): Settings => {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : {
      theme: 'dark',
      defaultFlags: 'g',
      highlightColor: '#00BFFF',
      fontSize: 14,
      autoSave: true,
      enableAnimations: true,
    };
  } catch {
    return {
      theme: 'dark',
      defaultFlags: 'g',
      highlightColor: '#00BFFF',
      fontSize: 14,
      autoSave: true,
      enableAnimations: true,
    };
  }
};

export const saveSettings = (settings: Settings): void => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};
