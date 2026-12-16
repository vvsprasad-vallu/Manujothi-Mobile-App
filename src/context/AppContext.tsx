import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  APP_STATE_STORAGE_KEY,
  ASSETS,
  BOOKS,
  INITIAL_BOOKMARKS,
  INITIAL_DEVICE_ACTIVITY,
  INITIAL_DEVICES,
  INITIAL_HIGHLIGHTS,
  INITIAL_NOTES,
  LANGUAGES,
  LANGUAGES_STORAGE_KEY,
  LEGACY_STATE_STORAGE_KEY,
  LEGACY_STATE_V2_KEY,
  MAX_LANGUAGES,
} from '../data/catalog';
import type {
  BillingCycle,
  DeviceActivityItem,
  InfoTab,
  LanguageMode,
  LinkedDevice,
  OtpFlow,
  OtpRecoveryTab,
  PaymentMethod,
  PersistedState,
  ProfileRoute,
  ReaderSize,
  ReaderTheme,
  RecoveryStep,
  SavedBookmark,
  SavedHighlight,
  SavedNote,
  ScreenId,
  SurepassState,
  UserProfile,
} from '../types';

const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Ananya Sharma',
  email: 'ananya.sharma@example.in',
  countryCode: '+91',
  mobile: '98401 72310',
  idType: 'Aadhaar',
  maskedId: 'XXXX-XXXX-4821',
  dob: '14 Aug 1986',
  membership: 'premium',
  isVerified: true,
  isSignedIn: false,
};

const DEFAULT_STATE: PersistedState = {
  selectedLanguages: ['en'],
  billingCycle: 'annual',
  autoRenewCancelled: false,
  paymentMethod: 'UPI AutoPay (Razorpay)',
  profile: DEFAULT_PROFILE,
  bookmarkedIds: ['bhagavad-gita', 'thirukkural'],
  bookmarks: INITIAL_BOOKMARKS,
  highlights: INITIAL_HIGHLIGHTS,
  notes: INITIAL_NOTES,
  readingProgress: {
    'bhagavad-gita': 42,
    thirukkural: 18,
  },
  chapterByBook: {
    'bhagavad-gita': 2,
    thirukkural: 0,
  },
  readerTheme: 'light',
  readerSize: 'md',
  autoSync: true,
  devices: INITIAL_DEVICES,
  deviceActivity: INITIAL_DEVICE_ACTIVITY,
  lastReceiptId: 'MJ-2026-84192',
};

const VALID_SCREENS: ScreenId[] = [
  'splash',
  'welcome',
  'about-app',
  'about-registration',
  'languages',
  'membership',
  'free-registration',
  'otp',
  'otp-recovery',
  'registration-success',
  'premium-plan',
  'id-upload',
  'ocr-failure',
  'review-details',
  'surepass',
  'kyc-failed',
  'payment',
  'payment-failed',
  'payment-success',
  'sign-in',
  'forgot-password',
  'home-dashboard',
  'home',
  'library',
  'search',
  'book-details',
  'saved',
  'reader',
  'profile',
  'free-profile',
  'edit-profile',
  'reading-preferences',
  'help-privacy',
  'manage-subscription',
  'upgrade-premium',
  'cancel-subscription',
  'subscription-expired',
  'linked-devices',
  'generate-qr',
  'scan-qr',
  'qr-failed',
  'device-replacement',
  'device-details',
  'device-activity',
  'system-states',
];

const VALID_BOOK_IDS = new Set(BOOKS.map((b) => b.id));

function formatNowStamp(): string {
  return '16 Dec 2026, 09:41';
}

