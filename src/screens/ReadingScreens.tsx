import React, { useEffect, useMemo, useState } from 'react';
import {
  BottomNav,
  EditorialBookCover,
  MemberAvatar,
  progressWidthClass,
} from '../components/BookArtwork';
import { BackButton, BrandBookSvg, Icon, StatusBar } from '../components/Chrome';
import { useApp } from '../context/AppContext';
import {
  BOOKS,
  FEATURED_HOME_BOOK_IDS,
  HOME_LANGUAGE_COLLECTIONS,
  LANGUAGES,
} from '../data/catalog';
import type { LibraryViewState } from '../types';

/* 14 · Home Dashboard */
export function HomeDashboardScreen() {
  const { state, goTo } = useApp();
  const firstName = state.profile.fullName.trim().split(/\s+/)[0] || 'Reader';

  const continueBook = BOOKS.find((b) => b.id === 'bhagavad-gita') ?? BOOKS[0];
  const continueChapterIdx =
    state.chapterByBook[continueBook.id] ?? continueBook.defaultChapterIdx;
  const continueChapter =
    continueBook.chapters[continueChapterIdx] ?? continueBook.chapters[0];
  const continuePct =
    state.readingProgress[continueBook.id] ?? continueBook.defaultProgress;

  const featuredBooks = useMemo(
    () =>
      FEATURED_HOME_BOOK_IDS.map((id) => BOOKS.find((b) => b.id === id)).filter(
        (b): b is NonNullable<typeof b> => Boolean(b)
      ),
    []
  );

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Header */}
        <header className="px-page pt-sm pb-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center shrink-0">
              <BrandBookSvg size={18} strokeWidth={2} />
            </div>
            <span className="font-headline text-title-md text-primary tracking-tight whitespace-nowrap">
              Manujothi
            </span>
          </div>
          <button
            type="button"
            onClick={() => goTo('profile')}
            aria-label="My Profile"
            className="w-9 h-9 rounded-full overflow-hidden border border-outline shrink-0 hover:border-primary transition-colors duration-state-change"
          >
            <MemberAvatar name={state.profile.fullName} />
          </button>
        </header>

        <main className="flex-1 px-page pb-xl flex flex-col gap-xl">
          {/* Greeting & Search */}
          <section className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-md text-on-background">
                Good morning, {firstName}
              </h1>
              <p className="text-body-sm text-on-surface-variant">Continue your reading journey</p>
            </div>

            <button
              type="button"
              onClick={() => goTo('search', { searchQuery: 'Gita' })}
              className="relative flex items-center w-full min-h-[52px] pl-[48px] pr-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface-variant hover:border-primary transition-colors duration-state-change text-left"
            >
              <Icon
                name="search"
                className="absolute left-lg text-on-surface-variant text-[20px]"
              />
              <span className="text-body-lg truncate">Search books or languages</span>
            </button>
          </section>

          {/* Continue Reading */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h2 className="text-title-lg text-on-background">Continue Reading</h2>
              <button
                type="button"
                onClick={() => goTo('reader', { bookId: continueBook.id })}
                className="text-label-lg text-primary hover:underline underline-offset-4 whitespace-nowrap"
              >
                Resume
              </button>
            </div>

            <button
              type="button"
              onClick={() => goTo('book-details', { bookId: continueBook.id })}
              className="bg-surface border border-outline rounded-lg p-md flex items-center gap-lg hover:border-primary transition-colors duration-state-change text-left w-full"
            >
              <div className="w-20 h-[120px] rounded-sm overflow-hidden border border-outline shrink-0 bg-surface-container-low">
                <EditorialBookCover book={continueBook} variant="sm" />
              </div>
              <div className="flex-1 min-w-0 flex flex-col gap-sm">
                <div className="flex flex-col gap-xs">
                  <span className="text-label-sm text-primary">{continueBook.languageLabel}</span>
                  <h3 className="text-title-md text-on-surface truncate">{continueBook.title}</h3>
                  <p className="text-body-sm text-on-surface-variant truncate">
                    {continueChapter.headerSubtitle}
                  </p>
                </div>
                <div className="flex flex-col gap-xs">
                  <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className={`h-full bg-primary rounded-full transition-all duration-state-change ${progressWidthClass(continuePct)}`}
                    />
                  </div>
                  <span className="text-label-sm text-on-surface-variant tabular-nums">
                    {continuePct}% completed
                  </span>
                </div>
              </div>
            </button>
          </section>

          {/* Featured Books */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h2 className="text-title-lg text-on-background">Featured Editions</h2>
              <button
                type="button"
                onClick={() => goTo('library')}
                className="text-label-lg text-primary hover:underline underline-offset-4 whitespace-nowrap"
              >
                Explore Library
              </button>
            </div>

            <div className="grid grid-cols-3 gap-md">
              {featuredBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => goTo('book-details', { bookId: book.id })}
                  className="flex flex-col gap-sm text-left group min-w-0"
                >
                  <div className="w-full aspect-[2/3] rounded-md overflow-hidden border border-outline bg-surface group-hover:border-primary transition-colors duration-state-change">
                    <EditorialBookCover book={book} variant="sm" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-label-lg text-on-surface group-hover:text-primary leading-tight line-clamp-2 transition-colors duration-state-change">
                      {book.title}
                    </span>
                    <span
                      className={`text-label-sm text-on-surface-variant ${
                        book.isRegional ? 'font-regional' : ''
                      }`}
                      lang={book.isRegional ? book.languageId : undefined}
                    >
                      {book.languageDisplay}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Language-Based Collections */}
          <section className="flex flex-col gap-md">
            <h2 className="text-title-lg text-on-background">Browse by Language</h2>
            <div className="grid grid-cols-3 gap-sm">
              {HOME_LANGUAGE_COLLECTIONS.map((col) => (
                <button
                  key={col.filterValue}
                  type="button"
                  onClick={() => goTo('library', { libraryLanguage: col.filterValue })}
                  className="bg-surface border border-outline rounded-lg p-md flex flex-col gap-xs hover:border-primary transition-colors duration-state-change text-left min-w-0"
                >
                  <span
                    className={`text-body-md text-on-surface truncate ${
                      col.regional ? 'font-regional' : ''
                    }`}
                    lang={'lang' in col ? col.lang : undefined}
                  >
                    {col.label}
                  </span>
                  <span className="text-label-sm text-on-surface-variant tabular-nums">
                    {col.countLabel}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>

      <BottomNav active="home" homeScreen="home-dashboard" profileScreen="profile" />
    </div>
  );
}

/* 41 · Free Member Home */
export function FreeMemberHomeScreen() {
  const { state, goTo } = useApp();
  const firstName = state.profile.fullName.trim().split(/\s+/)[0] || 'Reader';

  const continueBook = BOOKS.find((b) => b.id === 'bhagavad-gita') ?? BOOKS[0];
  const continueChapterIdx =
    state.chapterByBook[continueBook.id] ?? continueBook.defaultChapterIdx;
  const continueChapter =
    continueBook.chapters[continueChapterIdx] ?? continueBook.chapters[0];
  const continuePct =
    state.readingProgress[continueBook.id] ?? continueBook.defaultProgress;

  const featuredBooks = useMemo(
    () =>
      FEATURED_HOME_BOOK_IDS.map((id) => BOOKS.find((b) => b.id === id)).filter(
        (b): b is NonNullable<typeof b> => Boolean(b)
      ),
    []
  );

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Header */}
        <header className="px-page pt-sm pb-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center shrink-0">
              <BrandBookSvg size={18} strokeWidth={2} />
            </div>
            <span className="font-headline text-title-md text-primary whitespace-nowrap">
              Manujothi
            </span>
            <span className="px-sm py-xs rounded-full bg-surface-container text-on-surface text-label-sm whitespace-nowrap">
              Free
            </span>
          </div>
          <button
            type="button"
            onClick={() => goTo('free-profile')}
            aria-label="Free Member Profile"
            className="w-9 h-9 rounded-full overflow-hidden border border-outline shrink-0 hover:border-primary transition-colors duration-state-change"
          >
            <MemberAvatar name={state.profile.fullName} />
          </button>
        </header>

        <main className="flex-1 px-page pb-xl flex flex-col gap-lg">
          {/* Greeting & Search */}
          <section className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-md text-on-background">
                Good morning, {firstName}
              </h1>
              <p className="text-body-sm text-on-surface-variant">
                Free Membership · Unlimited authenticated devices
              </p>
            </div>

            <button
              type="button"
              onClick={() => goTo('search', { searchQuery: 'Gita' })}
              className="relative flex items-center w-full min-h-[52px] pl-[48px] pr-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface-variant hover:border-primary transition-colors duration-state-change text-left"
            >
              <Icon
                name="search"
                className="absolute left-lg text-on-surface-variant text-[20px]"
              />
              <span className="text-body-lg truncate">Search books or languages</span>
            </button>
          </section>

          {/* Continue Reading */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h2 className="text-title-lg text-on-background">Continue Reading</h2>
              <button
                type="button"
                onClick={() => goTo('reader', { bookId: continueBook.id })}
                className="text-label-lg text-primary hover:underline underline-offset-4 whitespace-nowrap"
              >
                Resume
              </button>
            </div>
            <button
              type="button"
              onClick={() => goTo('book-details', { bookId: continueBook.id })}
              className="bg-surface border border-outline rounded-lg p-md flex items-center gap-lg hover:border-primary transition-colors duration-state-change text-left w-full"
            >
              <div className="w-20 h-[120px] rounded-sm overflow-hidden border border-outline shrink-0 bg-surface-container-low">
                <EditorialBookCover book={continueBook} variant="sm" />
              </div>
              <div className="flex-1 min-w-0 flex flex-col gap-sm">
                <div className="flex flex-col gap-xs">
                  <span className="text-label-sm text-primary">{continueBook.languageLabel}</span>
                  <h3 className="text-title-md text-on-surface truncate">{continueBook.title}</h3>
                  <p className="text-body-sm text-on-surface-variant truncate">
                    {continueChapter.headerSubtitle}
                  </p>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className={`h-full bg-primary rounded-full transition-all duration-state-change ${progressWidthClass(continuePct)}`}
                  />
                </div>
              </div>
            </button>
          </section>

          {/* Featured Free Books */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h2 className="text-title-lg text-on-background">Free Editions</h2>
              <button
                type="button"
                onClick={() => goTo('library')}
                className="text-label-lg text-primary hover:underline underline-offset-4 whitespace-nowrap"
              >
                Explore Library
              </button>
            </div>
            <div className="grid grid-cols-3 gap-md">
              {featuredBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => goTo('book-details', { bookId: book.id })}
                  className="flex flex-col gap-sm text-left group min-w-0"
                >
                  <div className="w-full aspect-[2/3] rounded-md overflow-hidden border border-outline bg-surface group-hover:border-primary transition-colors duration-state-change">
                    <EditorialBookCover book={book} variant="sm" />
                  </div>
                  <span className="text-label-lg text-on-surface leading-tight line-clamp-2">
                    {book.title}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>

      <BottomNav active="home" homeScreen="home" profileScreen="free-profile" />
    </div>
  );
}

/* 15 · Book Library */
export function BookLibraryScreen() {
  const { state, libraryLanguage, setLibraryLanguage, goTo } = useApp();
  const [libState, setLibState] = useState<LibraryViewState>('grid');
  const [langFilter, setLangFilter] = useState<string>(libraryLanguage);
  const [inlineQuery, setInlineQuery] = useState<string>('');

  useEffect(() => {
    setLangFilter(libraryLanguage);
  }, [libraryLanguage]);

  const langPills = useMemo(() => {
    const base: { value: string; label: string; lang?: string; regional?: boolean }[] = [
      { value: 'all', label: 'All' },
      { value: 'English', label: 'English' },
      { value: 'Tamil', label: 'தமிழ்', lang: 'ta', regional: true },
      { value: 'Telugu', label: 'తెలుగు', lang: 'te', regional: true },
    ];
    const covered = new Set(['en', 'ta', 'te']);
    for (const id of state.selectedLanguages) {
      if (covered.has(id)) continue;
      const meta = LANGUAGES.find((l) => l.id === id);
      if (meta) {
        base.push({
          value: meta.label,
          label: meta.native,
          lang: meta.lang,
          regional: meta.fontClass === 'font-regional',
        });
      }
    }
    return base;
  }, [state.selectedLanguages]);

  const visibleBooks = useMemo(() => {
    const term = inlineQuery.trim().toLowerCase();
    return BOOKS.filter((book) => {
      if (langFilter === 'all' && !term) {
        return Boolean(book.isCoreCatalog) || state.selectedLanguages.includes(book.languageId);
      }
      const matchesLang = langFilter === 'all' || book.languageLabel === langFilter;
      if (!matchesLang) return false;
      if (!term) return true;
      return (
        book.searchKeywords.toLowerCase().includes(term) ||
        book.displayTitle.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term)
      );
    });
  }, [langFilter, inlineQuery, state.selectedLanguages]);

  const showEmpty = libState === 'empty' || (libState === 'grid' && visibleBooks.length === 0);

  const resetFilters = () => {
    setLibState('grid');
    setLangFilter('all');
    setLibraryLanguage('all');
    setInlineQuery('');
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Header */}
        <header className="px-page pt-sm pb-md flex items-center justify-between gap-sm">
          <h1 className="font-headline text-headline-md text-on-background">Library</h1>
          <div
            className="flex items-center gap-xs bg-surface-container-low p-xs rounded-md border border-outline shrink-0"
            role="tablist"
            aria-label="Library view state"
          >
            {(
              [
                { value: 'grid', label: 'Books' },
                { value: 'loading', label: 'Loading' },
                { value: 'empty', label: 'Empty' },
              ] as const
            ).map((opt) => {
              const active = libState === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLibState(opt.value)}
                  className={
                    active
                      ? 'py-xs px-sm rounded-sm bg-surface text-on-surface text-label-sm font-medium border border-outline whitespace-nowrap'
                      : 'py-xs px-sm rounded-sm text-on-surface-variant hover:text-on-surface text-label-sm font-medium border border-transparent whitespace-nowrap'
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </header>

        <main className="flex-1 px-page pb-xl flex flex-col gap-lg">
          {/* Search */}
          <label className="relative flex items-center">
            <span className="sr-only">Search library</span>
            <Icon
              name="search"
              className="absolute left-lg text-on-surface-variant text-[20px]"
            />
            <input
              type="search"
              value={inlineQuery}
              onChange={(e) => {
                setInlineQuery(e.target.value);
                if (libState !== 'grid') setLibState('grid');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  goTo('search', { searchQuery: inlineQuery.trim() || 'Gita' });
                }
              }}
              placeholder="Search titles, authors, or topics"
              className="w-full min-h-[52px] pl-[48px] pr-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>

          {/* Language Filters */}
          <div
            className="flex items-center gap-sm overflow-x-auto pb-xs"
            role="tablist"
            aria-label="Filter by language"
          >
            {langPills.map((pill) => {
              const active = langFilter === pill.value;
              return (
                <button
                  key={pill.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  lang={pill.lang}
                  onClick={() => {
                    setLangFilter(pill.value);
                    setLibraryLanguage(pill.value);
                    setLibState('grid');
                  }}
                  className={
                    active
                      ? `px-lg py-sm rounded-full bg-primary text-on-primary text-label-lg shrink-0 whitespace-nowrap transition-colors duration-state-change ${
                          pill.regional ? 'font-regional' : ''
                        }`
                      : `px-lg py-sm rounded-full bg-surface border border-outline text-on-surface hover:border-primary/50 text-label-lg shrink-0 whitespace-nowrap transition-colors duration-state-change ${
                          pill.regional ? 'font-regional' : ''
                        }`
                  }
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Book Grid */}
          {libState === 'grid' && !showEmpty && (
            <div className="grid grid-cols-2 gap-lg">
              {visibleBooks.map((book) => {
                const pct = state.readingProgress[book.id] ?? book.defaultProgress;
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => goTo('book-details', { bookId: book.id })}
                    className="flex flex-col gap-sm text-left group min-w-0"
                  >
                    <div className="w-full aspect-[2/3] rounded-md overflow-hidden border border-outline bg-surface group-hover:border-primary transition-colors duration-state-change">
                      <EditorialBookCover book={book} variant="md" />
                    </div>
                    <div className="flex flex-col gap-xs w-full">
                      <span
                        className={`text-body-md text-on-surface leading-snug ${
                          book.isRegional ? 'font-regional' : ''
                        }`}
                        lang={book.isRegional ? book.languageId : undefined}
                      >
                        {book.displayTitle}
                      </span>
                      <span
                        className={`text-label-sm text-on-surface-variant tabular-nums ${
                          book.isRegional ? 'font-regional' : ''
                        }`}
                        lang={book.isRegional ? book.languageId : undefined}
                      >
                        {pct > 0 ? `${book.languageDisplay} · ${pct}%` : book.languageDisplay}
                      </span>
                      {pct > 0 && (
                        <div className="w-full h-1 rounded-full bg-surface-container overflow-hidden">
                          <div className={`h-full bg-primary ${progressWidthClass(pct)}`} />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Loading Skeleton State */}
          {libState === 'loading' && (
            <div className="grid grid-cols-2 gap-lg" aria-label="Loading library">
              {[0, 1].map((idx) => (
                <div key={idx} className="flex flex-col gap-sm">
                  <div className="w-full aspect-[2/3] rounded-md bg-surface-container animate-pulse" />
                  <div className="h-4 w-3/4 rounded bg-surface-container animate-pulse" />
                  <div className="h-3 w-1/2 rounded bg-surface-container animate-pulse" />
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {showEmpty && (
            <div className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md my-lg">
              <Icon name="menu_book" className="text-on-surface-variant text-[36px]" />
              <div className="flex flex-col gap-xs">
                <span className="text-title-md text-on-surface">No Books Match Your Filter</span>
                <span className="text-body-sm text-on-surface-variant">
                  Try clearing your search or selecting another language collection.
                </span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] px-lg rounded-md border border-outline text-primary text-label-lg hover:bg-surface-container-low transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </main>
      </div>

      <BottomNav active="library" />
    </div>
  );
}

/* 45 · Book Search & Results */
export function BookSearchScreen() {
  const { state, searchQuery, setSearchQuery, goTo, goBack } = useApp();

  const matches = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    if (!term) {
      return BOOKS.filter(
        (b) => b.isCoreCatalog || state.selectedLanguages.includes(b.languageId)
      );
    }
    return BOOKS.filter(
      (b) =>
        b.searchKeywords.toLowerCase().includes(term) ||
        b.displayTitle.toLowerCase().includes(term) ||
        b.title.toLowerCase().includes(term) ||
        b.languageLabel.toLowerCase().includes(term)
    );
  }, [searchQuery, state.selectedLanguages]);

  const quickPills = [
    { label: 'Results', query: 'Gita' },
    { label: 'No Results', query: 'Zzz' },
    { label: 'All Preferred', query: '' },
  ];

  const getRowMeta = (bookId: string, fallback: string) => {
    if (bookId === 'bhagavad-gita') return 'English · 18 Chapters';
    if (bookId === 'thirukkural') return 'Tamil · Classical Ethics';
    if (bookId === 'manujothi-quarterly') return 'English · Issue 14';
    return fallback;
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Top Bar with Search Input */}
        <header className="px-page py-sm flex items-center gap-sm">
          <h1 className="sr-only">Search Books</h1>
          <BackButton onClick={() => goBack('library')} label="Back to Library" />
          <label className="relative flex-1 flex items-center">
            <span className="sr-only">Search books</span>
            <Icon
              name="search"
              className="absolute left-md text-on-surface-variant text-[20px]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search titles, topics, or languages"
              className="w-full min-h-[48px] pl-10 pr-md rounded-md bg-surface border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>
        </header>

        <main className="flex-1 px-page py-sm flex flex-col gap-md pb-xl">
          {/* Quick Query Pills */}
          <div className="flex items-center gap-sm overflow-x-auto pb-xs">
            {quickPills.map((pill) => {
              const active = searchQuery === pill.query;
              return (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => setSearchQuery(pill.query)}
                  className={
                    active
                      ? 'px-md py-xs rounded-full bg-primary text-on-primary text-label-sm shrink-0 whitespace-nowrap transition-colors'
                      : 'px-md py-xs rounded-full bg-surface border border-outline text-on-surface hover:border-primary/50 text-label-sm shrink-0 whitespace-nowrap transition-colors'
                  }
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Results List */}
          {matches.length > 0 ? (
            <section className="flex flex-col gap-md" aria-label="Search results">
              {matches.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => goTo('book-details', { bookId: book.id })}
                  className="bg-surface border border-outline rounded-lg p-md flex items-center gap-md hover:border-primary transition-colors text-left w-full"
                >
                  <div className="w-14 h-20 rounded-sm overflow-hidden border border-outline shrink-0">
                    <EditorialBookCover book={book} variant="xs" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col gap-xs">
                    <span
                      className={`text-title-md text-on-surface truncate ${
                        book.isRegional ? 'font-regional' : ''
                      }`}
                      lang={book.isRegional ? book.languageId : undefined}
                    >
                      {book.displayTitle}
                    </span>
                    <span className="text-body-sm text-on-surface-variant truncate">
                      {getRowMeta(
                        book.id,
                        book.metaSubtitle.toLowerCase().startsWith(book.languageLabel.toLowerCase())
                          ? book.metaSubtitle
                          : `${book.languageLabel} · ${book.metaSubtitle}`
                      )}
                    </span>
                  </div>
                  <Icon
                    name="chevron_right"
                    className="text-on-surface-variant text-[20px] shrink-0"
                  />
                </button>
              ))}
            </section>
          ) : (
            <section className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <Icon name="search_off" className="text-on-surface-variant text-[36px]" />
              <div className="flex flex-col gap-xs">
                <h2 className="text-title-md text-on-surface">No Books Found</h2>
                <p className="text-body-sm text-on-surface-variant">
                  No titles matched your query in your selected reading languages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="min-h-[44px] px-lg rounded-md border border-outline text-primary text-label-lg hover:bg-surface-container-low transition-colors"
              >
                Clear Search
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

/* 16 · Book Details */
export function BookDetailsScreen() {
  const { state, activeBookId, toggleBookmark, goTo, goBack, showToast } = useApp();
  const book = BOOKS.find((b) => b.id === activeBookId) ?? BOOKS[0];
  const isSaved = state.bookmarkedIds.includes(book.id);
  const progress = state.readingProgress[book.id] ?? book.defaultProgress;
  const chapterIdx = state.chapterByBook[book.id] ?? book.defaultChapterIdx;
  const chapter = book.chapters[chapterIdx] ?? book.chapters[0];

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Contextual Header */}
        <header className="px-page py-sm flex items-center justify-between">
          <BackButton onClick={() => goBack('library')} label="Back to Library" />
          <button
            type="button"
            onClick={() => {
              toggleBookmark(book.id);
              showToast(isSaved ? 'Removed from Saved Books' : 'Saved to your collection');
            }}
            aria-label={isSaved ? 'Remove book bookmark' : 'Bookmark book'}
            aria-pressed={isSaved}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-outline text-primary hover:bg-surface-container-low transition-colors"
          >
            <Icon name="bookmark" filled={isSaved} className="text-[20px]" />
          </button>
        </header>

        <main className="flex-1 px-page py-md flex flex-col gap-xl pb-xl">
          {/* Cover & Title */}
          <section className="flex flex-col items-center text-center gap-lg">
            <div className="w-44 aspect-[2/3] rounded-lg overflow-hidden border border-outline bg-surface">
              <EditorialBookCover book={book} variant="lg" />
            </div>
            <div className="flex flex-col gap-xs">
              <span className="px-md py-xs rounded-full bg-primary-container text-on-primary-container text-label-md mx-auto">
                {book.languageLabel}
              </span>
              <h1
                className={`text-headline-md text-on-background text-balance ${
                  book.isRegional ? 'font-regional' : 'font-headline'
                }`}
                lang={book.isRegional ? book.languageId : undefined}
              >
                {book.title}
              </h1>
              <p className="text-body-sm text-on-surface-variant">{book.metaSubtitle}</p>
            </div>
          </section>

          {/* Reading Progress */}
          <section className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm">
            <div className="flex items-center justify-between gap-sm">
              <span className="text-label-lg text-on-surface">Your Reading Progress</span>
              <span className="text-label-lg text-primary tabular-nums">{progress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
              <div
                className={`h-full bg-primary rounded-full transition-all duration-state-change ${progressWidthClass(progress)}`}
              />
            </div>
            <span
              className={`text-label-md text-on-surface-variant ${
                book.isRegional ? 'font-regional' : ''
              }`}
              lang={book.isRegional ? book.languageId : undefined}
            >
              {chapter.headerSubtitle} · Synced across devices
            </span>
          </section>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => goTo('reader', { bookId: book.id })}
            className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <Icon name="menu_book" className="text-[20px]" />
            <span className="text-label-lg">
              {progress > 0 ? 'Continue Reading' : 'Start Reading'}
            </span>
          </button>

          {/* Description */}
          <section className="flex flex-col gap-sm">
            <h2 className="text-title-md text-on-background">About This Edition</h2>
            <p
              className={`text-body-lg text-on-surface-variant text-pretty ${
                book.isRegional ? 'font-regional' : ''
              }`}
              lang={book.isRegional ? book.languageId : undefined}
            >
              {book.description}
            </p>
          </section>
        </main>
      </div>

      <BottomNav active="library" />
    </div>
  );
}
