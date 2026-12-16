import type {
  BookItem,
  DeviceActivityItem,
  LanguageItem,
  LinkedDevice,
  SavedBookmark,
  SavedHighlight,
  SavedNote,
  ScreenId,
} from '../types';

export const ASSETS = {
  welcome: '/src/assets/images/onboarding_welcome_1797409397900.jpg',
  multilingual: '/src/assets/images/onboarding_multilingual_1797409397257.jpg',
  synced: '/src/assets/images/onboarding_synced_1797409399253.jpg',
  sampleId: '/src/assets/images/sample_id_card_1797409400405.jpg',
} as const;

export const MAX_LANGUAGES = 3;
export const MAX_SECONDARY_DEVICES = 2;
export const LANGUAGES_STORAGE_KEY = 'manujothi_preferred_languages';
export const APP_STATE_STORAGE_KEY = 'manujothi_app_state_v3';
export const LEGACY_STATE_V2_KEY = 'manujothi_app_state_v2';
export const LEGACY_STATE_STORAGE_KEY = 'manujothi_app_state_v1';

export const LANGUAGES: LanguageItem[] = [
  { id: 'en', native: 'English', label: 'English', lang: 'en', fontClass: 'font-body' },
  { id: 'ta', native: 'தமிழ்', label: 'Tamil', lang: 'ta', fontClass: 'font-regional' },
  { id: 'te', native: 'తెలుగు', label: 'Telugu', lang: 'te', fontClass: 'font-regional' },
  { id: 'hi', native: 'हिन्दी', label: 'Hindi', lang: 'hi', fontClass: 'font-regional' },
  { id: 'mr', native: 'मराठी', label: 'Marathi', lang: 'mr', fontClass: 'font-regional' },
  { id: 'bn', native: 'বাংলা', label: 'Bengali', lang: 'bn', fontClass: 'font-regional' },
  { id: 'kn', native: 'ಕನ್ನಡ', label: 'Kannada', lang: 'kn', fontClass: 'font-regional' },
  { id: 'ml', native: 'മലയാളം', label: 'Malayalam', lang: 'ml', fontClass: 'font-regional' },
  { id: 'gu', native: 'ગુજરાતી', label: 'Gujarati', lang: 'gu', fontClass: 'font-regional' },
  { id: 'pa', native: 'ਪੰਜਾਬੀ', label: 'Punjabi', lang: 'pa', fontClass: 'font-regional' },
];

export const WELCOME_SLIDES = [
  {
    img: ASSETS.welcome,
    alt: 'Open book radiating gentle warm light',
    cropClass: 'object-cover',
    title: 'A World of Wisdom Awaits You',
    desc: 'Read timeless spiritual works and multilingual literature in a calm, distraction-free library.',
  },
  {
    img: ASSETS.multilingual,
    alt: 'Editorial illustration of multilingual digital reading',
    cropClass: 'crop-multilingual',
    title: 'Read in Your Native Script',
    desc: 'Explore curated editions in English, Tamil, and Telugu with comfortable typography for every age.',
  },
  {
    img: ASSETS.synced,
    alt: 'Smartphone and tablet displaying synchronized reading pages',
    cropClass: 'object-cover',
    title: 'Synced Across Your Devices',
    desc: 'Pick up right where you left off with bookmarks, highlights, and reading progress saved seamlessly.',
  },
];

export const INITIAL_DEVICES: LinkedDevice[] = [
  {
    id: 'dev-primary',
    name: 'iPhone 15 Pro',
    type: 'smartphone',
    iconName: 'smartphone',
    platform: 'iOS',
    categoryLabel: 'iPhone',
    role: 'Primary',
    location: 'Chennai, IN',
    lastLogin: '12 Dec 2026',
    lastActive: 'Active now',
    shortActive: 'Active now',
    status: 'authorized',
  },
  {
    id: 'dev-ipad',
    name: 'iPad Air (5th Gen)',
    type: 'tablet',
    iconName: 'tablet_mac',
    platform: 'iPadOS',
    categoryLabel: 'Tablet',
    role: 'Secondary',
    location: 'Chennai, IN',
    lastLogin: '10 Dec 2026',
    lastActive: '2 hours ago',
    shortActive: 'Active 2h ago',
    status: 'authorized',
  },
  {
    id: 'dev-galaxy',
    name: 'Samsung Galaxy Tab S9',
    type: 'tablet',
    iconName: 'tablet_android',
    platform: 'Android',
    categoryLabel: 'Android Tablet',
    role: 'Secondary',
    location: 'Chennai, IN',
    lastLogin: '04 Dec 2026',
    lastActive: '3 days ago',
    shortActive: 'Active 3d ago',
    status: 'authorized',
  },
];

