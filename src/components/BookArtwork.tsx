import React from 'react';
import { Icon } from './Chrome';
import { useApp } from '../context/AppContext';
import type { BookItem, CoverMotif, MainNavTab, ScreenId } from '../types';

export function progressWidthClass(pct: number): string {
  if (pct >= 98) return 'w-full';
  if (pct >= 88) return 'w-[90%]';
  if (pct >= 78) return 'w-[80%]';
  if (pct >= 68) return 'w-[71%]';
  if (pct >= 58) return 'w-[60%]';
  if (pct >= 48) return 'w-[50%]';
  if (pct >= 40) return 'w-[42%]';
  if (pct >= 32) return 'w-[36%]';
  if (pct >= 24) return 'w-[28%]';
  if (pct >= 16) return 'w-[18%]';
  if (pct >= 11) return 'w-[14%]';
  if (pct >= 7) return 'w-[10%]';
  if (pct > 0) return 'w-[6%]';
  return 'w-0';
}

function MotifGlyph({ motif, className = 'w-8 h-8' }: { motif: CoverMotif; className?: string }) {
  switch (motif) {
    case 'lotus':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 10C19 18 19 27 24 34C29 27 29 18 24 10Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M24 34C15 31 11 23 11 16C17 18 22 24 24 34Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M24 34C33 31 37 23 37 16C31 18 26 24 24 34Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 34C13 29 19 29 24 34C29 29 35 29 40 34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="24" cy="39" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'palm':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="16" width="32" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <line x1="14" y1="21" x2="34" y2="21" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="14" y1="24.5" x2="31" y2="24.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="14" y1="28" x2="27" y2="28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="24" cy="11" r="1.5" fill="currentColor" />
          <circle cx="24" cy="37" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 11C21 16 21 20 24 23C27 20 27 16 24 11Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 26H36C34 32 30 35 24 35C18 35 14 32 12 26Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="18" y1="38" x2="30" y2="38" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'mandala':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.2" />
          <rect x="17" y="17" width="14" height="14" transform="rotate(45 24 24)" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
        </svg>
      );
    case 'bow':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M15 36C27 32 32 23 33 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15" y1="36" x2="33" y2="11" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
          <line x1="13" y1="14" x2="35" y2="36" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="24" cy="24" r="1.8" fill="currentColor" />
        </svg>
      );
    case 'wheel':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="12" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="1.3" />
          <line x1="24" y1="12" x2="24" y2="36" stroke="currentColor" strokeWidth="1.1" />
          <line x1="12" y1="24" x2="36" y2="24" stroke="currentColor" strokeWidth="1.1" />
          <line x1="15.5" y1="15.5" x2="32.5" y2="32.5" stroke="currentColor" strokeWidth="1.1" />
          <line x1="32.5" y1="15.5" x2="15.5" y2="32.5" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 14C19 11 13 11.5 9 14V34C13 31.8 19 31.8 24 35C29 31.8 35 31.8 39 34V14C35 11.5 29 11 24 14Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="24" y1="14" x2="24" y2="35" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
  }
}