function loadInitialState(): PersistedState {
  let base: PersistedState = {
    ...DEFAULT_STATE,
    profile: { ...DEFAULT_PROFILE },
    bookmarks: [...INITIAL_BOOKMARKS],
    highlights: [...INITIAL_HIGHLIGHTS],
    notes: [...INITIAL_NOTES],
    readingProgress: { ...DEFAULT_STATE.readingProgress },
    chapterByBook: { ...DEFAULT_STATE.chapterByBook },
    devices: [...INITIAL_DEVICES],
    deviceActivity: [...INITIAL_DEVICE_ACTIVITY],
  };

  try {
    const rawV3 = localStorage.getItem(APP_STATE_STORAGE_KEY);
    if (rawV3) {
      const parsed = JSON.parse(rawV3) as Partial<PersistedState>;
      const validBookmarked = Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds.filter((id) => VALID_BOOK_IDS.has(id))
        : base.bookmarkedIds;
      base = {
        ...base,
        ...parsed,
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}) },
        devices:
          Array.isArray(parsed.devices) &&
          parsed.devices.length > 0 &&
          typeof parsed.devices[0]?.iconName === 'string'
            ? parsed.devices
            : INITIAL_DEVICES,
        deviceActivity:
          Array.isArray(parsed.deviceActivity) && parsed.deviceActivity.length > 0
            ? parsed.deviceActivity
            : INITIAL_DEVICE_ACTIVITY,
        bookmarkedIds: validBookmarked,
        bookmarks: Array.isArray(parsed.bookmarks)
          ? parsed.bookmarks.filter((b) => VALID_BOOK_IDS.has(b.bookId))
          : base.bookmarks,
        highlights: Array.isArray(parsed.highlights)
          ? parsed.highlights.filter((h) => VALID_BOOK_IDS.has(h.bookId))
          : base.highlights,
        notes: Array.isArray(parsed.notes)
          ? parsed.notes.filter((n) => VALID_BOOK_IDS.has(n.bookId))
          : base.notes,
        readingProgress: { ...base.readingProgress, ...(parsed.readingProgress ?? {}) },
        chapterByBook: { ...base.chapterByBook, ...(parsed.chapterByBook ?? {}) },
        autoSync: typeof parsed.autoSync === 'boolean' ? parsed.autoSync : true,
        autoRenewCancelled: Boolean(parsed.autoRenewCancelled),
      };
    } else {
      const rawLegacy =
        localStorage.getItem(LEGACY_STATE_V2_KEY) ||
        localStorage.getItem(LEGACY_STATE_STORAGE_KEY);
      if (rawLegacy) {
        const legacy = JSON.parse(rawLegacy) as Partial<PersistedState>;
        if (legacy.profile) base.profile = { ...DEFAULT_PROFILE, ...legacy.profile };
        if (legacy.billingCycle) base.billingCycle = legacy.billingCycle;
        if (legacy.paymentMethod) base.paymentMethod = legacy.paymentMethod;
        if (legacy.readerTheme) base.readerTheme = legacy.readerTheme;
        if (legacy.readerSize) base.readerSize = legacy.readerSize;
        if (Array.isArray(legacy.bookmarkedIds)) {
          base.bookmarkedIds = legacy.bookmarkedIds.filter((id) => VALID_BOOK_IDS.has(id));
        }
        if (Array.isArray(legacy.bookmarks)) {
          base.bookmarks = legacy.bookmarks.filter((b) => VALID_BOOK_IDS.has(b.bookId));
        }
        if (Array.isArray(legacy.highlights)) {
          base.highlights = legacy.highlights.filter((h) => VALID_BOOK_IDS.has(h.bookId));
        }
        if (Array.isArray(legacy.notes)) {
          base.notes = legacy.notes.filter((n) => VALID_BOOK_IDS.has(n.bookId));
        }
        if (legacy.readingProgress) {
          base.readingProgress = { ...base.readingProgress, ...legacy.readingProgress };
        }
        if (legacy.chapterByBook) {
          base.chapterByBook = { ...base.chapterByBook, ...legacy.chapterByBook };
        }
      }
    }

    const savedLangs = JSON.parse(localStorage.getItem(LANGUAGES_STORAGE_KEY) || 'null');
    if (Array.isArray(savedLangs) && savedLangs.length > 0) {
      const filtered = savedLangs
        .filter((id): id is string => typeof id === 'string' && LANGUAGES.some((l) => l.id === id))
        .slice(0, MAX_LANGUAGES);
      if (filtered.length > 0) {
        base.selectedLanguages = filtered;
      }
    }
  } catch {
    // Ignore storage access errors
  }

  return base;
}