export const INITIAL_DEVICE_ACTIVITY: DeviceActivityItem[] = [
  {
    id: 'act-1',
    title: 'Secondary Device Linked',
    timestamp: '04 Dec 2026, 18:42',
    detail: 'Samsung Galaxy Tab S9 linked via QR from iPhone 15 Pro',
  },
  {
    id: 'act-2',
    title: 'Device Replaced',
    timestamp: '28 Nov 2026, 11:15',
    detail: 'OnePlus Pad deactivated; iPad Air (5th Gen) authorized',
  },
  {
    id: 'act-3',
    title: 'Primary Device Transfer',
    timestamp: '15 Nov 2026, 09:30',
    detail: 'Primary role transferred from iPhone 13 to iPhone 15 Pro',
  },
  {
    id: 'act-4',
    title: 'Device Deactivated',
    timestamp: '02 Nov 2026, 14:20',
    detail: 'Kindle Fire HD removed remotely',
  },
  {
    id: 'act-5',
    title: 'Subscription Upgraded',
    timestamp: '16 Oct 2026, 10:05',
    detail: 'Premium Annual plan activated on iPhone 13',
  },
  {
    id: 'act-6',
    title: 'Device Registered',
    timestamp: '16 Oct 2026, 09:58',
    detail: 'iPhone 13 registered as initial account device',
  },
];

export const HOME_LANGUAGE_COLLECTIONS = [
  { filterValue: 'English', label: 'English', countLabel: '18 books', regional: false },
  { filterValue: 'Tamil', label: 'தமிழ்', lang: 'ta', countLabel: '14 books', regional: true },
  { filterValue: 'Telugu', label: 'తెలుగు', lang: 'te', countLabel: '12 books', regional: true },
] as const;

