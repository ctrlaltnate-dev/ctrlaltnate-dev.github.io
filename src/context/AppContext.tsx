import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import type {
  ActiveTab,
  AwardItem,
  Language,
  PortfolioCategory,
  PortfolioDataBundle,
  ProjectItem,
  SimulatorTab,
  ThemeMode,
} from '../types/portfolio';
import { dataEn } from '../data/dataEn';
import { dataDe } from '../data/dataDe';
import { translations } from '../data/translations';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isLangSwitching: boolean;
  switchingToLang: Language;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  isThemeSwitching: boolean;
  switchingToTheme: ThemeMode;
  revealEpoch: number;
  effectsEnabled: boolean;
  setEffectsEnabled: (on: boolean) => void;
  toggleEffects: () => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  portfolioCategory: PortfolioCategory;
  setPortfolioCategory: (cat: PortfolioCategory) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedProject: ProjectItem | null;
  setSelectedProject: (p: ProjectItem | null) => void;
  selectedAward: AwardItem | null;
  setSelectedAward: (a: AwardItem | null) => void;
  isTerminalOpen: boolean;
  setIsTerminalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isAIAgentOpen: boolean;
  setIsAIAgentOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isSimulatorOpen: boolean;
  simulatorInitialTab: SimulatorTab;
  openSimulator: (tab?: SimulatorTab) => void;
  closeSimulator: () => void;
  isHireOpen: boolean;
  setIsHireOpen: (open: boolean) => void;
  data: PortfolioDataBundle;
  t: (typeof translations)['en'] | (typeof translations)['de'];
}

const AppContext = createContext<AppContextValue | null>(null);