function getScreenFromLocation(): ScreenId {
  const hash = window.location.hash.replace(/^#\/?/, '') as ScreenId;
  if (VALID_SCREENS.includes(hash)) return hash;
  const pathSeg = window.location.pathname.replace(/^\/+|\/+$/g, '') as ScreenId;
  if (VALID_SCREENS.includes(pathSeg)) return pathSeg;
  return 'splash';
}

export interface NavigateOptions {
  otpFlow?: OtpFlow;
  otpRecoveryTab?: OtpRecoveryTab;
  languageMode?: LanguageMode;
  returnToProfile?: ProfileRoute;
  surepassInitial?: SurepassState;
  surepassAutoRun?: boolean;
  bookId?: string;
  chapterIdx?: number;
  searchQuery?: string;
  libraryLanguage?: string;
  infoTab?: InfoTab;
  recoveryStep?: RecoveryStep;
  deviceId?: string;
  upgradeFrom?: 'manage-subscription' | 'free-profile';
  premiumEntry?: 'premium-plan' | 'upgrade-premium';
  planEntry?: 'membership' | 'subscription-expired';
  scanOrigin?: 'sign-in' | 'generate-qr';
  openPaymentSheet?: boolean;
  replace?: boolean;
}

interface AppContextValue {
  screen: ScreenId;
  state: PersistedState;
  otpFlow: OtpFlow;
  otpRecoveryTab: OtpRecoveryTab;
  lastEnteredOtp: string;
  setLastEnteredOtp: (val: string) => void;
  languageMode: LanguageMode;
  languageReturnProfile: ProfileRoute;
  languageSavedBanner: boolean;
  dismissLanguageSavedBanner: () => void;
  showLanguageSavedBanner: () => void;
  surepassInitial: SurepassState;
  surepassAutoRun: boolean;
  uploadedIdUrl: string;
  uploadedIdLabel: string;
  setUploadedId: (url: string, label: string) => void;
  activeBookId: string;
  activeDeviceId: string;
  libraryLanguage: string;
  setLibraryLanguage: (lang: string) => void;
  infoTab: InfoTab;
  recoveryStep: RecoveryStep;
  upgradeFrom: 'manage-subscription' | 'free-profile';
  premiumEntry: 'premium-plan' | 'upgrade-premium';
  planEntry: 'membership' | 'subscription-expired';
  scanOrigin: 'sign-in' | 'generate-qr';
  openPaymentSheet: boolean;
  clearOpenPaymentSheet: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  toast: string | null;
  showToast: (message: string) => void;
  goTo: (next: ScreenId, options?: NavigateOptions) => void;
  goBack: (fallback: ScreenId) => void;
  setSelectedLanguages: (ids: string[]) => void;
  setBillingCycle: (cycle: BillingCycle) => void;
  setAutoRenewCancelled: (cancelled: boolean) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleBookmark: (bookId: string) => void;
  togglePageBookmark: (bookmark: Omit<SavedBookmark, 'id'>) => boolean;
  toggleHighlight: (highlight: Omit<SavedHighlight, 'id'>) => boolean;
  saveNote: (note: { bookId: string; chapterIdx: number; source: string; body: string }) => void;
  deleteNote: (noteId: string) => void;
  setBookChapter: (bookId: string, chapterIdx: number, progress: number) => void;
  setReaderTheme: (theme: ReaderTheme) => void;
  setReaderSize: (size: ReaderSize) => void;
  setAutoSync: (enabled: boolean) => void;
  addSecondaryDevice: (name: string) => void;
  removeDevice: (deviceId: string, reason?: 'removed' | 'replaced') => void;
  transferPrimaryDevice: (deviceId: string) => void;
  logDeviceActivity: (title: string, detail: string) => void;
  resetSession: () => void;
  frameScrollRef: React.RefObject<HTMLDivElement | null>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [screen, setScreen] = useState<ScreenId>(getScreenFromLocation);
  const [, setHistory] = useState<ScreenId[]>([]);
  const [otpFlow, setOtpFlow] = useState<OtpFlow>('free');
  const [otpRecoveryTab, setOtpRecoveryTab] = useState<OtpRecoveryTab>('invalid');
  const [lastEnteredOtp, setLastEnteredOtp] = useState('481920');
  const [languageMode, setLanguageMode] = useState<LanguageMode>('onboarding');
  const [languageReturnProfile, setLanguageReturnProfile] = useState<ProfileRoute>('profile');
  const [languageSavedBanner, setLanguageSavedBanner] = useState(false);
  const [surepassInitial, setSurepassInitial] = useState<SurepassState>('processing');
  const [surepassAutoRun, setSurepassAutoRun] = useState(false);
  const [uploadedIdUrl, setUploadedIdUrl] = useState<string>(ASSETS.sampleId);
  const [uploadedIdLabel, setUploadedIdLabel] = useState<string>('Sample ID captured');
  const [activeBookId, setActiveBookId] = useState<string>('bhagavad-gita');
  const [activeDeviceId, setActiveDeviceId] = useState<string>('dev-ipad');
  const [libraryLanguage, setLibraryLanguage] = useState<string>('all');
  const [infoTab, setInfoTab] = useState<InfoTab>('help');
  const [recoveryStep, setRecoveryStep] = useState<RecoveryStep>('request');
  const [upgradeFrom, setUpgradeFrom] = useState<'manage-subscription' | 'free-profile'>(
    'manage-subscription'
  );
  const [premiumEntry, setPremiumEntry] = useState<'premium-plan' | 'upgrade-premium'>(
    'premium-plan'
  );
  const [planEntry, setPlanEntry] = useState<'membership' | 'subscription-expired'>('membership');
  const [scanOrigin, setScanOrigin] = useState<'sign-in' | 'generate-qr'>('sign-in');
  const [openPaymentSheet, setOpenPaymentSheet] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>('Gita');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const frameScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(APP_STATE_STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(LANGUAGES_STORAGE_KEY, JSON.stringify(state.selectedLanguages));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!window.location.hash && window.location.pathname !== '/') {
      const initial = getScreenFromLocation();
      window.history.replaceState(null, '', `/#${initial}`);
    }
    const onLocationChange = () => {
      setScreen(getScreenFromLocation());
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  const scrollTop = useCallback(() => {
    if (frameScrollRef.current) {
      frameScrollRef.current.scrollTo({ top: 0 });
    }
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0 });
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const dismissLanguageSavedBanner = useCallback(() => setLanguageSavedBanner(false), []);
  const showLanguageSavedBanner = useCallback(() => setLanguageSavedBanner(true), []);
  const clearOpenPaymentSheet = useCallback(() => setOpenPaymentSheet(false), []);

  const goTo = useCallback(
    (next: ScreenId, options?: NavigateOptions) => {
      if (options?.otpFlow) setOtpFlow(options.otpFlow);
      if (options?.otpRecoveryTab) setOtpRecoveryTab(options.otpRecoveryTab);
      if (options?.languageMode) {
        setLanguageMode(options.languageMode);
      } else if (next === 'languages' && !options) {
        setLanguageMode('onboarding');
      }
      if (options?.returnToProfile) {
        setLanguageReturnProfile(options.returnToProfile);
      }
      if (next !== 'profile' && next !== 'free-profile') {
        setLanguageSavedBanner(false);
      }
      if (options?.surepassInitial) {
        setSurepassInitial(options.surepassInitial);
      } else if (next === 'surepass') {
        setSurepassInitial('processing');
      }
      if (typeof options?.surepassAutoRun === 'boolean') {
        setSurepassAutoRun(options.surepassAutoRun);
      } else if (next === 'surepass') {
        setSurepassAutoRun(false);
      }
      if (options?.bookId && VALID_BOOK_IDS.has(options.bookId)) {
        setActiveBookId(options.bookId);
      }
      if (options?.bookId && typeof options.chapterIdx === 'number') {
        const targetBookId = options.bookId;
        const targetChapterIdx = options.chapterIdx;
        const targetBook = BOOKS.find((b) => b.id === targetBookId);
        const chapterProgress = targetBook?.chapters[targetChapterIdx]?.progress;
        setState((prev) => ({
          ...prev,
          chapterByBook: { ...prev.chapterByBook, [targetBookId]: targetChapterIdx },
          readingProgress:
            typeof chapterProgress === 'number'
              ? { ...prev.readingProgress, [targetBookId]: chapterProgress }
              : prev.readingProgress,
        }));
      }
      if (typeof options?.searchQuery === 'string') {
        setSearchQuery(options.searchQuery);
      } else if (next === 'search' && screen !== 'book-details') {
        setSearchQuery('Gita');
      }
      if (typeof options?.libraryLanguage === 'string') {
        setLibraryLanguage(options.libraryLanguage);
      } else if (next === 'library' && screen !== 'book-details') {
        setLibraryLanguage('all');
      }
      if (options?.infoTab) {
        setInfoTab(options.infoTab);
      }
      if (options?.recoveryStep) {
        setRecoveryStep(options.recoveryStep);
      } else if (next === 'forgot-password') {
        setRecoveryStep('request');
      }
      if (options?.deviceId) {
        setActiveDeviceId(options.deviceId);
      }
      if (options?.upgradeFrom) {
        setUpgradeFrom(options.upgradeFrom);
      } else if (next === 'upgrade-premium' && !options) {
        setUpgradeFrom('manage-subscription');
      }
      if (options?.premiumEntry) {
        setPremiumEntry(options.premiumEntry);
      } else if (
        next === 'id-upload' &&
        !options &&
        screen !== 'review-details' &&
        screen !== 'ocr-failure' &&
        screen !== 'kyc-failed'
      ) {
        setPremiumEntry('premium-plan');
      }
      if (options?.planEntry) {
        setPlanEntry(options.planEntry);
      } else if (next === 'premium-plan' && !options && screen !== 'id-upload') {
        setPlanEntry('membership');
      }
      if (options?.scanOrigin) {
        setScanOrigin(options.scanOrigin);
      } else if (
        next === 'scan-qr' &&
        !options &&
        screen !== 'qr-failed' &&
        screen !== 'device-replacement'
      ) {
        setScanOrigin('sign-in');
      }
      if (next === 'payment') {
        setOpenPaymentSheet(Boolean(options?.openPaymentSheet));
      } else {
        setOpenPaymentSheet(false);
      }

      setHistory((prev) =>
        options?.replace || next === screen ? prev : [...prev.slice(-24), screen]
      );
      setScreen(next);
      if (window.location.hash !== `#${next}`) {
        if (options?.replace) {
          window.history.replaceState(null, '', `#${next}`);
        } else {
          window.history.pushState(null, '', `#${next}`);
        }
      }
      scrollTop();
    },
    [screen, scrollTop]
  );

  const goBack = useCallback(
    (fallback: ScreenId) => {
      setHistory((prev) => {
        if (prev.length === 0) {
          setScreen(fallback);
          window.history.replaceState(null, '', `#${fallback}`);
          return prev;
        }
        const copy = [...prev];
        const previous = copy.pop() ?? fallback;
        setScreen(previous);
        window.history.replaceState(null, '', `#${previous}`);
        return copy;
      });
      scrollTop();
    },
    [scrollTop]
  );

  const setSelectedLanguages = useCallback((ids: string[]) => {
    const clean = Array.from(new Set(ids)).slice(0, MAX_LANGUAGES);
    if (clean.length === 0) return;
    setState((prev) => ({ ...prev, selectedLanguages: clean }));
  }, []);

  const setBillingCycle = useCallback((billingCycle: BillingCycle) => {
    setState((prev) => ({ ...prev, billingCycle }));
  }, []);

  const setAutoRenewCancelled = useCallback((autoRenewCancelled: boolean) => {
    setState((prev) => ({ ...prev, autoRenewCancelled }));
  }, []);

  const setPaymentMethod = useCallback((paymentMethod: PaymentMethod) => {
    setState((prev) => ({ ...prev, paymentMethod }));
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  const setUploadedId = useCallback((url: string, label: string) => {
    setUploadedIdUrl(url);
    setUploadedIdLabel(label);
  }, []);

  const toggleBookmark = useCallback((bookId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(bookId);
      const bookmarkedIds = exists
        ? prev.bookmarkedIds.filter((id) => id !== bookId)
        : [...prev.bookmarkedIds, bookId];
      return { ...prev, bookmarkedIds };
    });
  }, []);

  const togglePageBookmark = useCallback(
    (entry: Omit<SavedBookmark, 'id'>): boolean => {
      const willAdd = !state.bookmarks.some(
        (b) => b.bookId === entry.bookId && b.chapterIdx === entry.chapterIdx
      );
      setState((prev) => {
        const exists = prev.bookmarks.some(
          (b) => b.bookId === entry.bookId && b.chapterIdx === entry.chapterIdx
        );
        if (exists) {
          return {
            ...prev,
            bookmarks: prev.bookmarks.filter(
              (b) => !(b.bookId === entry.bookId && b.chapterIdx === entry.chapterIdx)
            ),
          };
        }
        return {
          ...prev,
          bookmarks: [{ ...entry, id: `bm-${Date.now()}` }, ...prev.bookmarks],
        };
      });
      return willAdd;
    },
    [state.bookmarks]
  );

  const toggleHighlight = useCallback(
    (entry: Omit<SavedHighlight, 'id'>): boolean => {
      const willAdd = !state.highlights.some(
        (h) => h.bookId === entry.bookId && h.chapterIdx === entry.chapterIdx
      );
      setState((prev) => {
        const exists = prev.highlights.some(
          (h) => h.bookId === entry.bookId && h.chapterIdx === entry.chapterIdx
        );
        if (exists) {
          return {
            ...prev,
            highlights: prev.highlights.filter(
              (h) => !(h.bookId === entry.bookId && h.chapterIdx === entry.chapterIdx)
            ),
          };
        }
        return {
          ...prev,
          highlights: [{ ...entry, id: `hl-${Date.now()}` }, ...prev.highlights],
        };
      });
      return willAdd;
    },
    [state.highlights]
  );

  const saveNote = useCallback(
    ({
      bookId,
      chapterIdx,
      source,
      body,
    }: {
      bookId: string;
      chapterIdx: number;
      source: string;
      body: string;
    }) => {
      const trimmed = body.trim();
      if (!trimmed) return;
      const dateStr = 'Updated 16 Dec 2026';
      setState((prev) => {
        const existingIdx = prev.notes.findIndex(
          (n) => n.bookId === bookId && n.chapterIdx === chapterIdx
        );
        if (existingIdx >= 0) {
          const copy = [...prev.notes];
          copy[existingIdx] = {
            ...copy[existingIdx],
            body: trimmed,
            updatedAt: dateStr,
          };
          return { ...prev, notes: copy };
        }
        const nextNote: SavedNote = {
          id: `note-${Date.now()}`,
          bookId,
          chapterIdx,
          source,
          body: trimmed,
          updatedAt: dateStr,
          isInline: true,
        };
        return { ...prev, notes: [nextNote, ...prev.notes] };
      });
    },
    []
  );

  const deleteNote = useCallback((noteId: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  }, []);

  const setBookChapter = useCallback((bookId: string, chapterIdx: number, progress: number) => {
    setState((prev) => ({
      ...prev,
      chapterByBook: { ...prev.chapterByBook, [bookId]: chapterIdx },
      readingProgress: {
        ...prev.readingProgress,
        [bookId]: Math.max(0, Math.min(100, Math.round(progress))),
      },
    }));
  }, []);

  const setReaderTheme = useCallback((readerTheme: ReaderTheme) => {
    setState((prev) => ({ ...prev, readerTheme }));
  }, []);

  const setReaderSize = useCallback((readerSize: ReaderSize) => {
    setState((prev) => ({ ...prev, readerSize }));
  }, []);

  const setAutoSync = useCallback((autoSync: boolean) => {
    setState((prev) => ({ ...prev, autoSync }));
  }, []);

  const logDeviceActivity = useCallback((title: string, detail: string) => {
    const entry: DeviceActivityItem = {
      id: `act-${Date.now()}`,
      title,
      timestamp: formatNowStamp(),
      detail,
    };
    setState((prev) => ({
      ...prev,
      deviceActivity: [entry, ...prev.deviceActivity].slice(0, 30),
    }));
  }, []);

  const addSecondaryDevice = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const isLaptop = /mac|book|laptop|pc|desktop|windows/i.test(trimmed);
    const isIpad = /ipad/i.test(trimmed);
    const isTablet = /tab|tablet|pad/i.test(trimmed);
    const newDevice: LinkedDevice = {
      id: `dev-${Date.now()}`,
      name: trimmed,
      type: isLaptop ? 'laptop' : isIpad || isTablet ? 'tablet' : 'smartphone',
      iconName: isLaptop
        ? 'laptop_mac'
        : isIpad
          ? 'tablet_mac'
          : isTablet
            ? 'tablet_android'
            : 'smartphone',
      platform: isIpad ? 'iPadOS' : isLaptop ? 'Desktop' : isTablet ? 'Android' : 'Mobile',
      categoryLabel: isIpad ? 'Tablet' : isTablet ? 'Android Tablet' : isLaptop ? 'Laptop' : 'Phone',
      role: 'Secondary',
      location: 'Chennai, IN',
      lastLogin: '16 Dec 2026',
      lastActive: 'Just now',
      shortActive: 'Active now',
      status: 'authorized',
    };
    setState((prev) => {
      const primary = prev.devices.find((d) => d.role === 'Primary')?.name ?? 'Primary device';
      return {
        ...prev,
        devices: [...prev.devices, newDevice],
        deviceActivity: [
          {
            id: `act-${Date.now()}`,
            title: 'Secondary Device Linked',
            timestamp: formatNowStamp(),
            detail: `${trimmed} linked via QR from ${primary}`,
          },
          ...prev.deviceActivity,
        ],
      };
    });
  }, []);

  const removeDevice = useCallback(
    (deviceId: string, reason: 'removed' | 'replaced' = 'removed') => {
      setState((prev) => {
        const target = prev.devices.find((d) => d.id === deviceId);
        if (!target || target.role === 'Primary') return prev;
        const nextDevices = prev.devices.filter((d) => d.id !== deviceId);
        const event: DeviceActivityItem = {
          id: `act-${Date.now()}`,
          title: reason === 'replaced' ? 'Device Replaced' : 'Device Deactivated',
          timestamp: formatNowStamp(),
          detail:
            reason === 'replaced'
              ? `${target.name} deactivated to free a Secondary slot`
              : `${target.name} removed remotely`,
        };
        return {
          ...prev,
          devices: nextDevices,
          deviceActivity: [event, ...prev.deviceActivity],
        };
      });
    },
    []
  );

  const transferPrimaryDevice = useCallback((deviceId: string) => {
    setState((prev) => {
      const nextPrimary = prev.devices.find((d) => d.id === deviceId);
      const oldPrimary = prev.devices.find((d) => d.role === 'Primary');
      if (!nextPrimary || nextPrimary.role === 'Primary') return prev;
      const updated: LinkedDevice[] = prev.devices.map((d) => {
        if (d.id === deviceId) {
          return { ...d, role: 'Primary', status: 'authorized', lastActive: 'Active now', shortActive: 'Active now' };
        }
        if (d.role === 'Primary') {
          return { ...d, role: 'Secondary', status: 'deactivated', lastActive: 'Signed out' };
        }
        return d;
      });
      const event: DeviceActivityItem = {
        id: `act-${Date.now()}`,
        title: 'Primary Device Transfer',
        timestamp: formatNowStamp(),
        detail: `Primary role transferred from ${oldPrimary?.name ?? 'previous device'} to ${nextPrimary.name}`,
      };
      return {
        ...prev,
        devices: updated,
        deviceActivity: [event, ...prev.deviceActivity],
      };
    });
  }, []);

  const resetSession = useCallback(() => {
    try {
      localStorage.removeItem(APP_STATE_STORAGE_KEY);
      localStorage.removeItem(LEGACY_STATE_V2_KEY);
      localStorage.removeItem(LEGACY_STATE_STORAGE_KEY);
      localStorage.removeItem(LANGUAGES_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setState({
      ...DEFAULT_STATE,
      profile: { ...DEFAULT_PROFILE },
      bookmarks: [...INITIAL_BOOKMARKS],
      highlights: [...INITIAL_HIGHLIGHTS],
      notes: [...INITIAL_NOTES],
      readingProgress: { ...DEFAULT_STATE.readingProgress },
      chapterByBook: { ...DEFAULT_STATE.chapterByBook },
      devices: [...INITIAL_DEVICES],
      deviceActivity: [...INITIAL_DEVICE_ACTIVITY],
    });
    setOtpFlow('free');
    setOtpRecoveryTab('invalid');
    setLastEnteredOtp('481920');
    setLanguageMode('onboarding');
    setLanguageReturnProfile('profile');
    setLanguageSavedBanner(false);
    setSurepassInitial('processing');
    setSurepassAutoRun(false);
    setInfoTab('help');
    setRecoveryStep('request');
    setUpgradeFrom('manage-subscription');
    setPremiumEntry('premium-plan');
    setPlanEntry('membership');
    setScanOrigin('sign-in');
    setOpenPaymentSheet(false);
    setUploadedIdUrl(ASSETS.sampleId);
    setUploadedIdLabel('Sample ID captured');
    setActiveBookId('bhagavad-gita');
    setActiveDeviceId('dev-ipad');
    setLibraryLanguage('all');
    setSearchQuery('Gita');
    setHistory([]);
    setScreen('splash');
    window.history.replaceState(null, '', '#splash');
    scrollTop();
    showToast('Session reset to start');
  }, [scrollTop, showToast]);

  const value = useMemo<AppContextValue>(
    () => ({
      screen,
      state,
      otpFlow,
      otpRecoveryTab,
      lastEnteredOtp,
      setLastEnteredOtp,
      languageMode,
      languageReturnProfile,
      languageSavedBanner,
      dismissLanguageSavedBanner,
      showLanguageSavedBanner,
      surepassInitial,
      surepassAutoRun,
      uploadedIdUrl,
      uploadedIdLabel,
      setUploadedId,
      activeBookId,
      activeDeviceId,
      libraryLanguage,
      setLibraryLanguage,
      infoTab,
      recoveryStep,
      upgradeFrom,
      premiumEntry,
      planEntry,
      scanOrigin,
      openPaymentSheet,
      clearOpenPaymentSheet,
      searchQuery,
      setSearchQuery,
      toast,
      showToast,
      goTo,
      goBack,
      setSelectedLanguages,
      setBillingCycle,
      setAutoRenewCancelled,
      setPaymentMethod,
      updateProfile,
      toggleBookmark,
      togglePageBookmark,
      toggleHighlight,
      saveNote,
      deleteNote,
      setBookChapter,
      setReaderTheme,
      setReaderSize,
      setAutoSync,
      addSecondaryDevice,
      removeDevice,
      transferPrimaryDevice,
      logDeviceActivity,
      resetSession,
      frameScrollRef,
    }),
    [
      screen,
      state,
      otpFlow,
      otpRecoveryTab,
      lastEnteredOtp,
      languageMode,
      languageReturnProfile,
      languageSavedBanner,
      dismissLanguageSavedBanner,
      showLanguageSavedBanner,
      surepassInitial,
      surepassAutoRun,
      uploadedIdUrl,
      uploadedIdLabel,
      setUploadedId,
      activeBookId,
      activeDeviceId,
      libraryLanguage,
      infoTab,
      recoveryStep,
      upgradeFrom,
      premiumEntry,
      planEntry,
      scanOrigin,
      openPaymentSheet,
      clearOpenPaymentSheet,
      searchQuery,
      toast,
      showToast,
      goTo,
      goBack,
      setSelectedLanguages,
      setBillingCycle,
      setAutoRenewCancelled,
      setPaymentMethod,
      updateProfile,
      toggleBookmark,
      togglePageBookmark,
      toggleHighlight,
      saveNote,
      deleteNote,
      setBookChapter,
      setReaderTheme,
      setReaderSize,
      setAutoSync,
      addSecondaryDevice,
      removeDevice,
      transferPrimaryDevice,
      logDeviceActivity,
      resetSession,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
