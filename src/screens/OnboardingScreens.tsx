import React, { useEffect, useState } from 'react';
import {
  BackButton,
  BrandBookSvg,
  Icon,
  ProgressDots,
  ResilientImage,
  StatusBar,
  TopHeader,
} from '../components/Chrome';
import { useApp } from '../context/AppContext';
import { ASSETS, LANGUAGES, MAX_LANGUAGES, WELCOME_SLIDES } from '../data/catalog';

/* 1.1 · Splash Launch */
export function SplashLaunchScreen() {
  const { state, goTo } = useApp();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-primary text-on-primary flex flex-col justify-between screen-enter">
      <StatusBar tone="light" />

      <main className="flex-1 px-page flex flex-col items-center justify-center text-center gap-lg">
        <div className="w-20 h-20 rounded-xl bg-surface/10 border border-on-primary/20 flex items-center justify-center">
          <BrandBookSvg size={44} strokeWidth={2} />
        </div>
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-headline-lg text-on-primary tracking-tight">
            Manujothi
          </h1>
          <p className="text-body-sm text-on-primary/80">
            Multilingual Spiritual Reading Platform
          </p>
        </div>
      </main>

      <footer className="px-page pb-2xl flex flex-col items-center gap-md">
        <button
          type="button"
          onClick={() => goTo('welcome')}
          className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-background text-on-background font-label hover:opacity-95 transition-opacity duration-state-change"
        >
          <span className="text-body-sm font-semibold">Enter App</span>
        </button>
        <button
          type="button"
          onClick={() =>
            goTo(state.profile.membership === 'premium' ? 'home-dashboard' : 'home')
          }
          className="text-label-sm text-on-primary/85 hover:text-on-primary underline underline-offset-2 min-h-[32px] px-sm"
        >
          Returning user? Go to Home
        </button>
      </footer>
    </div>
  );
}

