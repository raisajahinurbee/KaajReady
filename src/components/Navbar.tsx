import React, { useState } from 'react';
import { useDemo } from '../context/DemoContext';
import { PageId } from '../types';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'student', label: 'For Students' },
  { id: 'employer', label: 'For Employers' },
  { id: 'university', label: 'For Universities' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigate,
    openGetStarted,
    openPostOpportunity,
    soundEnabled,
    toggleSound,
    playSound,
  } = useDemo();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isStudentSection =
    currentPage === 'student' || currentPage === 'academy' || currentPage === 'confidence-lab';

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    navigate(page);
  };

  const renderPrimaryAction = () => {
    if (currentPage === 'employer') {
      return (
        <button
          type="button"
          onClick={openPostOpportunity}
          className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest transition-transform duration-state-change active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <span>Post Opportunity</span>
        </button>
      );
    }
    if (currentPage === 'university') {
      return (
        <button
          type="button"
          onClick={() => navigate('about')}
          className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-forest text-off-white font-label text-label-lg hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta transition-transform duration-state-change active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <span>Partner With Us</span>
        </button>
      );
    }
    if (currentPage === 'student') {
      return (
        <button
          type="button"
          onClick={() => navigate('confidence-lab')}
          className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest transition-transform duration-state-change active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <span>Practise Lab</span>
        </button>
      );
    }
    if (
      currentPage === 'academy' ||
      currentPage === 'confidence-lab' ||
      currentPage === 'opportunities' ||
      currentPage === 'how-it-works' ||
      currentPage === 'about'
    ) {
      return (
        <button
          type="button"
          onClick={() => navigate('student')}
          className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest transition-transform duration-state-change active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <span>Get Started</span>
        </button>
      );
    }
    return (
      <button
        type="button"
        onClick={openGetStarted}
        className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest transition-transform duration-state-change active:scale-[0.98] whitespace-nowrap shrink-0"
      >
        <span>Get Started</span>
      </button>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm text-left"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#244C3C" />
            <path
              d="M9 16.5L13.5 21L23 11"
              stroke="#F7F4EC"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="23" cy="11" r="2.75" fill="#D97745" />
          </svg>
          <span className="font-headline text-title-lg text-on-surface tracking-tight whitespace-nowrap">
            KaajReady BD
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === currentPage || (item.id === 'student' && isStudentSection);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm ${
                  isActive
                    ? 'text-forest border-b-2 border-terracotta py-1 font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface py-1'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Turn UI sounds off' : 'Turn UI sounds on'}
            title={soundEnabled ? 'UI sounds enabled' : 'UI sounds muted'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded border text-label-md font-label transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
              soundEnabled
                ? 'border-forest bg-secondary-container text-forest'
                : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              {soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          {renderPrimaryAction()}

          <button
            type="button"
            onClick={() => {
              playSound('tap');
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-lowest border border-outline-variant text-on-surface"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant px-4 py-4">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === currentPage || (item.id === 'student' && isStudentSection);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left font-label text-label-lg py-2 px-2 rounded ${
                    isActive
                      ? 'text-forest bg-secondary-container font-semibold'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (currentPage === 'employer') openPostOpportunity();
                else openGetStarted();
              }}
              className="mt-2 w-full px-4 py-2.5 rounded bg-terracotta text-on-terracotta font-label text-label-lg text-center"
            >
              {currentPage === 'employer' ? 'Post Opportunity' : 'Get Started'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
