export type ScreenId =
  | 'splash'
  | 'welcome'
  | 'about-app'
  | 'about-registration'
  | 'languages'
  | 'membership'
  | 'free-registration'
  | 'otp'
  | 'otp-recovery'
  | 'registration-success'
  | 'premium-plan'
  | 'id-upload'
  | 'ocr-failure'
  | 'review-details'
  | 'surepass'
  | 'kyc-failed'
  | 'payment'
  | 'payment-failed'
  | 'payment-success'
  | 'sign-in'
  | 'forgot-password'
  | 'home-dashboard'
  | 'home'
  | 'library'
  | 'search'
  | 'book-details'
  | 'saved'
  | 'reader'
  | 'profile'
  | 'free-profile'
  | 'edit-profile'
  | 'reading-preferences'
  | 'help-privacy'
  | 'manage-subscription'
  | 'upgrade-premium'
  | 'cancel-subscription'
  | 'subscription-expired'
  | 'linked-devices'
  | 'generate-qr'
  | 'scan-qr'
  | 'qr-failed'
  | 'device-replacement'
  | 'device-details'
  | 'device-activity'
  | 'system-states';

export type MembershipTier = 'free' | 'premium';
export type BillingCycle = 'annual' | 'monthly';
export type OtpFlow = 'free' | 'premium' | 'recovery';
export type OtpState = 'default' | 'error' | 'timeout';
export type OtpRecoveryTab = 'invalid' | 'expired';
export type IdUploadState = 'preview' | 'ocr' | 'error';
export type ReviewState = 'ready' | 'processing' | 'mismatch';
export type SurepassState = 'processing' | 'failed' | 'success';
export type PaymentState = 'ready' | 'processing' | 'failed';
export type PaymentIssueState = 'failed' | 'pending' | 'cancelled';
export type ReaderTheme = 'light' | 'sepia' | 'dark';
export type ReaderSize = 'sm' | 'md' | 'lg';
export type LanguageMode = 'onboarding' | 'preferences';
export type LibraryViewState = 'grid' | 'loading' | 'empty';
export type SavedTab = 'bookmarks' | 'highlights' | 'notes' | 'books';
export type MainNavTab = 'home' | 'library' | 'saved' | 'profile';
export type InfoTab = 'help' | 'privacy';
export type RecoveryStep = 'request' | 'reset' | 'done';
export type SystemStateTab = 'offline' | 'api' | 'session';
export type QrScanState = 'camera' | 'verifying' | 'invalid' | 'success';
export type DeviceStatus = 'authorized' | 'deactivated' | 'inactive90';
export type ProfileRoute = 'profile' | 'free-profile';

export type PaymentMethod =
  | 'UPI AutoPay (Razorpay)'
  | 'Credit / Debit Card'
  | 'NetBanking';

export interface LanguageItem {
  id: string;
  native: string;
  label: string;
  lang: string;
  fontClass: string;
}

export interface BookParagraph {
  id: string;
  before?: string;
  highlight?: string;
  after?: string;
  text?: string;
  attachNoteAfter?: boolean;
}

export interface BookChapter {
  id: string;
  tocLabel: string;
  headerSubtitle: string;
  heading: string;
  page: number;
  progress: number;
  paragraphs: BookParagraph[];
}

export type CoverMotif = 'lotus' | 'palm' | 'lantern' | 'mandala' | 'bow' | 'wheel' | 'book';

export interface BookItem {
  id: string;
  languageId: string;
  languageLabel: string;
  languageDisplay: string;
  title: string;
  shortTitle: string;
  displayTitle: string;
  metaSubtitle: string;
  searchKeywords: string;
  author: string;
  description: string;
  totalPages: number;
  defaultChapterIdx: number;
  defaultProgress: number;
  coverTone: 'forest' | 'gold' | 'burgundy' | 'parchment' | 'sage' | 'indigo';
  coverMotif: CoverMotif;
  isRegional?: boolean;
  isCoreCatalog?: boolean;
  chapters: BookChapter[];
}

export interface SavedBookmark {
  id: string;
  bookId: string;
  chapterIdx: number;
  bookTitle: string;
  bookLang?: string;
  location: string;
  meta: string;
}

export interface SavedHighlight {
  id: string;
  bookId: string;
  chapterIdx: number;
  source: string;
  date: string;
  quote: string;
}

export interface SavedNote {
  id: string;
  bookId: string;
  chapterIdx: number;
  source: string;
  body: string;
  updatedAt: string;
  isInline?: boolean;
}

export interface LinkedDevice {
  id: string;
  name: string;
  type: 'smartphone' | 'tablet' | 'laptop';
  iconName: string;
  platform: string;
  categoryLabel: string;
  role: 'Primary' | 'Secondary';
  location: string;
  lastLogin: string;
  lastActive: string;
  shortActive: string;
  status: DeviceStatus;
}

export interface DeviceActivityItem {
  id: string;
  title: string;
  timestamp: string;
  detail: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  countryCode: string;
  mobile: string;
  idType: string;
  maskedId: string;
  dob: string;
  membership: MembershipTier;
  isVerified: boolean;
  isSignedIn: boolean;
}

export interface PersistedState {
  selectedLanguages: string[];
  billingCycle: BillingCycle;
  autoRenewCancelled: boolean;
  paymentMethod: PaymentMethod;
  profile: UserProfile;
  bookmarkedIds: string[];
  bookmarks: SavedBookmark[];
  highlights: SavedHighlight[];
  notes: SavedNote[];
  readingProgress: Record<string, number>;
  chapterByBook: Record<string, number>;
  readerTheme: ReaderTheme;
  readerSize: ReaderSize;
  autoSync: boolean;
  devices: LinkedDevice[];
  deviceActivity: DeviceActivityItem[];
  lastReceiptId: string;
}
