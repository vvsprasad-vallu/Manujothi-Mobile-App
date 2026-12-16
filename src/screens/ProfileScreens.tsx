import React, { useEffect, useMemo, useState } from 'react';
import { BottomNav, MemberAvatar } from '../components/BookArtwork';
import { ConfirmModal, Icon, StateSwitcher, StatusBar, TopHeader } from '../components/Chrome';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/catalog';
import type { InfoTab, ReaderSize, ReaderTheme } from '../types';

function useLanguageSummary(): string {
  const { state } = useApp();
  return useMemo(() => {
    const names = state.selectedLanguages
      .map((id) => LANGUAGES.find((l) => l.id === id)?.label)
      .filter((n): n is string => Boolean(n));
    return names.length > 0 ? names.join(', ') : 'English';
  }, [state.selectedLanguages]);
}

/* 18 · My Profile */
export function MyProfileScreen() {
  const {
    state,
    updateProfile,
    languageSavedBanner,
    dismissLanguageSavedBanner,
    goTo,
    showToast,
  } = useApp();
  const [signOutOpen, setSignOutOpen] = useState(false);
  const langSummary = useLanguageSummary();

  const isPremium = state.profile.membership === 'premium';
  const secondaryCount = state.devices.filter(
    (d) => d.role === 'Secondary' && d.status !== 'deactivated'
  ).length;

  const setTier = (tier: 'premium' | 'free') => {
    updateProfile({ membership: tier });
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Header */}
        <header className="px-page pt-sm pb-md flex items-center justify-between gap-sm">
          <h1 className="font-headline text-headline-md text-on-background">Profile</h1>
          <div
            className="flex items-center gap-xs bg-surface-container-low p-xs rounded-md border border-outline shrink-0"
            role="tablist"
            aria-label="Membership tier preview"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isPremium}
              onClick={() => setTier('premium')}
              className={
                isPremium
                  ? 'py-xs px-sm rounded-sm bg-surface text-on-surface text-label-sm font-medium border border-outline'
                  : 'py-xs px-sm rounded-sm text-on-surface-variant text-label-sm font-medium border border-transparent'
              }
            >
              Premium
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isPremium}
              onClick={() => setTier('free')}
              className={
                !isPremium
                  ? 'py-xs px-sm rounded-sm bg-surface text-on-surface text-label-sm font-medium border border-outline'
                  : 'py-xs px-sm rounded-sm text-on-surface-variant text-label-sm font-medium border border-transparent'
              }
            >
              Free
            </button>
          </div>
        </header>

        <main className="flex-1 px-page pb-xl flex flex-col gap-xl">
          {languageSavedBanner && (
            <div className="bg-primary-container border border-primary/25 rounded-md px-md py-sm flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm min-w-0">
                <Icon name="check_circle" className="text-primary text-[18px] shrink-0" />
                <span className="text-body-sm text-primary">
                  Language preferences updated for Home &amp; Library.
                </span>
              </div>
              <button
                type="button"
                onClick={dismissLanguageSavedBanner}
                aria-label="Dismiss"
                className="text-primary p-xs shrink-0"
              >
                <Icon name="close" className="text-[16px]" />
              </button>
            </div>
          )}

          {/* User Identity Card */}
          <button
            type="button"
            onClick={() => goTo('edit-profile')}
            className="bg-surface border border-outline rounded-lg p-lg flex items-center justify-between gap-md hover:border-primary transition-colors text-left w-full"
          >
            <div className="flex items-center gap-lg min-w-0">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-outline shrink-0">
                <MemberAvatar name={state.profile.fullName} size="lg" />
              </div>
              <div className="flex flex-col gap-xs min-w-0">
                <div className="flex items-center gap-sm">
                  <h2 className="text-title-md text-on-surface truncate">
                    {state.profile.fullName}
                  </h2>
                  <span
                    className={`px-sm py-xs rounded-full text-label-sm shrink-0 ${
                      isPremium
                        ? 'bg-accent-container text-on-accent-container'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {isPremium ? 'Premium' : 'Free'}
                  </span>
                </div>
                <span className="text-body-sm text-on-surface-variant truncate">
                  {state.profile.email}
                </span>
                <span className="text-label-sm text-on-surface-variant tabular-nums">
                  {state.profile.countryCode} {state.profile.mobile}
                </span>
              </div>
            </div>
            <Icon name="edit" className="text-on-surface-variant text-[20px] shrink-0" />
          </button>

          {/* Account & Subscription Links */}
          <section className="bg-surface border border-outline rounded-lg divide-y divide-outline overflow-hidden">
            <button
              type="button"
              onClick={() => goTo('manage-subscription')}
              className="w-full min-h-[56px] px-lg flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="card_membership" className="text-primary text-[22px] shrink-0" />
                <span className="text-body-md text-on-surface truncate">Manage Subscription</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>

            {isPremium && (
              <button
                type="button"
                onClick={() => goTo('linked-devices')}
                className="w-full min-h-[56px] px-lg flex items-center justify-between gap-sm hover:bg-surface-container-low transition-colors text-left"
              >
                <div className="flex items-center gap-md min-w-0">
                  <Icon name="devices" className="text-primary text-[22px] shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-body-md text-on-surface truncate">Linked Devices</span>
                    <span className="text-label-sm text-on-surface-variant tabular-nums truncate">
                      1 Primary · {secondaryCount} Secondary
                    </span>
                  </div>
                </div>
                <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                goTo('languages', { languageMode: 'preferences', returnToProfile: 'profile' })
              }
              className="w-full min-h-[56px] px-lg flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="translate" className="text-primary text-[22px] shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-body-md text-on-surface">Language Preferences</span>
                  <span className="text-label-sm text-on-surface-variant truncate">
                    {langSummary}
                  </span>
                </div>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => goTo('reading-preferences')}
              className="w-full min-h-[56px] px-lg flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="menu_book" className="text-primary text-[22px] shrink-0" />
                <span className="text-body-md text-on-surface truncate">Reading Preferences</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>
          </section>

          {/* Support & Legal */}
          <section className="bg-surface border border-outline rounded-lg divide-y divide-outline overflow-hidden">
            <button
              type="button"
              onClick={() => goTo('help-privacy', { infoTab: 'help' })}
              className="w-full min-h-[56px] px-lg flex items-center justify-between gap-sm hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="help_outline" className="text-on-surface-variant text-[22px] shrink-0" />
                <span className="text-body-md text-on-surface truncate">Help and Support</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => goTo('help-privacy', { infoTab: 'privacy' })}
              className="w-full min-h-[56px] px-lg flex items-center justify-between gap-sm hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="policy" className="text-on-surface-variant text-[22px] shrink-0" />
                <span className="text-body-md text-on-surface truncate">Privacy Policy</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>
          </section>

          {/* Sign Out */}
          <button
            type="button"
            onClick={() => setSignOutOpen(true)}
            className="w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-error font-label flex items-center justify-center gap-sm hover:bg-error-container/40 transition-colors"
          >
            <Icon name="logout" className="text-[20px]" />
            <span className="text-label-lg">Sign Out</span>
          </button>
        </main>
      </div>

      <BottomNav
        active="profile"
        homeScreen={isPremium ? 'home-dashboard' : 'home'}
        profileScreen="profile"
      />

      <ConfirmModal
        open={signOutOpen}
        title="Sign Out of Manujothi?"
        confirmLabel="Sign Out"
        confirmTone="error"
        onCancel={() => setSignOutOpen(false)}
        onConfirm={() => {
          setSignOutOpen(false);
          updateProfile({ isSignedIn: false });
          showToast('Signed out');
          goTo('sign-in', { replace: true });
        }}
      >
        Your reading progress, bookmarks, and annotations will synchronize before signing out.
      </ConfirmModal>
    </div>
  );
}

/* 42 · Free Member Profile */
export function FreeMemberProfileScreen() {
  const {
    state,
    updateProfile,
    languageSavedBanner,
    dismissLanguageSavedBanner,
    goTo,
    showToast,
  } = useApp();
  const langSummary = useLanguageSummary();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Header */}
        <header className="px-page pt-sm pb-md flex items-center justify-between gap-sm">
          <h1 className="font-headline text-headline-md text-on-background">Profile</h1>
          <span className="px-md py-xs rounded-full bg-surface-container text-on-surface text-label-sm">
            Free Member
          </span>
        </header>

        <main className="flex-1 px-page pb-xl flex flex-col gap-lg">
          {languageSavedBanner && (
            <div className="bg-primary-container border border-primary/25 rounded-md px-md py-sm flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm min-w-0">
                <Icon name="check_circle" className="text-primary text-[18px] shrink-0" />
                <span className="text-body-sm text-primary">
                  Language preferences updated for Home &amp; Library.
                </span>
              </div>
              <button
                type="button"
                onClick={dismissLanguageSavedBanner}
                aria-label="Dismiss"
                className="text-primary p-xs shrink-0"
              >
                <Icon name="close" className="text-[16px]" />
              </button>
            </div>
          )}

          {/* User Identity Card */}
          <button
            type="button"
            onClick={() => goTo('edit-profile')}
            className="bg-surface border border-outline rounded-lg p-lg flex items-center justify-between gap-md hover:border-primary transition-colors text-left w-full"
          >
            <div className="flex items-center gap-lg min-w-0">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-outline shrink-0">
                <MemberAvatar name={state.profile.fullName} size="lg" />
              </div>
              <div className="flex flex-col gap-xs min-w-0">
                <div className="flex items-center gap-sm">
                  <h2 className="text-title-md text-on-surface truncate">
                    {state.profile.fullName}
                  </h2>
                  <span className="px-sm py-xs rounded-full bg-surface-container text-on-surface text-label-sm shrink-0">
                    Free
                  </span>
                </div>
                <span className="text-body-sm text-on-surface-variant truncate">
                  {state.profile.email}
                </span>
                <span className="text-label-sm text-on-surface-variant">
                  Unlimited authenticated devices
                </span>
              </div>
            </div>
            <Icon name="edit" className="text-on-surface-variant text-[20px] shrink-0" />
          </button>

          {/* Upgrade Banner */}
          <button
            type="button"
            onClick={() => goTo('upgrade-premium', { upgradeFrom: 'free-profile' })}
            className="bg-primary-container border border-primary/25 rounded-lg p-lg flex items-center justify-between gap-md hover:border-primary transition-colors text-left w-full"
          >
            <div className="flex flex-col gap-xs">
              <span className="text-title-md text-primary">Upgrade to Premium</span>
              <span className="text-body-sm text-on-primary-container">
                Unlock QR device linking, Secondary device limit, and device activity history.
              </span>
            </div>
            <Icon name="arrow_forward" className="text-primary text-[22px] shrink-0" />
          </button>

          {/* Preferences (No Linked Devices for Free Users) */}
          <section className="bg-surface border border-outline rounded-lg divide-y divide-outline overflow-hidden">
            <button
              type="button"
              onClick={() =>
                goTo('languages', { languageMode: 'preferences', returnToProfile: 'free-profile' })
              }
              className="w-full min-h-[56px] px-lg flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="translate" className="text-primary text-[22px] shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-body-md text-on-surface">Language Preferences</span>
                  <span className="text-label-sm text-on-surface-variant truncate">
                    {langSummary}
                  </span>
                </div>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => goTo('reading-preferences')}
              className="w-full min-h-[56px] px-lg flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="menu_book" className="text-primary text-[22px] shrink-0" />
                <span className="text-body-md text-on-surface truncate">Reading Preferences</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => goTo('help-privacy', { infoTab: 'help' })}
              className="w-full min-h-[56px] px-lg flex items-center justify-between gap-sm hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-md min-w-0">
                <Icon name="help_outline" className="text-on-surface-variant text-[22px] shrink-0" />
                <span className="text-body-md text-on-surface truncate">Help &amp; Privacy Policy</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
            </button>
          </section>

          {/* Sign Out */}
          <button
            type="button"
            onClick={() => {
              updateProfile({ isSignedIn: false });
              showToast('Signed out');
              goTo('sign-in', { replace: true });
            }}
            className="w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-error font-label flex items-center justify-center gap-sm hover:bg-error-container/40 transition-colors"
          >
            <Icon name="logout" className="text-[20px]" />
            <span className="text-label-lg">Sign Out</span>
          </button>
        </main>
      </div>

      <BottomNav active="profile" homeScreen="home" profileScreen="free-profile" />
    </div>
  );
}

/* 31 · Edit Profile */
export function EditProfileScreen() {
  const { state, updateProfile, goBack, showToast } = useApp();
  const [fullName, setFullName] = useState(state.profile.fullName);
  const [email, setEmail] = useState(state.profile.email);
  const [phone, setPhone] = useState(
    `${state.profile.countryCode} ${state.profile.mobile}`.trim()
  );
  const [saved, setSaved] = useState(false);
  const [nameErr, setNameErr] = useState(false);
  const [emailErr, setEmailErr] = useState(false);
  const [phoneErr, setPhoneErr] = useState(false);

  const fallback = state.profile.membership === 'premium' ? 'profile' : 'free-profile';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    const isNameValid = trimmedName.length >= 2;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const isPhoneValid = digitsOnly.length >= 7 && digitsOnly.length <= 15;

    setNameErr(!isNameValid);
    setEmailErr(!isEmailValid);
    setPhoneErr(!isPhoneValid);

    if (!isNameValid || !isEmailValid || !isPhoneValid) {
      setSaved(false);
      return;
    }

    const match = trimmedPhone.match(/^(\+\d{1,3})\s*(.*)$/);
    updateProfile({
      fullName: trimmedName,
      email: trimmedEmail,
      countryCode: match ? match[1] : state.profile.countryCode,
      mobile: match ? match[2] : trimmedPhone,
    });
    setSaved(true);
    showToast('Profile details updated');
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Personal Details"
        onBack={() => goBack(fallback)}
        backLabel="Back to Profile"
      />

      <form
        onSubmit={handleSave}
        noValidate
        className="flex-1 px-page py-md flex flex-col justify-between gap-lg"
      >
        <section className="flex flex-col gap-lg">
          <div className="flex items-center gap-lg">
            <div className="w-16 h-16 rounded-full overflow-hidden border border-outline shrink-0">
              <MemberAvatar name={fullName || state.profile.fullName} size="lg" />
            </div>
            <div className="flex flex-col gap-xs min-w-0">
              <h1 className="font-headline text-headline-md text-on-background">Edit Profile</h1>
              <span className="text-label-sm text-primary">
                {state.profile.membership === 'premium'
                  ? 'Identity verified (Premium)'
                  : 'Free Membership'}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <label htmlFor="prof-name" className="text-label-md text-on-surface">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (saved) setSaved(false);
                  if (nameErr) setNameErr(false);
                }}
                className={`w-full min-h-[52px] px-lg rounded-md bg-surface border text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary ${
                  nameErr ? 'border-error' : 'border-outline'
                }`}
              />
              {nameErr && (
                <span role="alert" className="text-label-sm text-error">
                  Please enter your full name.
                </span>
              )}
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="prof-email" className="text-label-md text-on-surface">
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (saved) setSaved(false);
                  if (emailErr) setEmailErr(false);
                }}
                className={`w-full min-h-[52px] px-lg rounded-md bg-surface border text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary ${
                  emailErr ? 'border-error' : 'border-outline'
                }`}
              />
              {emailErr && (
                <span role="alert" className="text-label-sm text-error">
                  Please enter a valid email address.
                </span>
              )}
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="prof-mobile" className="text-label-md text-on-surface">
                Mobile Number
              </label>
              <input
                id="prof-mobile"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (saved) setSaved(false);
                  if (phoneErr) setPhoneErr(false);
                }}
                className={`w-full min-h-[52px] px-lg rounded-md bg-surface border text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary ${
                  phoneErr ? 'border-error' : 'border-outline'
                }`}
              />
              {phoneErr && (
                <span role="alert" className="text-label-sm text-error">
                  Please enter a valid mobile number.
                </span>
              )}
            </div>
          </div>

          {saved && (
            <div
              role="status"
              className="bg-success-container text-on-success-container rounded-md p-md flex items-center gap-sm"
            >
              <Icon name="check_circle" className="text-[18px]" />
              <span className="text-body-sm">Profile details updated.</span>
            </div>
          )}
        </section>

        <footer className="pb-lg">
          <button
            type="submit"
            className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Save Changes
          </button>
        </footer>
      </form>
    </div>
  );
}

/* 32 · Reading Preferences */
export function ReadingPreferencesScreen() {
  const { state, setReaderTheme, setReaderSize, setAutoSync, goBack, showToast } = useApp();
  const [theme, setTheme] = useState<ReaderTheme>(state.readerTheme);
  const [size, setSize] = useState<ReaderSize>(state.readerSize);
  const [sync, setSync] = useState<boolean>(state.autoSync);

  const fallback = state.profile.membership === 'premium' ? 'profile' : 'free-profile';
  const sizePxLabel = size === 'sm' ? '18 px' : size === 'lg' ? '20 px' : '19 px';

  const handleSave = () => {
    setReaderTheme(theme);
    setReaderSize(size);
    setAutoSync(sync);
    showToast('Reading preferences saved');
    goBack(fallback);
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Reading Preferences"
        onBack={() => goBack(fallback)}
        backLabel="Back to Profile"
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <h1 className="font-headline text-headline-md text-on-background">Reader Defaults</h1>
            <p className="text-body-sm text-on-surface-variant">
              Customize default theme, font size, and synchronization across your authorized
              devices.
            </p>
          </div>

          {/* Default Theme */}
          <div className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
            <span className="text-title-md text-on-surface">Default Reading Theme</span>
            <div className="grid grid-cols-3 gap-sm">
              {(
                [
                  { id: 'light', label: 'Light', cls: 'bg-reader-light-bg text-reader-light-text' },
                  { id: 'sepia', label: 'Sepia', cls: 'bg-reader-sepia-bg text-reader-sepia-text' },
                  { id: 'dark', label: 'Dark', cls: 'bg-reader-dark-bg text-reader-dark-text' },
                ] as { id: ReaderTheme; label: string; cls: string }[]
              ).map((opt) => {
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTheme(opt.id)}
                    className={`min-h-[48px] rounded-md text-label-md transition-colors ${opt.cls} ${
                      active ? 'border-2 border-primary' : 'border border-outline'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Size */}
          <div className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <span className="text-title-md text-on-surface">Default Font Size</span>
              <span className="text-label-md text-primary tabular-nums">{sizePxLabel}</span>
            </div>
            <div className="grid grid-cols-3 gap-sm">
              {(
                [
                  { id: 'sm', label: '18 px' },
                  { id: 'md', label: '19 px' },
                  { id: 'lg', label: '20 px' },
                ] as { id: ReaderSize; label: string }[]
              ).map((opt) => {
                const active = size === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSize(opt.id)}
                    className={
                      active
                        ? 'min-h-[44px] rounded-md bg-primary-container border-2 border-primary text-primary text-label-md tabular-nums'
                        : 'min-h-[44px] rounded-md bg-surface-container-low border border-outline text-on-surface text-label-md tabular-nums'
                    }
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sync Toggle */}
          <label className="bg-surface border border-outline rounded-lg p-lg flex items-center justify-between gap-md cursor-pointer">
            <div className="flex flex-col gap-xs">
              <span className="text-body-md text-on-surface font-medium">
                Auto-Sync Reading Data
              </span>
              <span className="text-label-sm text-on-surface-variant">
                Sync progress, bookmarks, highlights, and notes
              </span>
            </div>
            <input
              type="checkbox"
              checked={sync}
              onChange={(e) => setSync(e.target.checked)}
              aria-label="Auto-sync reading data"
              className="w-5 h-5 rounded-sm accent-primary border-outline shrink-0"
            />
          </label>

          <p className="text-label-sm text-on-surface-variant">
            Proposed reader preference controls pending client approval.
          </p>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Save Preferences
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 33 · Help & Privacy */
export function HelpPrivacyScreen() {
  const { state, infoTab, goBack, showToast } = useApp();
  const [tab, setTab] = useState<InfoTab>(infoTab);

  useEffect(() => {
    setTab(infoTab);
  }, [infoTab]);

  const fallback = state.profile.membership === 'premium' ? 'profile' : 'free-profile';

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />
        <TopHeader
          title="Help & Privacy"
          onBack={() => goBack(fallback)}
          backLabel="Back to Profile"
        />

        <main className="flex-1 px-page py-md flex flex-col gap-lg pb-xl">
          <StateSwitcher<InfoTab>
            ariaLabel="Information section"
            value={tab}
            onChange={setTab}
            options={[
              { value: 'help', label: 'Help & Support' },
              { value: 'privacy', label: 'Privacy Policy' },
            ]}
          />

          {tab === 'help' ? (
            <section className="flex flex-col gap-md">
              <h1 className="font-headline text-headline-md text-on-background">
                Help &amp; Support
              </h1>
              <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-xs">
                <h2 className="text-title-md text-on-surface">
                  How does QR device linking work?
                </h2>
                <p className="text-body-sm text-on-surface-variant">
                  Premium users generate a one-time QR code on their Primary device and scan it from
                  a Secondary device to authorize it.
                </p>
              </article>
              <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-xs">
                <h2 className="text-title-md text-on-surface">
                  Will changing languages delete my notes?
                </h2>
                <p className="text-body-sm text-on-surface-variant">
                  No. Updating preferred languages in Profile updates Home and Library collections
                  while keeping all reading progress, bookmarks, and annotations.
                </p>
              </article>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText('support@manujothi.org').catch(() => undefined);
                  showToast('Support email copied: support@manujothi.org');
                }}
                className="w-full bg-surface border border-outline rounded-lg p-lg flex items-center justify-between gap-sm hover:border-primary transition-colors text-left"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-body-md text-on-surface font-medium">Support Desk</span>
                  <span className="text-label-sm text-on-surface-variant truncate">
                    support@manujothi.org
                  </span>
                </div>
                <Icon name="mail" className="text-primary text-[22px] shrink-0" />
              </button>
            </section>
          ) : (
            <section className="flex flex-col gap-md">
              <h1 className="font-headline text-headline-md text-on-background">Privacy Policy</h1>
              <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm">
                <h2 className="text-title-md text-on-surface">Identity Verification Privacy</h2>
                <p className="text-body-sm text-on-surface-variant">
                  Government IDs are used strictly for one-time Premium verification. Sensitive
                  numbers are masked during review.
                </p>
              </article>
              <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm">
                <h2 className="text-title-md text-on-surface">Reading &amp; Device Data</h2>
                <p className="text-body-sm text-on-surface-variant">
                  Bookmarks, highlights, and reading progress synchronize securely across your
                  authorized devices.
                </p>
              </article>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
