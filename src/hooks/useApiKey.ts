import { useState, useCallback } from 'react';

const STORAGE_KEY = 'deepseek_api_key';

function getEnvApiKey(): string | null {
  return import.meta.env.VITE_DEEPSEEK_API_KEY?.trim() || null;
}

function getSavedApiKey(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)?.trim() || null;
  } catch {
    return null;
  }
}

function getEffectiveKey(): string | null {
  return getEnvApiKey() || getSavedApiKey();
}

export function useApiKey() {
  const [savedKey, setSavedKey] = useState<string | null>(getSavedApiKey);
  const [showSettings, setShowSettings] = useState(false);

  const envKey = getEnvApiKey();
  const effectiveKey = envKey || savedKey;

  const hasKey = effectiveKey !== null;
  const source = envKey ? ('env' as const) : savedKey ? ('local' as const) : null;

  const saveKey = useCallback((key: string) => {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(STORAGE_KEY, trimmed);
      setSavedKey(trimmed);
    }
  }, []);

  const clearKey = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSavedKey(null);
  }, []);

  const openSettings = useCallback(() => setShowSettings(true), []);
  const closeSettings = useCallback(() => setShowSettings(false), []);

  return {
    effectiveKey,
    hasKey,
    source,
    saveKey,
    clearKey,
    showSettings,
    openSettings,
    closeSettings,
  };
}