function readStorage<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const val = window.localStorage.getItem(key);
    if (val && (allowed as readonly string[]).includes(val)) {
      return val as T;
    }
  } catch {
    // ignore storage errors
  }
  return fallback;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() =>
    typeof window !== 'undefined' ? readStorage('language', ['en', 'de'] as const, 'en') : 'en'
  );
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    typeof window !== 'undefined' ? readStorage('portfolio-theme', ['dark', 'light'] as const, 'dark') : 'dark'
  );
  const [effectsEnabled, setEffectsState] = useState<boolean>(true);

  const [activeTab, setActiveTabState] = useState<ActiveTab>('About');
  const [portfolioCategory, setPortfolioCategory] = useState<PortfolioCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isAIAgentOpen, setIsAIAgentOpen] = useState(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [simulatorInitialTab, setSimulatorInitialTab] = useState<SimulatorTab>('ecg');
  const [isHireOpen, setIsHireOpen] = useState(false);
  const [isLangSwitching, setIsLangSwitching] = useState(false);
  const [switchingToLang, setSwitchingToLang] = useState<Language>(language);
  const [isThemeSwitching, setIsThemeSwitching] = useState(false);
  const [switchingToTheme, setSwitchingToTheme] = useState<ThemeMode>(theme);
  const [revealEpoch, setRevealEpoch] = useState(0);
  const langSwapTimerRef = React.useRef<number>(0);
  const langEndTimerRef = React.useRef<number>(0);
  const themeSwapTimerRef = React.useRef<number>(0);
  const themeEndTimerRef = React.useRef<number>(0);

  const setLanguage = useCallback(
    (lang: Language) => {
      if (lang === language) return;
      setSwitchingToLang(lang);
      setIsLangSwitching(true);
      window.clearTimeout(langSwapTimerRef.current);
      window.clearTimeout(langEndTimerRef.current);

      // Swap copy & bump revealEpoch right while full curtain + LED loader cover the viewport
      langSwapTimerRef.current = window.setTimeout(() => {
        setLanguageState(lang);
        setRevealEpoch((n) => n + 1);
        try {
          window.localStorage.setItem('language', lang);
        } catch {
          // ignore
        }
      }, 360);

      langEndTimerRef.current = window.setTimeout(() => {
        setIsLangSwitching(false);
      }, 960);
    },
    [language]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'de' : 'en');
  }, [language, setLanguage]);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      if (next === theme) return;
      setSwitchingToTheme(next);
      setIsThemeSwitching(true);
      window.clearTimeout(themeSwapTimerRef.current);
      window.clearTimeout(themeEndTimerRef.current);

      // Fade entire screen (below Dock) to solid target bg first, then flip theme & replay reveal
      themeSwapTimerRef.current = window.setTimeout(() => {
        setThemeState(next);
        setRevealEpoch((n) => n + 1);
        try {
          window.localStorage.setItem('portfolio-theme', next);
        } catch {
          // ignore
        }
      }, 320);

      // Give WebGL LiquidGlass ~300ms behind the solid curtain to paint in the new theme
      themeEndTimerRef.current = window.setTimeout(() => {
        setIsThemeSwitching(false);
      }, 640);
    },
    [theme]
  );

  useEffect(() => {
    return () => {
      window.clearTimeout(langSwapTimerRef.current);
      window.clearTimeout(langEndTimerRef.current);
      window.clearTimeout(themeSwapTimerRef.current);
      window.clearTimeout(themeEndTimerRef.current);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const setEffectsEnabled = useCallback((on: boolean) => {
    setEffectsState(on);
    try {
      window.localStorage.setItem('visual-effects', on ? 'on' : 'off');
    } catch {
      // ignore
    }
  }, []);

  const toggleEffects = useCallback(() => {
    setEffectsEnabled(!effectsEnabled);
  }, [effectsEnabled, setEffectsEnabled]);

  const setActiveTab = useCallback((tab: ActiveTab) => {
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const openSimulator = useCallback((tab: SimulatorTab = 'ecg') => {
    setSimulatorInitialTab(tab);
    setIsSimulatorOpen(true);
  }, []);

  const closeSimulator = useCallback(() => {
    setIsSimulatorOpen(false);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-effects', effectsEnabled ? 'on' : 'off');
    document.documentElement.lang = language;
  }, [theme, effectsEnabled, language]);

  // Global keyboard shortcuts (` or Ctrl+K / Cmd+K for CLI, Escape to close top overlay)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key === '`' && !isEditable) {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const data = useMemo(() => (language === 'de' ? dataDe : dataEn), [language]);
  const t = useMemo(() => translations[language], [language]);

  // Keep selected project/award localized when switching language
  useEffect(() => {
    if (selectedProject) {
      const match = data.projectsData.find((p) => p.id === selectedProject.id);
      if (match && match !== selectedProject) {
        setSelectedProject(match);
      }
    }
    if (selectedAward) {
      const idx = (language === 'de' ? dataEn : dataDe).awards.findIndex(
        (a) => a.image === selectedAward.image
      );
      if (idx >= 0 && data.awards[idx]) {
        setSelectedAward(data.awards[idx]);
      }
    }
  }, [data, language, selectedAward, selectedProject]);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      isLangSwitching,
      switchingToLang,
      theme,
      setTheme,
      toggleTheme,
      isThemeSwitching,
      switchingToTheme,
      revealEpoch,
      effectsEnabled,
      setEffectsEnabled,
      toggleEffects,
      activeTab,
      setActiveTab,
      portfolioCategory,
      setPortfolioCategory,
      searchQuery,
      setSearchQuery,
      selectedProject,
      setSelectedProject,
      selectedAward,
      setSelectedAward,
      isTerminalOpen,
      setIsTerminalOpen,
      isAIAgentOpen,
      setIsAIAgentOpen,
      isSimulatorOpen,
      simulatorInitialTab,
      openSimulator,
      closeSimulator,
      isHireOpen,
      setIsHireOpen,
      data,
      t,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      isLangSwitching,
      switchingToLang,
      theme,
      setTheme,
      toggleTheme,
      isThemeSwitching,
      switchingToTheme,
      revealEpoch,
      effectsEnabled,
      setEffectsEnabled,
      toggleEffects,
      activeTab,
      setActiveTab,
      portfolioCategory,
      searchQuery,
      selectedProject,
      selectedAward,
      isTerminalOpen,
      isAIAgentOpen,
      isSimulatorOpen,
      simulatorInitialTab,
      openSimulator,
      closeSimulator,
      isHireOpen,
      data,
      t,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