export const BOOKS: BookItem[] = [
  {
    id: 'bhagavad-gita',
    languageId: 'en',
    languageLabel: 'English',
    languageDisplay: 'English',
    title: 'Bhagavad Gita',
    shortTitle: 'Bhagavad Gita',
    displayTitle: 'Bhagavad Gita',
    metaSubtitle: '18 Chapters · Complete Edition',
    searchKeywords: 'bhagavad gita english meditation yoga dhyana chapters vyasa scripture',
    author: 'Manujothi Editorial Circle',
    description:
      'A clear, contemplative presentation of the Bhagavad Gita arranged for unhurried daily reading. Includes chapter summaries, verse reflections, and synchronized bookmarks and personal annotations.',
    totalPages: 152,
    defaultChapterIdx: 2,
    defaultProgress: 42,
    coverTone: 'forest',
    coverMotif: 'lotus',
    isCoreCatalog: true,
    chapters: [
      {
        id: 'bg-ch1',
        tocLabel: "Chapter 1 · Arjuna's Dilemma",
        headerSubtitle: "Chapter 1 · Arjuna's Dilemma",
        heading: "Chapter 1: Arjuna's Dilemma",
        page: 1,
        progress: 4,
        paragraphs: [
          {
            id: 'bg-1-p1',
            text: 'Standing between the two gathered lines on the sacred plain of Kurukshetra, Arjuna paused to behold teachers, elders, and lifelong companions arrayed before him.',
          },
          {
            id: 'bg-1-p2',
            text: 'Overcome by compassion and sorrow, his bow slipped from his grasp. In that quiet turning point of honest hesitation, the timeless dialogue of discernment and duty begins.',
          },
        ],
      },
      {
        id: 'bg-ch2',
        tocLabel: 'Chapter 2 · Path of Wisdom',
        headerSubtitle: 'Chapter 2 · Path of Wisdom',
        heading: 'Chapter 2: Sankhya Yoga',
        page: 14,
        progress: 14,
        paragraphs: [
          {
            id: 'bg-2-p1',
            text: 'Steadiness of understanding does not sway with gain or loss, praise or blame. Those who act with a calm and devoted heart remain inwardly free in the midst of every duty.',
          },
          {
            id: 'bg-2-p2',
            text: 'Even a small measure of sincere practice steadies the intellect and shelters the seeker from fear, turning ordinary work into thoughtful offering.',
          },
        ],
      },
      {
        id: 'bg-ch6',
        tocLabel: 'Chapter 6 · Yoga of Meditation',
        headerSubtitle: 'Chapter 6 · The Yoga of Meditation',
        heading: 'Chapter 6: Dhyana Yoga',
        page: 64,
        progress: 42,
        paragraphs: [
          {
            id: 'bg-6-p1',
            text: 'One who is serene, fearless, and steadfast in contemplation, holding the mind in quietness, discovers an inward stillness that remains undisturbed by passing circumstances.',
          },
          {
            id: 'bg-6-p2',
            highlight:
              'When the mind rests steady like a lamp in a windless place, clarity arises naturally from within.',
            after:
              ' Through gentle, regular practice rather than force, scattered attention gathers into calm awareness.',
            attachNoteAfter: true,
          },
          {
            id: 'bg-6-p3',
            text: 'Neither excess nor severe deprivation leads to steadiness; balance in rest, nourishment, and daily action sustains a peaceful mind across every season of life.',
          },
        ],
      },
      {
        id: 'bg-ch12',
        tocLabel: 'Chapter 12 · Path of Devotion',
        headerSubtitle: 'Chapter 12 · Path of Devotion',
        heading: 'Chapter 12: Bhakti Yoga',
        page: 108,
        progress: 71,
        paragraphs: [
          {
            id: 'bg-12-p1',
            text: 'Free from ill will toward all beings, friendly and compassionate, steady in contentment and forgiving in spirit—such a reader embodies quiet devotion in everyday life.',
          },
          {
            id: 'bg-12-p2',
            text: 'Where contemplation deepens into kindness, discipline softens into joy, and wisdom is reflected effortlessly in gentle speech and steady service.',
          },
        ],
      },
    ],
  },
  {
    id: 'thirukkural',
    languageId: 'ta',
    languageLabel: 'Tamil',
    languageDisplay: 'தமிழ்',
    title: 'Thirukkural',
    shortTitle: 'திருக்குறள்',
    displayTitle: 'திருக்குறள் (Thirukkural)',
    metaSubtitle: 'Classical Ethics · Tamil Edition',
    searchKeywords: 'thirukkural tamil திருக்குறள் thiruvalluvar ethics couplet learning',
    author: 'Thiruvalluvar',
    description:
      'Timeless Tamil couplets on virtue, household grace, learning, and quiet compassion. Presented in clear Noto Sans Tamil typography with gentle commentary for unhurried daily study.',
    totalPages: 144,
    defaultChapterIdx: 0,
    defaultProgress: 18,
    coverTone: 'gold',
    coverMotif: 'palm',
    isRegional: true,
    isCoreCatalog: true,
    chapters: [
      {
        id: 'tk-ch1',
        tocLabel: 'கல்வி · Couplet 391 (Learning)',
        headerSubtitle: 'Couplet 391 · Learning',
        heading: 'அதிகாரம் 40: கல்வி (Learning)',
        page: 26,
        progress: 18,
        paragraphs: [
          {
            id: 'tk-1-p1',
            highlight: 'கற்க கசடறக் கற்பவை கற்றபின் நிற்க அதற்குத் தக.',
            after: '',
          },
          {
            id: 'tk-1-p2',
            text: 'Learn thoroughly and without flaw what is worthy to be learned; having learned, live steadily in accordance with that wisdom. True study shines clearest in humble, consistent conduct.',
          },
          {
            id: 'tk-1-p3',
            text: 'தினமும் அமைதியாக ஒரு குறளைச் சிந்திப்பது மனதிற்குத் தெளிவையும், சொல்லிற்கு இனிமையையும், வாழ்க்கைக்கு நல்ல நெறியையும் தருகிறது.',
          },
        ],
      },
      {
        id: 'tk-ch2',
        tocLabel: 'இனியவை கூறல் · Pleasant Speech',
        headerSubtitle: 'Couplet 95 · Pleasant Speech',
        heading: 'அதிகாரம் 10: இனியவை கூறல்',
        page: 52,
        progress: 36,
        paragraphs: [
          {
            id: 'tk-2-p1',
            text: 'பணிவுடையன் இன்சொலன் ஆதல் ஒருவற்கு அணியல்ல மற்றுப் பிற.',
          },
          {
            id: 'tk-2-p2',
            text: 'Humility and kind, sincere words are the truest ornament a person can wear; no other adornment endures as long or brings as much peace.',
          },
        ],
      },
    ],
  },
  {
    id: 'manujothi-quarterly',
    languageId: 'en',
    languageLabel: 'English',
    languageDisplay: 'English',
    title: 'Manujothi Quarterly',
    shortTitle: 'Manujothi Quarterly',
    displayTitle: 'Manujothi Quarterly',
    metaSubtitle: 'Issue 14 · Reflections & Essays',
    searchKeywords: 'manujothi quarterly english issue 14 journal essays stillness',
    author: 'Ashram Archive Press',
    description:
      'Issue 14 brings together seasonal reflections, translated essays, and archival letters exploring daily stillness, compassionate service, and contemplative multilingual study.',
    totalPages: 68,
    defaultChapterIdx: 0,
    defaultProgress: 0,
    coverTone: 'parchment',
    coverMotif: 'lantern',
    isCoreCatalog: true,
    chapters: [
      {
        id: 'mq-ch1',
        tocLabel: 'Editorial · Practice of Stillness',
        headerSubtitle: 'Issue 14 · Editorial Note',
        heading: 'On the Quiet Practice of Stillness',
        page: 4,
        progress: 6,
        paragraphs: [
          {
            id: 'mq-1-p1',
            text: 'Before the morning gathers its appointments, a brief pause over a calm page anchors our attention. Stillness is not retreat from life; it is the clarity with which we meet every responsibility.',
          },
          {
            id: 'mq-1-p2',
            text: 'Across the essays in this fourteenth issue, readers share how reading slowly—one paragraph at a time—restores patience and tenderness within busy households.',
          },
        ],
      },
      {
        id: 'mq-ch2',
        tocLabel: 'Essays · Reading Across Scripts',
        headerSubtitle: 'Issue 14 · Translations',
        heading: 'Listening Across Mother Tongues',
        page: 28,
        progress: 41,
        paragraphs: [
          {
            id: 'mq-2-p1',
            text: 'When a contemplative passage is faithfully typeset in a reader’s native script, distance softens into recognition. Shared wisdom welcomes every language without losing its quiet cadence.',
          },
        ],
      },
    ],
  },
  {
    id: 'upanishads',
    languageId: 'te',
    languageLabel: 'Telugu',
    languageDisplay: 'తెలుగు',
    title: 'Principal Upanishads',
    shortTitle: 'ఉపనిషత్తులు',
    displayTitle: 'ఉపనిషత్తులు (Upanishads)',
    metaSubtitle: 'Telugu Edition · Selected Texts',
    searchKeywords: 'upanishads principal telugu ఉపనిషత్తులు vedanta peace isha',
    author: 'మనుజ్యోతి సంపాదక మండలి',
    description:
      'Selected dialogues from the Principal Upanishads rendered in crisp, comfortable Telugu prose with contemplative notes designed for peaceful morning and evening reading.',
    totalPages: 120,
    defaultChapterIdx: 0,
    defaultProgress: 0,
    coverTone: 'sage',
    coverMotif: 'mandala',
    isRegional: true,
    isCoreCatalog: true,
    chapters: [
      {
        id: 'up-ch1',
        tocLabel: 'ఈశావాస్యోపనిషత్తు · శాంతి పాఠం',
        headerSubtitle: 'Isha Upanishad · Opening Invocation',
        heading: 'ఈశావాస్యోపనిషత్తు: శాంతి పాఠం',
        page: 1,
        progress: 8,
        paragraphs: [
          {
            id: 'up-1-p1',
            text: 'పూర్ణమదః పూర్ణమిదం పూర్ణాత్ పూర్ణముదచ్యతే. నిశ్శబ్దమైన హృదయంతో చదివినప్పుడు ఈ విశ్వమంతా ఒకే ప్రశాంత చైతన్యంతో నిండి ఉందని అవగతమవుతుంది.',
          },
          {
            id: 'up-1-p2',
            text: 'ప్రతి ఉదయం కొద్ది నిమిషాల ఆత్మపరిశీలన మనసుకు స్థిరత్వాన్ని, ఆలోచనలకు స్పష్టతను ప్రసాదిస్తుంది.',
          },
        ],
      },
    ],
  },
  {
    id: 'valmiki-ramayana',
    languageId: 'en',
    languageLabel: 'English',
    languageDisplay: 'English',
    title: 'Valmiki Ramayana',
    shortTitle: 'Valmiki Ramayana',
    displayTitle: 'Valmiki Ramayana',
    metaSubtitle: 'Selected Cantos · English Edition',
    searchKeywords: 'valmiki ramayana english epic dharma ayodhya cantos',
    author: 'Sage Valmiki · Abridged Prose',
    description:
      'An accessible, serene prose edition of selected cantos from the Valmiki Ramayana highlighting devotion, integrity, restraint, and steadfast friendship.',
    totalPages: 240,
    defaultChapterIdx: 0,
    defaultProgress: 0,
    coverTone: 'burgundy',
    coverMotif: 'bow',
    isCoreCatalog: true,
    chapters: [
      {
        id: 'vr-ch1',
        tocLabel: 'Bala Kanda · The Sage’s Inquiry',
        headerSubtitle: 'Bala Kanda · Canto 1',
        heading: 'The Question of Noble Character',
        page: 1,
        progress: 4,
        paragraphs: [
          {
            id: 'vr-1-p1',
            text: 'In the quiet grove of his hermitage, Valmiki asked Narada who in the world walked with steady virtue, gratitude, truth in speech, and compassion for all living creatures.',
          },
          {
            id: 'vr-1-p2',
            text: 'Listening closely, the sage received the luminous narrative of calm courage and unwavering promise that has guided families across centuries.',
          },
        ],
      },
    ],
  },
  {
    id: 'dhammapada',
    languageId: 'ta',
    languageLabel: 'Tamil',
    languageDisplay: 'தமிழ்',
    title: 'Dhammapada',
    shortTitle: 'தம்மபதம்',
    displayTitle: 'Dhammapada',
    metaSubtitle: 'Tamil Edition · 26 Verses',
    searchKeywords: 'dhammapada tamil தம்மபதம் mindfulness peace verses',
    author: 'மனுஜோதி மொழிபெயர்ப்பு',
    description:
      'Lucid Tamil translation of the Dhammapada’s verses on mindfulness, gentle restraint, and inner serenity, crafted for slow reflective reading across all ages.',
    totalPages: 96,
    defaultChapterIdx: 0,
    defaultProgress: 0,
    coverTone: 'indigo',
    coverMotif: 'wheel',
    isRegional: true,
    isCoreCatalog: true,
    chapters: [
      {
        id: 'dp-ch1',
        tocLabel: 'யமகவக்கம் · Twin Verses',
        headerSubtitle: 'Chapter 1 · Mind & Peace',
        heading: 'அதிகாரம் 1: மனத்தின் இயல்பு',
        page: 1,
        progress: 5,
        paragraphs: [
          {
            id: 'dp-1-p1',
            text: 'எல்லாச் செயல்களுக்கும் மனமே முன்னோடி. தூய எண்ணத்தோடு பேசுபவரையும் செயல்படுபவரையும், நிழலைப் போல அமைதியும் மகிழ்ச்சியும் பின்தொடர்கின்றன.',
          },
          {
            id: 'dp-1-p2',
            text: 'பகைமை எப்போதும் பகைமையால் அடங்குவதில்லை; அன்பினாலும் பொறுமையினாலுமே அது அமைதி அடைகிறது.',
          },
        ],
      },
    ],
  },
  /* Additional regional-language editions (surfaced when selected in preferences or searched) */
  {
    id: 'antar-jyoti-hi',
    languageId: 'hi',
    languageLabel: 'Hindi',
    languageDisplay: 'हिन्दी',
    title: 'Antar Jyoti',
    shortTitle: 'अंतर्ज्योति',
    displayTitle: 'अंतर्ज्योति (Antar Jyoti)',
    metaSubtitle: 'Hindi · Evening Contemplations',
    searchKeywords: 'antar jyoti hindi अंतर्ज्योति reflections stillness',
    author: 'मनुज्योति प्रकाशन',
    description: 'शांत मन और दैनिक स्वाध्याय के लिए संकलित हिंदी चिंतन और संक्षिप्त लेख।',
    totalPages: 84,
    defaultChapterIdx: 0,
    defaultProgress: 0,
    coverTone: 'forest',
    coverMotif: 'lantern',
    isRegional: true,
    isCoreCatalog: false,
    chapters: [
      {
        id: 'hi-ch1',
        tocLabel: 'अध्याय 1 · मौन का संदेश',
        headerSubtitle: 'अध्याय 1 · मौन का संदेश',
        heading: 'अध्याय 1: मौन का संदेश',
        page: 1,
        progress: 10,
        paragraphs: [
          {
            id: 'hi-1-p1',
            text: 'शांत मन से किया गया स्वाध्याय जीवन को सरल और स्पष्ट बनाता है। प्रतिदिन कुछ पंक्तियों का मनन हमें धैर्य, करुणा और संतुलन की ओर ले जाता है।',
          },
        ],
      },
    ],
  },
];

