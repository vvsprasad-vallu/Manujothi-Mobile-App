import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { SCREEN_DIRECTORY } from '../data/catalog';
import type { ScreenId } from '../types';

export function Icon({
  name,
  filled = false,
  className = 'text-[20px]',
}: {
  name: string;
  filled?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`material-symbols-outlined ${filled ? 'icon-filled' : ''} ${className}`}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

export function BrandBookSvg({
  size = 30,
  strokeWidth = 1.75,
  withDot = false,
}: {
  size?: number;
  strokeWidth?: number;
  withDot?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 7C12.5 5 8 5.2 5 6.8V24.5C8 23 12.5 23 16 25C19.5 23 24 23 27 24.5V6.8C24 5.2 19.5 5 16 7Z"
        stroke="#FAF7F0"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M16 7V25"
        stroke="#C6A15B"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {withDot && <circle cx="16" cy="4" r="1.5" fill="#C6A15B" />}
    </svg>
  );
}

export function StatusBar({
  tone = 'dark',
  compact = false,
}: {
  tone?: 'dark' | 'light';
  compact?: boolean;
}) {
  const colorClass = tone === 'light' ? 'text-on-primary' : 'text-on-surface';
  const padClass = compact ? 'px-lg pt-md pb-xs' : 'px-page pt-md pb-sm';
  return (
    <div
      className={`${padClass} flex items-center justify-between shrink-0 ${colorClass}`}
      aria-hidden="true"
    >
      <span className="text-label-md tabular-nums">9:41</span>
      <div className="flex items-center gap-xs">
        <Icon name="signal_cellular_alt" className="text-[16px]" />
        <Icon name="wifi" className="text-[16px]" />
        <Icon name="battery_full" className="text-[18px]" />
      </div>
    </div>
  );
}

export function BackButton({
  onClick,
  label = 'Go back',
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-outline text-on-surface hover:bg-surface-container-low transition-colors duration-state-change shrink-0"
    >
      <Icon name="arrow_back" className="text-[20px]" />
    </button>
  );
}

export function TopHeader({
  title,
  onBack,
  backLabel = 'Go back',
}: {
  title: string;
  onBack: () => void;
  backLabel?: string;
}) {
  return (
    <header className="px-page py-sm flex items-center justify-between shrink-0">
      <BackButton onClick={onBack} label={backLabel} />
      <span className="text-label-md text-on-surface-variant whitespace-nowrap truncate px-sm">
        {title}
      </span>
      <div className="w-10 shrink-0" />
    </header>
  );
}

export function ProgressDots({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="flex items-center gap-xs" aria-label={`Onboarding step ${step} of 3`}>
      {([1, 2, 3] as const).map((idx) => {
        const isActive = idx === step;
        const isDone = idx < step;
        const cls = isActive
          ? 'h-1.5 w-6 rounded-full bg-primary transition-all duration-state-change'
          : isDone
            ? 'h-1.5 w-2 rounded-full bg-primary transition-all duration-state-change'
            : 'h-1.5 w-2 rounded-full bg-outline-variant transition-all duration-state-change';
        return <span key={idx} className={cls} />;
      })}
    </div>
  );
}

export function StateSwitcher<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      className="flex items-center gap-xs bg-surface-container-low p-xs rounded-md border border-outline"
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={
              active
                ? 'flex-1 py-xs px-sm rounded-sm bg-surface text-on-surface text-label-sm font-medium border border-outline whitespace-nowrap truncate transition-colors duration-state-change'
                : 'flex-1 py-xs px-sm rounded-sm text-on-surface-variant hover:text-on-surface text-label-sm font-medium border border-transparent whitespace-nowrap truncate transition-colors duration-state-change'
            }
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackIcon = 'auto_stories',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackIcon?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-surface-container-low flex flex-col items-center justify-center gap-sm p-lg text-center">
        <span className="w-12 h-12 rounded-md bg-primary-container text-primary flex items-center justify-center">
          <Icon name={fallbackIcon} className="text-[24px]" />
        </span>
        <span className="text-label-md text-on-surface-variant">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ConfirmModal({
  open,
  title,
  children,
  cancelLabel = 'Cancel',
  confirmLabel,
  confirmTone = 'primary',
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: React.ReactNode;
  children: React.ReactNode;
  cancelLabel?: string;
  confirmLabel: string;
  confirmTone?: 'primary' | 'error';
  onCancel: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 lg:absolute z-40 bg-on-background/40 flex items-center justify-center p-page"
      onClick={onCancel}
    >
      <div
        className="bg-surface border border-outline rounded-xl p-xl w-full max-w-[360px] flex flex-col gap-md screen-enter shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-title-md text-on-surface">{title}</h2>
        <div className="text-body-sm text-on-surface-variant text-pretty">{children}</div>
        <div className="flex flex-wrap items-center justify-end gap-sm sm:gap-md pt-xs">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] px-md sm:px-lg rounded-md border border-outline text-on-surface text-label-lg whitespace-nowrap hover:bg-surface-container-low transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[48px] px-md sm:px-lg rounded-md text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity ${
              confirmTone === 'error'
                ? 'bg-error text-on-error'
                : 'bg-primary text-on-primary'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

const BOTTOM_NAV_SCREENS = new Set<ScreenId>([
  'home',
  'home-dashboard',
  'library',
  'book-details',
  'saved',
  'profile',
  'free-profile',
]);

export function DeviceFrame({
  children,
  frameBgClass = 'bg-background',
}: {
  children: React.ReactNode;
  frameBgClass?: string;
}) {
  const { screen, goTo, resetSession, toast, frameScrollRef, state } = useApp();

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface-container-low lg:py-7 lg:px-8">
      <div className="w-full lg:max-w-[1040px] lg:mx-auto lg:flex lg:items-start lg:justify-center lg:gap-12">
        {/* Desktop Editorial Screen Navigator (hidden on mobile/tablet so mobile stays 100% pure) */}
        <aside
          aria-label="Screen navigation"
          className="hidden lg:flex lg:flex-col w-[290px] shrink-0 lg:sticky lg:top-7 lg:h-[min(860px,calc(100vh-56px))] pt-1 gap-4"
        >
          <div className="flex items-center gap-md">
            <button
              type="button"
              onClick={() => goTo('splash')}
              className="w-11 h-11 rounded-md bg-primary flex items-center justify-center border border-accent/40 shrink-0 hover:opacity-95 transition-opacity"
              aria-label="Go to Splash screen"
            >
              <BrandBookSvg size={24} strokeWidth={1.9} />
            </button>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-lg text-primary tracking-tight leading-tight">
                Manujothi
              </span>
              <span className="text-label-sm text-on-surface-variant truncate">
                Multilingual Reading Platform
              </span>
            </div>
          </div>

          <nav className="flex-1 min-h-0 overflow-y-auto frame-scroll pr-1 flex flex-col gap-4">
            {SCREEN_DIRECTORY.map((group) => (
              <div key={group.heading} className="flex flex-col gap-0.5">
                <h2 className="text-label-sm text-on-surface-variant font-semibold px-2.5 pb-0.5">
                  {group.heading}
                </h2>
                <ul className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const isActive = screen === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() =>
                            goTo(
                              item.id,
                              item.id === 'languages' ? { languageMode: 'onboarding' } : undefined
                            )
                          }
                          aria-current={isActive ? 'page' : undefined}
                          className={
                            isActive
                              ? 'w-full flex items-center justify-between gap-sm px-2.5 py-1 rounded-sm bg-surface border border-outline text-primary text-body-sm font-medium text-left transition-colors duration-state-change'
                              : 'w-full flex items-center justify-between gap-sm px-2.5 py-1 rounded-sm border border-transparent text-on-background/80 hover:bg-surface-container/70 hover:text-on-background text-body-sm text-left transition-colors duration-state-change'
                          }
                        >
                          <span className="truncate">{item.label}</span>
                          <span
                            className={`text-label-sm tabular-nums shrink-0 ${
                              isActive ? 'text-primary' : 'text-on-surface-variant'
                            }`}
                          >
                            {item.code}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="pt-4 border-t border-outline flex items-center justify-between px-2.5 text-label-sm text-on-surface-variant">
            <span>
              {state.profile.membership === 'premium' ? 'Premium' : 'Free'} ·{' '}
              <span className="tabular-nums">{state.selectedLanguages.length}</span>{' '}
              {state.selectedLanguages.length === 1 ? 'lang' : 'langs'}
            </span>
            <button
              type="button"
              onClick={resetSession}
              className="text-primary hover:underline underline-offset-4 font-medium"
            >
              Reset session
            </button>
          </div>
        </aside>

        {/* Authentic 440px Mobile App Frame */}
        <div
          className={`relative w-full max-w-[440px] mx-auto lg:mx-0 lg:w-[440px] lg:shrink-0 min-h-[100dvh] lg:min-h-[700px] lg:h-[min(860px,calc(100vh-56px))] lg:sticky lg:top-7 ${frameBgClass} lg:rounded-[28px] lg:border lg:border-outline lg:shadow-[0_24px_60px_-24px_rgba(23,75,61,0.16)] lg:overflow-hidden flex flex-col transition-colors duration-surface-enter`}
        >
          <div
            ref={frameScrollRef}
            className="flex-1 w-full overflow-x-clip lg:overflow-x-hidden lg:overflow-y-auto frame-scroll flex flex-col"
          >
            {children}
          </div>

          {toast && (
            <div
              role="status"
              aria-live="polite"
              className={`fixed left-1/2 -translate-x-1/2 lg:absolute z-50 w-max max-w-[calc(100%-32px)] px-lg py-md rounded-md bg-on-background text-background text-body-sm shadow-lg flex items-center gap-sm screen-enter ${
                screen === 'reader'
                  ? 'bottom-[132px] lg:bottom-[132px]'
                  : BOTTOM_NAV_SCREENS.has(screen)
                    ? 'bottom-[80px] lg:bottom-[80px]'
                    : 'bottom-6 lg:bottom-6'
              }`}
            >
              <Icon name="check_circle" filled className="text-[18px] text-accent shrink-0" />
              <span>{toast}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