/* 1.2 · Welcome */
export function WelcomeScreen() {
  const { goTo } = useApp();
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = WELCOME_SLIDES[slideIdx];

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        {/* Brand Mark */}
        <header className="flex flex-col items-center text-center gap-sm pt-sm">
          <div className="w-14 h-14 rounded-lg bg-primary flex items-center justify-center border border-accent/40">
            <BrandBookSvg size={30} strokeWidth={1.75} withDot />
          </div>
          <span className="font-headline text-title-md text-primary tracking-tight">
            Manujothi
          </span>
        </header>

        {/* Editorial Visual & Introductory Carousel */}
        <section className="flex flex-col items-center text-center gap-lg">
          <div className="w-full aspect-[4/3] rounded-lg overflow-hidden border border-outline bg-surface">
            <ResilientImage
              key={slide.img}
              src={slide.img}
              alt={slide.alt}
              className={`w-full h-full ${slide.cropClass}`}
              fallbackTitle={slide.title}
            />
          </div>

          <div className="flex flex-col gap-sm px-sm">
            <h1 className="font-headline text-headline-lg text-on-background text-balance">
              {slide.title}
            </h1>
            <p className="text-body-lg text-on-surface-variant text-pretty">{slide.desc}</p>
          </div>

          {/* Carousel Indicators */}
          <div
            className="flex items-center justify-center gap-sm"
            role="tablist"
            aria-label="Welcome highlights"
          >
            {WELCOME_SLIDES.map((s, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}: ${s.title}`}
                  className="p-1.5 -m-1.5 flex items-center justify-center"
                >
                  <span
                    className={
                      active
                        ? 'block h-2 w-6 rounded-full bg-primary transition-all duration-state-change'
                        : 'block h-2 w-2 rounded-full bg-outline-variant hover:bg-on-surface-variant transition-all duration-state-change'
                    }
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Actions */}
        <footer className="flex flex-col gap-md pb-lg">
          <button
            type="button"
            onClick={() => goTo('about-app')}
            className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Get Started</span>
          </button>

          <div className="flex items-center justify-center gap-xs min-h-[44px]">
            <span className="text-body-sm text-on-surface-variant">Already have an account?</span>
            <button
              type="button"
              onClick={() => goTo('sign-in')}
              className="text-label-lg text-primary underline-offset-4 hover:underline"
            >
              Sign In
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* 1.3 · About App */
export function AboutAppScreen() {
  const { goTo } = useApp();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />

      <header className="px-page py-sm flex items-center justify-between shrink-0">
        <ProgressDots step={1} />
        <button
          type="button"
          onClick={() => goTo('languages', { languageMode: 'onboarding' })}
          className="text-label-lg text-on-surface-variant hover:text-primary px-sm py-xs transition-colors duration-state-change"
        >
          Skip
        </button>
      </header>

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-xl">
          <div className="w-full aspect-[4/3] rounded-lg overflow-hidden border border-outline bg-surface">
            <ResilientImage
              src={ASSETS.multilingual}
              alt="Editorial illustration of multilingual digital reading"
              className="w-full h-full crop-multilingual"
              fallbackTitle="Multilingual Reading"
              fallbackIcon="translate"
            />
          </div>

          <div className="flex flex-col gap-md">
            <h1 className="font-headline text-headline-md text-on-background text-balance">
              Multilingual Spiritual Reading, Crafted for Calm
            </h1>
            <p className="text-body-lg text-on-surface-variant text-pretty">
              Discover sacred texts, reflections, and quarterly journals across languages with
              clear, comfortable typography designed for every age.
            </p>
          </div>

          <ul className="flex flex-col gap-md">
            <li className="flex items-start gap-md">
              <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <Icon name="translate" className="text-[20px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <span className="text-body-md text-on-surface">Native Script Clarity</span>
                <span className="text-body-sm text-on-surface-variant">
                  Crisp English, Tamil, and Telugu typesetting with adjustable text sizes.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-md">
              <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <Icon name="auto_stories" className="text-[20px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <span className="text-body-md text-on-surface">Distraction-Free Study</span>
                <span className="text-body-sm text-on-surface-variant">
                  Light, Sepia, and Dark themes with personal highlights, notes, and bookmarks.
                </span>
              </div>
            </li>
          </ul>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={() => goTo('about-registration')}
            className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Next</span>
            <Icon name="arrow_forward" className="text-[20px]" />
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 1.4 · About Registration */
export function AboutRegistrationScreen() {
  const { goTo } = useApp();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />

      <header className="px-page py-sm flex items-center justify-between shrink-0">
        <BackButton onClick={() => goTo('about-app')} />
        <ProgressDots step={2} />
        <div className="w-10" />
      </header>

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-xl">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background text-balance">
              Simple, Transparent Registration
            </h1>
            <p className="text-body-lg text-on-surface-variant text-pretty">
              Choose the membership that fits how you read across your personal devices.
            </p>
          </div>

          <div className="flex flex-col gap-md">
            <article className="bg-surface border border-outline rounded-lg p-lg flex items-start gap-md">
              <span className="w-10 h-10 rounded-md bg-surface-container-low text-primary flex items-center justify-center shrink-0">
                <Icon name="person_outline" className="text-[22px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <h2 className="text-title-md text-on-surface">Free Membership</h2>
                <p className="text-body-sm text-on-surface-variant">
                  Quick sign-up with email, mobile number, and password. No government ID or
                  payment required.
                </p>
              </div>
            </article>

            <article className="bg-surface border border-outline rounded-lg p-lg flex items-start gap-md">
              <span className="w-10 h-10 rounded-md bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                <Icon name="verified_user" className="text-[22px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <h2 className="text-title-md text-on-surface">Premium Membership</h2>
                <p className="text-body-sm text-on-surface-variant">
                  Includes Primary and Secondary device management. Requires one-time government
                  ID verification (Aadhaar in India, or eligible international ID).
                </p>
              </div>
            </article>
          </div>

          <div className="bg-surface-container-low border border-outline rounded-lg p-lg flex items-start gap-md">
            <Icon name="lock" className="text-primary text-[22px] shrink-0 mt-xs" />
            <div className="flex flex-col gap-xs">
              <span className="text-label-lg text-on-surface">Your Privacy is Protected</span>
              <p className="text-body-sm text-on-surface-variant">
                Identity details are encrypted, masked in your profile, and used strictly to
                verify account ownership and protect linked devices.
              </p>
            </div>
          </div>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={() => goTo('languages', { languageMode: 'onboarding' })}
            className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Continue</span>
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 1.5 · Language Selection (10 Languages, Max 3) */
export function LanguageSelectionScreen() {
  const {
    state,
    setSelectedLanguages,
    languageMode,
    languageReturnProfile,
    showLanguageSavedBanner,
    goTo,
    showToast,
  } = useApp();
  const isPreferencesMode = languageMode === 'preferences';
  const [draft, setDraft] = useState<string[]>(state.selectedLanguages);

  useEffect(() => {
    setDraft(state.selectedLanguages);
  }, [state.selectedLanguages]);

  const count = draft.length;
  const maxReached = count >= MAX_LANGUAGES;

  const toggleLanguage = (id: string) => {
    setDraft((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_LANGUAGES) return prev;
      return [...prev, id];
    });
  };

  const handleSubmit = () => {
    if (draft.length === 0) return;
    setSelectedLanguages(draft);
    if (isPreferencesMode) {
      showLanguageSavedBanner();
      showToast('Language preferences saved');
      goTo(languageReturnProfile);
    } else {
      goTo('membership');
    }
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col screen-enter">
      <StatusBar tone="dark" compact />

      <header className="px-lg py-xs flex items-center justify-between shrink-0">
        <BackButton
          onClick={() =>
            isPreferencesMode ? goTo(languageReturnProfile) : goTo('about-registration')
          }
        />
        {isPreferencesMode ? (
          <span className="text-label-sm text-on-surface-variant">Preferences</span>
        ) : (
          <ProgressDots step={3} />
        )}
        <div className="w-10" />
      </header>

      <main className="flex-1 px-lg pt-sm pb-xl flex flex-col gap-lg">
        <div className="flex flex-col gap-xs">
          <div className="flex items-center justify-between gap-sm">
            <h1 className="font-headline text-headline-md text-on-background text-balance">
              {isPreferencesMode ? 'Language Preferences' : 'Choose Your Languages'}
            </h1>
            <span
              className="shrink-0 px-md py-xs rounded-full bg-primary-container text-primary text-label-sm tabular-nums border border-primary/20 whitespace-nowrap"
              aria-live="polite"
            >
              {count} of {MAX_LANGUAGES} selected
            </span>
          </div>
          <p className="text-body-sm text-on-surface-variant text-pretty">
            {isPreferencesMode
              ? 'Update up to 3 preferred languages for Home and Library. Reading progress, bookmarks, and annotations are preserved.'
              : 'Select up to 3 preferred languages for reading and collections. You can change them anytime in Profile Settings.'}
          </p>
        </div>

        {/* Removable Selected Language Chips */}
        <div
          className="flex flex-wrap items-center gap-sm min-h-8"
          aria-label="Selected languages"
        >
          {count === 0 ? (
            <span className="text-label-sm text-on-surface-variant">
              Select at least 1 language below
            </span>
          ) : (
            draft.map((id) => {
              const lang = LANGUAGES.find((l) => l.id === id);
              if (!lang) return null;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => toggleLanguage(lang.id)}
                  aria-label={`Remove ${lang.label}`}
                  className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-primary-container border border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-state-change"
                >
                  <span className={`${lang.fontClass} text-label-sm leading-none`} lang={lang.lang}>
                    {lang.native}
                  </span>
                  <Icon name="close" className="text-[15px]" />
                </button>
              );
            })
          )}
        </div>

        {/* Spacious 2-Column, 5-Row Multi-Select Language Grid */}
        <div
          className="grid grid-cols-2 gap-md"
          role="group"
          aria-label="Preferred reading languages (select up to 3)"
        >
          {LANGUAGES.map((lang) => {
            const isSelected = draft.includes(lang.id);
            const isDisabled = !isSelected && maxReached;

            const cardStyle = isSelected
              ? 'bg-primary-container border-2 border-primary'
              : isDisabled
                ? 'bg-surface border border-outline opacity-45 cursor-not-allowed'
                : 'bg-surface border border-outline hover:border-primary/50';

            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => toggleLanguage(lang.id)}
                role="checkbox"
                aria-checked={isSelected}
                disabled={isDisabled}
                className={`w-full min-h-[88px] rounded-md p-lg flex items-center justify-between gap-sm text-left transition-colors duration-state-change ${cardStyle}`}
              >
                <div className="flex flex-col gap-xs min-w-0">
                  <span
                    className={`${lang.fontClass} text-[20px] leading-[26px] font-semibold text-on-surface truncate`}
                    lang={lang.lang}
                  >
                    {lang.native}
                  </span>
                  <span className="text-body-sm text-on-surface-variant truncate">
                    {lang.label}
                  </span>
                </div>
                <Icon
                  name={isSelected ? 'check_box' : 'check_box_outline_blank'}
                  filled={isSelected}
                  className={`shrink-0 text-[22px] ${
                    isSelected ? 'text-primary' : 'text-outline-variant'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <p className="text-label-sm text-on-surface-variant text-center">
          More regional languages will be added in future releases.
        </p>
      </main>

      <footer className="sticky bottom-0 bg-background border-t border-outline px-lg pt-md pb-xl shrink-0">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={count === 0}
          className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-95 transition-opacity duration-state-change disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <span className="text-[14px] font-semibold">
            {isPreferencesMode ? 'Save Changes' : 'Continue'}
          </span>
        </button>
      </footer>
    </div>
  );
}

/* 1.6 · Free vs Premium Membership */
export function MembershipSelectionScreen() {
  const { goTo } = useApp();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Membership"
        onBack={() => goTo('languages', { languageMode: 'onboarding' })}
      />

      <main className="flex-1 px-page py-lg flex flex-col gap-xl pb-2xl">
        <div className="flex flex-col gap-sm">
          <h1 className="font-headline text-headline-md text-on-background text-balance">
            Choose Your Membership
          </h1>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            Both plans include full access to the Manujothi book library. Choose Premium for
            dedicated device security and management.
          </p>
        </div>

        {/* Free Card */}
        <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-lg">
          <header className="flex items-center justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <h2 className="text-title-md text-on-surface">Free Membership</h2>
              <p className="text-body-sm text-on-surface-variant">
                Basic registration, no ID required
              </p>
            </div>
            <span className="text-title-md text-on-surface tabular-nums shrink-0">₹0</span>
          </header>

          <ul className="flex flex-col gap-sm">
            <li className="flex items-center gap-sm text-body-sm text-on-surface">
              <Icon name="check" className="text-success text-[18px]" />
              <span>Free books</span>
            </li>
            <li className="flex items-center gap-sm text-body-sm text-on-surface">
              <Icon name="check" className="text-success text-[18px]" />
              <span>Unlimited authenticated devices</span>
            </li>
            <li className="flex items-center gap-sm text-body-sm text-on-surface">
              <Icon name="check" className="text-success text-[18px]" />
              <span>Basic registration</span>
            </li>
            <li className="flex items-center gap-sm text-body-sm text-on-surface-variant">
              <Icon name="remove" className="text-on-surface-variant text-[18px]" />
              <span>No Linked Devices Management</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => goTo('free-registration')}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-surface text-primary border border-outline font-label hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <span className="text-label-lg">Continue Free</span>
          </button>
        </article>

        {/* Premium Card */}
        <article className="bg-surface border-2 border-primary rounded-lg p-lg flex flex-col gap-lg">
          <header className="flex items-start justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <div className="flex items-center gap-sm flex-wrap">
                <h2 className="text-title-md text-on-surface">Premium Membership</h2>
                <span className="px-sm py-xs rounded-full bg-accent-container text-on-accent-container text-label-sm whitespace-nowrap">
                  Verified
                </span>
              </div>
              <p className="text-body-sm text-on-surface-variant">
                Structured Primary &amp; Secondary device control
              </p>
            </div>
            <span className="text-label-lg text-primary tabular-nums shrink-0 whitespace-nowrap">
              From ₹150/mo
            </span>
          </header>

          <ul className="flex flex-col gap-sm">
            {[
              'One Primary device',
              'Configurable Secondary devices',
              'Secure QR device linking',
              'Device management & remote removal',
              'Device activity history',
            ].map((benefit) => (
              <li key={benefit} className="flex items-center gap-sm text-body-sm text-on-surface">
                <Icon name="check_circle" className="text-primary text-[18px]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => goTo('premium-plan', { planEntry: 'membership' })}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Choose Premium</span>
          </button>
        </article>
      </main>
    </div>
  );
}