export const INITIAL_BOOKMARKS: SavedBookmark[] = [
  {
    id: 'bm-bg-84',
    bookId: 'bhagavad-gita',
    chapterIdx: 2,
    bookTitle: 'Bhagavad Gita',
    location: 'Chapter 6 · Verse 19',
    meta: 'Page 64 · 42%',
  },
  {
    id: 'bm-tk-26',
    bookId: 'thirukkural',
    chapterIdx: 0,
    bookTitle: 'திருக்குறள் (Thirukkural)',
    bookLang: 'ta',
    location: 'Couplet 391 · Learning',
    meta: 'Page 26 · 18%',
  },
];

export const INITIAL_HIGHLIGHTS: SavedHighlight[] = [
  {
    id: 'hl-bg-6',
    bookId: 'bhagavad-gita',
    chapterIdx: 2,
    source: 'Bhagavad Gita · Ch. 6',
    date: '12 Dec',
    quote:
      'As a lamp in a windless place does not flicker, so the disciplined mind remains steady in meditation.',
  },
];

export const INITIAL_NOTES: SavedNote[] = [
  {
    id: 'note-mq-14',
    bookId: 'manujothi-quarterly',
    chapterIdx: 0,
    source: 'Manujothi Quarterly · Issue 14',
    body: 'Reflect on daily stillness practice before morning reading.',
    updatedAt: 'Updated 10 Dec 2026',
  },
  {
    id: 'note-bg-6-inline',
    bookId: 'bhagavad-gita',
    chapterIdx: 2,
    source: 'Bhagavad Gita · Ch. 6',
    body: 'Revisit this verse during morning reflection.',
    updatedAt: 'Updated 12 Dec 2026',
    isInline: true,
  },
];

