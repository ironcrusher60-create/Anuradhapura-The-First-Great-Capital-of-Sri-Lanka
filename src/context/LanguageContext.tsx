import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { UI_COPY, type BilingualUiCopy } from '../data/translationsSi';
import {
  normalizeLanguage,
  resolveTypingSoundPreference,
  type LanguageCode,
} from '../utils/typewriterLogic';
import { typingAudio } from '../utils/typingAudio';

const LANG_STORAGE_KEY = 'anuradhapura-heritage-lang';
const TYPING_SOUND_STORAGE_KEY = 'anuradhapura-typing-sound';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  toggleLanguage: () => void;
  t: BilingualUiCopy;
  typingSoundEnabled: boolean;
  toggleTypingSound: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
  onNotify?: (message: string) => void;
}

export function LanguageProvider({ children, onNotify }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'en';
    return normalizeLanguage(window.localStorage.getItem(LANG_STORAGE_KEY));
  });

  const [typingSoundEnabled, setTypingSoundEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return resolveTypingSoundPreference(window.localStorage.getItem(TYPING_SOUND_STORAGE_KEY));
  });

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(LANG_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    typingAudio.setEnabled(typingSoundEnabled);
    window.localStorage.setItem(TYPING_SOUND_STORAGE_KEY, typingSoundEnabled ? 'on' : 'off');
  }, [typingSoundEnabled]);

  const setLanguage = useCallback(
    (next: LanguageCode) => {
      typingAudio.unlockFromGesture();
      setLanguageState(next);
      onNotify?.(
        next === 'si' ? UI_COPY.si.toasts.langSwitchedSi : UI_COPY.en.toasts.langSwitchedEn
      );
    },
    [onNotify]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'si' : 'en');
  }, [language, setLanguage]);

  const toggleTypingSound = useCallback(() => {
    typingAudio.unlockFromGesture();
    setTypingSoundEnabled((prev) => {
      const next = !prev;
      const copy = UI_COPY[language].toasts;
      onNotify?.(next ? copy.soundEnabled : copy.soundDisabled);
      return next;
    });
  }, [language, onNotify]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: UI_COPY[language],
      typingSoundEnabled,
      toggleTypingSound,
    }),
    [language, setLanguage, toggleLanguage, typingSoundEnabled, toggleTypingSound]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