/* Fine-press cloth-bound editorial cover using Manujothi's palette */
export function EditorialBookCover({
  book,
  variant = 'md',
}: {
  book: BookItem;
  variant?: 'xs' | 'sm' | 'md' | 'lg';
}) {
  const palettes: Record<
    BookItem['coverTone'],
    { bg: string; frame: string; ink: string; accent: string; spine: string }
  > = {
    forest: {
      bg: 'bg-[#174B3D]',
      frame: 'border-[#C6A15B]/45',
      ink: 'text-[#FAF7F0]',
      accent: 'text-[#C6A15B]',
      spine: 'bg-black/20',
    },
    gold: {
      bg: 'bg-[#5B421A]',
      frame: 'border-[#E6C98F]/45',
      ink: 'text-[#FAF7F0]',
      accent: 'text-[#E6C98F]',
      spine: 'bg-black/20',
    },
    parchment: {
      bg: 'bg-[#EFEAE0]',
      frame: 'border-[#174B3D]/30',
      ink: 'text-[#174B3D]',
      accent: 'text-[#9A7A3A]',
      spine: 'bg-[#174B3D]/10',
    },
    sage: {
      bg: 'bg-[#2C5B4D]',
      frame: 'border-[#C6A15B]/40',
      ink: 'text-[#FAF7F0]',
      accent: 'text-[#DFC186]',
      spine: 'bg-black/15',
    },
    burgundy: {
      bg: 'bg-[#4E2A28]',
      frame: 'border-[#D8B676]/45',
      ink: 'text-[#FAF7F0]',
      accent: 'text-[#D8B676]',
      spine: 'bg-black/20',
    },
    indigo: {
      bg: 'bg-[#253B47]',
      frame: 'border-[#C6A15B]/45',
      ink: 'text-[#FAF7F0]',
      accent: 'text-[#D9B878]',
      spine: 'bg-black/20',
    },
  };

  const p = palettes[book.coverTone];

  const isCompact = variant === 'xs' || variant === 'sm';
  const pad =
    variant === 'xs'
      ? 'p-1.5 pl-2.5'
      : variant === 'sm'
        ? 'p-2 pl-3'
        : variant === 'lg'
          ? 'p-3.5 pl-5'
          : 'p-2.5 pl-4';

  const glyphSize =
    variant === 'xs'
      ? 'w-5 h-5'
      : variant === 'sm'
        ? 'w-7 h-7'
        : variant === 'lg'
          ? 'w-14 h-14'
          : 'w-10 h-10';

  const titleSize =
    variant === 'xs'
      ? 'text-[8px] leading-[10px]'
      : variant === 'sm'
        ? 'text-[10px] leading-[13px]'
        : variant === 'lg'
          ? 'text-[17px] leading-[22px]'
          : 'text-[13px] leading-[17px]';

  return (
    <div
      className={`w-full h-full ${p.bg} ${pad} relative flex flex-col overflow-hidden select-none`}
      aria-label={`${book.title} cover`}
    >
      {/* Book spine crease */}
      <span
        className={`absolute inset-y-0 left-0 ${variant === 'xs' ? 'w-1.5' : 'w-2'} ${p.spine}`}
        aria-hidden="true"
      />
      <div
        className={`flex-1 w-full border ${p.frame} rounded-[4px] flex flex-col items-center justify-between text-center ${
          variant === 'lg' ? 'px-3 py-4' : isCompact ? 'px-1 py-1.5' : 'px-2 py-3'
        }`}
      >
        {!isCompact && (
          <span
            className={`text-[9px] tracking-[0.14em] uppercase opacity-80 ${p.accent} ${
              book.isRegional ? 'font-regional' : 'font-headline'
            }`}
          >
            Manujothi
          </span>
        )}
        <div className={p.accent}>
          <MotifGlyph motif={book.coverMotif} className={glyphSize} />
        </div>
        <div className="flex flex-col items-center gap-0.5 max-w-full">
          <span
            className={`${p.ink} ${titleSize} font-semibold text-balance line-clamp-2 ${
              book.isRegional ? 'font-regional' : 'font-headline'
            }`}
            lang={book.isRegional ? book.languageId : undefined}
          >
            {book.shortTitle}
          </span>
          {variant === 'lg' && (
            <span
              className={`text-[10px] opacity-75 ${p.ink} line-clamp-1 pt-0.5 ${
                book.isRegional ? 'font-regional' : ''
              }`}
              lang={book.isRegional ? book.languageId : undefined}
            >
              {book.languageDisplay}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function MemberAvatar({
  name,
  size = 'sm',
}: {
  name: string;
  size?: 'sm' | 'lg';
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      className={`w-full h-full bg-primary-container text-primary flex items-center justify-center font-headline font-semibold ${
        size === 'lg' ? 'text-title-lg' : 'text-label-md'
      }`}
    >
      {initials || 'M'}
    </div>
  );
}

/* Shared 4-tab Bottom Navigation Bar (from Stitch 14, 15, 16, 18, 30, 41, 42) */
export function BottomNav({
  active,
  homeScreen,
  profileScreen,
}: {
  active: MainNavTab;
  homeScreen?: 'home' | 'home-dashboard';
  profileScreen?: 'profile' | 'free-profile';
}) {
  const { state, goTo } = useApp();
  const isPremium = state.profile.membership === 'premium';
  const resolvedHome: ScreenId = homeScreen ?? (isPremium ? 'home-dashboard' : 'home');
  const resolvedProfile: ScreenId = profileScreen ?? (isPremium ? 'profile' : 'free-profile');

  const items: { id: MainNavTab; screen: ScreenId; label: string; icon: string }[] = [
    { id: 'home', screen: resolvedHome, label: 'Home', icon: 'home' },
    { id: 'library', screen: 'library', label: 'Library', icon: 'local_library' },
    { id: 'saved', screen: 'saved', label: 'Saved', icon: 'bookmark' },
    { id: 'profile', screen: resolvedProfile, label: 'Profile', icon: 'person' },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="sticky bottom-0 z-20 bg-surface border-t border-outline px-lg py-sm flex items-center justify-around shrink-0"
    >
      {items.map((item) => {
        const isCurrent = item.id === active;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => goTo(item.screen)}
            aria-current={isCurrent ? 'page' : undefined}
            className={
              isCurrent
                ? 'flex flex-col items-center gap-xs py-xs px-md text-primary transition-colors duration-state-change'
                : 'flex flex-col items-center gap-xs py-xs px-md text-on-surface-variant hover:text-primary transition-colors duration-state-change'
            }
          >
            <Icon name={item.icon} filled={isCurrent} className="text-[24px]" />
            <span className={`text-nav-label ${isCurrent ? 'font-semibold' : ''}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
