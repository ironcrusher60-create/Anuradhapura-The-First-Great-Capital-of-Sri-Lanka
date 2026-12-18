import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Compass, Menu, Moon, Search, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { NAVIGATION_ITEMS } from '../data/heritageData';
import { NAV_LABELS_SI } from '../data/translationsSi';
import { filterNavDirectory, type ThemeMode } from '../utils/heritageLogic';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ onNavigateSection, theme, onToggleTheme }: NavbarProps) {
  const { language, setLanguage, t, typingSoundEnabled, toggleTypingSound } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [sidebarQuery, setSidebarQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 40);
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const localizedNavItems = useMemo(
    () =>
      NAVIGATION_ITEMS.map((item) => ({
        ...item,
        label: language === 'si' ? NAV_LABELS_SI[item.id] || item.label : item.label,
      })),
    [language]
  );

  useEffect(() => {
    const sections = NAVIGATION_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const primaryLinks = localizedNavItems.filter((item) => item.group === 'primary');

  const filteredDirectory = useMemo(
    () => filterNavDirectory(localizedNavItems, sidebarQuery),
    [localizedNavItems, sidebarQuery]
  );

  const handleLinkClick = (id: string) => {
    setDrawerOpen(false);
    setOpenDropdown(null);
    onNavigateSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#FBF9F5]/95 dark:bg-[#14110E]/95 text-[#1C1917] dark:text-[#FBF9F5] border-b border-stone-200 dark:border-stone-800 backdrop-blur-md shadow-xs'
            : 'bg-gradient-to-b from-black/75 via-black/38 to-transparent text-[#FBF9F5]'
        }`}
      >
        {/* Reading scroll progress hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#B68D40] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${progress / 100})` }}
        />

        {/* Strict 3-zone Top Bar Contract */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display text-base sm:text-xl font-semibold tracking-[0.12em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
          >
            {t.nav.brandTitle}
          </a>

          {/* Zone 2: 5 concise single-line nav links with Dropdown Navigation */}
          <nav
            aria-label={t.nav.navigationAria}
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {primaryLinks.map((item) => {
              const subItems =
                item.id === 'history' || item.id === 'sacred-places'
                  ? t.nav.dropdowns[item.id]
                  : undefined;
              const isOpen = openDropdown === item.id;
              const isActive = activeSectionId === item.id;

              if (!subItems) {
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors ${
                      isActive
                        ? scrolled
                          ? 'border-[#8C6239] dark:border-[#D4AF37] text-[#1C1917] dark:text-white'
                          : 'border-[#D4AF37] text-white'
                        : 'border-transparent'
                    } ${
                      scrolled
                        ? 'text-stone-700 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white hover:border-[#8C6239] dark:hover:border-[#D4AF37]'
                        : 'text-stone-100/90 hover:text-white hover:border-[#D4AF37]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors cursor-pointer ${
                      isActive
                        ? scrolled
                          ? 'border-[#8C6239] dark:border-[#D4AF37] text-[#1C1917] dark:text-white'
                          : 'border-[#D4AF37] text-white'
                        : 'border-transparent'
                    } ${
                      scrolled
                        ? 'text-stone-700 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white hover:border-[#8C6239]'
                        : 'text-stone-100/90 hover:text-white hover:border-[#D4AF37]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      aria-label={`${item.label} submenu`}
                      className="absolute left-0 top-full pt-2 w-56 z-50"
                    >
                      <div className="rounded-lg bg-[#FBF9F5] dark:bg-[#1A1613] text-[#1C1917] dark:text-[#FBF9F5] border border-stone-200 dark:border-stone-800 shadow-xl py-1.5">
                        {subItems.map((sub) => (
                          <a
                            key={sub.id}
                            role="menuitem"
                            href={`#${sub.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(sub.id);
                            }}
                            className="block px-4 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/10 hover:text-[#8C6239] dark:hover:text-[#E6C775] whitespace-nowrap"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Bilingual EN | සිං Switch + Primary Heritage Index Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className={`inline-flex items-center p-0.5 rounded-md border ${
                scrolled
                  ? 'bg-stone-100 dark:bg-white/5 border-stone-200 dark:border-white/15'
                  : 'bg-black/45 border-white/25'
              }`}
            >
              <button
                type="button"
                data-testid="lang-btn-en"
                aria-pressed={language === 'en'}
                onClick={() => setLanguage('en')}
                className={`px-2 sm:px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#C89D48] text-[#12100E]'
                    : scrolled
                      ? 'text-stone-700 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white'
                      : 'text-stone-200 hover:text-white'
                }`}
              >
                EN
              </button>
              <span
                aria-hidden="true"
                className={`text-[10px] px-0.5 select-none ${
                  scrolled ? 'text-stone-400' : 'text-white/40'
                }`}
              >
                |
              </span>
              <button
                type="button"
                data-testid="lang-btn-si"
                aria-pressed={language === 'si'}
                onClick={() => setLanguage('si')}
                className={`font-sinhala px-2 sm:px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  language === 'si'
                    ? 'bg-[#C89D48] text-[#12100E]'
                    : scrolled
                      ? 'text-stone-700 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white'
                      : 'text-stone-200 hover:text-white'
                }`}
              >
                සිං
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-label={t.nav.openIndexAria}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                scrolled
                  ? 'bg-[#1C1917] dark:bg-[#C89D48] text-[#FBF9F5] dark:text-[#12100E] hover:bg-[#8C6239] dark:hover:bg-[#DFB764]'
                  : 'bg-[#B68D40] text-[#12100E] hover:bg-[#D4AF37]'
              }`}
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.heritageIndex}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Interactive Sidebar Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.sacredCityIndex}
          className="fixed inset-0 z-50 flex justify-end bg-black/65"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-full max-w-md bg-[#FBF9F5] dark:bg-[#151210] text-[#1C1917] dark:text-[#FBF9F5] h-full overflow-y-auto p-6 sm:p-8 shadow-2xl border-l border-stone-200 dark:border-stone-800 flex flex-col justify-between transition-colors duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2.5">
                  <Compass className="w-5 h-5 text-[#8C6239] dark:text-[#D4AF37]" />
                  <span className="font-display text-base font-semibold tracking-wider">
                    {t.nav.sacredCityIndex}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={t.nav.closeIndexAria}
                  className="p-2 rounded-md text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Controls inside Sidebar: Language, Theme, and Typing Sound */}
              <div className="mt-5 space-y-2.5">
                <div className="p-3.5 rounded-lg bg-[#F4EFE6] dark:bg-[#1E1915] border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
                    {t.nav.exhibitionTheme}
                  </span>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white dark:bg-[#12100E] border border-stone-200 dark:border-stone-700 text-xs font-semibold text-[#1C1917] dark:text-[#E6C775] cursor-pointer whitespace-nowrap"
                  >
                    {theme === 'light' ? (
                      <>
                        <Moon className="w-3.5 h-3.5" />
                        <span>{t.nav.darkMode}</span>
                      </>
                    ) : (
                      <>
                        <Sun className="w-3.5 h-3.5" />
                        <span>{t.nav.lightMode}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3.5 rounded-lg bg-[#F4EFE6] dark:bg-[#1E1915] border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
                    {t.nav.typingSoundLabel}
                  </span>
                  <button
                    type="button"
                    onClick={toggleTypingSound}
                    aria-pressed={typingSoundEnabled}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white dark:bg-[#12100E] border border-stone-200 dark:border-stone-700 text-xs font-semibold text-[#1C1917] dark:text-[#E6C775] cursor-pointer whitespace-nowrap"
                  >
                    {typingSoundEnabled ? (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.nav.typingSoundOn}</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>{t.nav.typingSoundOff}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Section Filter */}
              <div className="mt-4 relative">
                <label htmlFor="sidebar-directory-search" className="sr-only">
                  {t.nav.searchSectionsPlaceholder}
                </label>
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="sidebar-directory-search"
                  type="search"
                  value={sidebarQuery}
                  onChange={(e) => setSidebarQuery(e.target.value)}
                  placeholder={t.nav.searchSectionsPlaceholder}
                  className="w-full pl-9 pr-3 py-2 rounded-md bg-white dark:bg-[#1D1915] border border-stone-200 dark:border-stone-700 text-xs text-[#1C1917] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#B68D40]"
                />
              </div>

              <nav aria-label="Complete website directory" className="mt-5 grid grid-cols-1 gap-1.5">
                {filteredDirectory.map((item, idx) => {
                  const isCurrent = activeSectionId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#C89D48]/15 text-[#8C6239] dark:text-[#E6C775]'
                          : 'text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-white/10 hover:text-[#8C6239] dark:hover:text-[#E6C775]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tabular text-xs text-stone-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="mt-8 pt-5 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              <p className="font-sinhala text-stone-700 dark:text-stone-200 mb-1">
                {t.nav.sinhalaMotto}
              </p>
              <p>{t.nav.directoryFooter}</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