export const FEATURED_HOME_BOOK_IDS = ['bhagavad-gita', 'thirukkural', 'manujothi-quarterly'] as const;

export interface DirectoryGroup {
  heading: string;
  items: { id: ScreenId; code: string; label: string }[];
}

export const SCREEN_DIRECTORY: DirectoryGroup[] = [
  {
    heading: 'Onboarding',
    items: [
      { id: 'splash', code: '1.1', label: 'Splash Launch' },
      { id: 'welcome', code: '1.2', label: 'Welcome' },
      { id: 'about-app', code: '1.3', label: 'About App' },
      { id: 'about-registration', code: '1.4', label: 'About Registration' },
      { id: 'languages', code: '1.5', label: 'Language Selection' },
      { id: 'membership', code: '1.6', label: 'Free vs Premium' },
    ],
  },
  {
    heading: 'Sign In & Recovery',
    items: [
      { id: 'sign-in', code: '07', label: 'Sign In' },
      { id: 'forgot-password', code: '27', label: 'Forgot & Reset Password' },
    ],
  },
  {
    heading: 'Free Registration',
    items: [
      { id: 'free-registration', code: '2.1', label: 'Basic Registration' },
      { id: 'otp', code: '2.2', label: 'OTP Verification' },
      { id: 'otp-recovery', code: '2.2b', label: 'OTP Recovery' },
      { id: 'registration-success', code: '2.3', label: 'Registration Success' },
    ],
  },
  {
    heading: 'Premium & KYC',
    items: [
      { id: 'premium-plan', code: '3.1', label: 'Monthly / Annual Plan' },
      { id: 'id-upload', code: '3.2', label: 'ID Upload & OCR' },
      { id: 'ocr-failure', code: '37', label: 'OCR Failure & Retry' },
      { id: 'review-details', code: '3.3', label: 'Review Extracted Details' },
      { id: 'surepass', code: '3.4', label: 'Surepass Verification' },
      { id: 'kyc-failed', code: '38', label: 'KYC Verification Failed' },
      { id: 'payment', code: '3.5', label: 'Payment Checkout' },
      { id: 'payment-failed', code: '40', label: 'Payment Failed & Pending' },
      { id: 'payment-success', code: '3.6', label: 'Payment Success' },
    ],
  },
  {
    heading: 'Reading & Library',
    items: [
      { id: 'home-dashboard', code: '14', label: 'Home Dashboard' },
      { id: 'home', code: '41', label: 'Free Member Home' },
      { id: 'library', code: '15', label: 'Book Library' },
      { id: 'search', code: '45', label: 'Book Search & Results' },
      { id: 'book-details', code: '16', label: 'Book Details' },
      { id: 'saved', code: '30', label: 'Saved Collections' },
      { id: 'reader', code: '17', label: 'Book Reader' },
    ],
  },
  {
    heading: 'Profile & Subscription',
    items: [
      { id: 'profile', code: '18', label: 'My Profile' },
      { id: 'free-profile', code: '42', label: 'Free Member Profile' },
      { id: 'edit-profile', code: '31', label: 'Edit Profile' },
      { id: 'reading-preferences', code: '32', label: 'Reading Preferences' },
      { id: 'help-privacy', code: '33', label: 'Help & Privacy' },
      { id: 'manage-subscription', code: '19', label: 'Manage Subscription' },
      { id: 'upgrade-premium', code: '20', label: 'Upgrade to Premium' },
      { id: 'cancel-subscription', code: '44', label: 'Cancellation Confirmed' },
      { id: 'subscription-expired', code: '34', label: 'Subscription Expired' },
    ],
  },
  {
    heading: 'Devices & System',
    items: [
      { id: 'linked-devices', code: '21', label: 'Linked Devices' },
      { id: 'generate-qr', code: '22', label: 'Generate QR Code' },
      { id: 'scan-qr', code: '23', label: 'Scan QR Code' },
      { id: 'qr-failed', code: '43', label: 'QR Linking Failed' },
      { id: 'device-replacement', code: '24', label: 'Device Replacement' },
      { id: 'device-details', code: '35', label: 'Device Details & Actions' },
      { id: 'device-activity', code: '25', label: 'Device Activity History' },
      { id: 'system-states', code: '36', label: 'System & Network States' },
    ],
  },
];
