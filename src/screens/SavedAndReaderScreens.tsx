import React, { useEffect, useState } from 'react';
import {
  BottomNav,
  EditorialBookCover,
  progressWidthClass,
} from '../components/BookArtwork';
import { Icon, StatusBar } from '../components/Chrome';
import { useApp } from '../context/AppContext';
import { BOOKS } from '../data/catalog';
import type { ReaderSize, ReaderTheme, SavedTab } from '../types';

/* 30 · Saved Collections */
export function SavedCollectionsScreen() {
  const { state, goTo, deleteNote, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<SavedTab>('bookmarks');

  const tabs: { id: SavedTab; label: string }[] = [
    { id: 'bookmarks', label: 'Bookmarks' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'notes', label: 'Notes' },
    { id: 'books', label: 'Books' },
  ];

  const savedBooks = state.bookmarkedIds
    .map((id) => BOOKS.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Header */}
        <header className="px-page pt-sm pb-md flex items-center justify-between">
          <h1 className="font-headline text-headline-md text-on-background">Saved</h1>
          <span className="px-sm py-xs rounded-full bg-primary-container text-primary text-label-sm">
            Synced
          </span>
        </header>

        <main className="flex-1 px-page pb-xl flex flex-col gap-lg">
          {/* 4-Tab Filter Switcher */}
          <div
            className="flex items-center gap-xs bg-surface-container-low p-xs rounded-md border border-outline"
            role="tablist"
            aria-label="Saved items"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={
                    active
                      ? 'flex-1 py-xs px-xs sm:px-sm rounded-sm bg-surface text-on-surface text-[11px] min-[390px]:text-label-sm font-medium border border-outline whitespace-nowrap truncate transition-colors'
                      : 'flex-1 py-xs px-xs sm:px-sm rounded-sm text-on-surface-variant hover:text-on-surface text-[11px] min-[390px]:text-label-sm font-medium border border-transparent whitespace-nowrap truncate transition-colors'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Bookmarks */}
          {activeTab === 'bookmarks' && (
            <section className="flex flex-col gap-md" aria-label="Saved bookmarks">
              {state.bookmarks.length === 0 ? (
                <EmptySavedCard
                  icon="bookmark_border"
                  title="No Bookmarks Yet"
                  desc="Tap the bookmark icon while reading any chapter to return right to that page."
                />
              ) : (
                state.bookmarks.map((bm) => (
                  <button
                    key={bm.id}
                    type="button"
                    onClick={() =>
                      goTo('reader', { bookId: bm.bookId, chapterIdx: bm.chapterIdx })
                    }
                    className="bg-surface border border-outline rounded-lg p-lg flex items-start justify-between gap-md hover:border-primary transition-colors text-left w-full"
                  >
                    <div className="flex flex-col gap-xs min-w-0">
                      <span
                        className={`text-title-md text-on-surface ${
                          bm.bookLang ? 'font-regional' : ''
                        }`}
                        lang={bm.bookLang}
                      >
                        {bm.bookTitle}
                      </span>
                      <span
                        className={`text-body-sm text-on-surface-variant ${
                          bm.bookLang ? 'font-regional' : ''
                        }`}
                        lang={bm.bookLang}
                      >
                        {bm.location}
                      </span>
                      <span className="text-label-sm text-primary tabular-nums">{bm.meta}</span>
                    </div>
                    <Icon
                      name="bookmark"
                      filled
                      className="text-primary text-[22px] shrink-0"
                    />
                  </button>
                ))
              )}
            </section>
          )}

          {/* Highlights */}
          {activeTab === 'highlights' && (
            <section className="flex flex-col gap-md" aria-label="Saved highlights">
              {state.highlights.length === 0 ? (
                <EmptySavedCard
                  icon="ink_highlighter"
                  title="No Highlights Yet"
                  desc="Use the Highlight control in the Book Reader to keep favorite passages here."
                />
              ) : (
                state.highlights.map((hl) => {
                  const refBook = BOOKS.find((b) => b.id === hl.bookId);
                  const regional = Boolean(refBook?.isRegional);
                  return (
                    <button
                      key={hl.id}
                      type="button"
                      onClick={() =>
                        goTo('reader', { bookId: hl.bookId, chapterIdx: hl.chapterIdx })
                      }
                      className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm hover:border-primary transition-colors text-left w-full"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span
                          className={`text-label-md text-primary min-w-0 truncate ${
                            regional ? 'font-regional' : ''
                          }`}
                          lang={regional ? refBook?.languageId : undefined}
                        >
                          {hl.source}
                        </span>
                        <span className="text-label-sm text-on-surface-variant shrink-0">
                          {hl.date}
                        </span>
                      </div>
                      <p
                        className={`text-body-sm text-on-surface bg-accent-container/60 p-sm rounded-sm text-pretty ${
                          regional ? 'font-regional' : ''
                        }`}
                        lang={regional ? refBook?.languageId : undefined}
                      >
                        &ldquo;{hl.quote}&rdquo;
                      </p>
                    </button>
                  );
                })
              )}
            </section>
          )}

          {/* Notes */}
          {activeTab === 'notes' && (
            <section className="flex flex-col gap-md" aria-label="Saved notes">
              {state.notes.length === 0 ? (
                <EmptySavedCard
                  icon="edit_note"
                  title="No Personal Notes Yet"
                  desc="Open any chapter in the Book Reader and tap Notes to record a reflection."
                />
              ) : (
                state.notes.map((note) => {
                  const refBook = BOOKS.find((b) => b.id === note.bookId);
                  const regional = Boolean(refBook?.isRegional);
                  return (
                    <article
                      key={note.id}
                      className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span
                          className={`text-label-md text-primary truncate ${
                            regional ? 'font-regional' : ''
                          }`}
                          lang={regional ? refBook?.languageId : undefined}
                        >
                          {note.source}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            goTo('reader', { bookId: note.bookId, chapterIdx: note.chapterIdx })
                          }
                          className="text-label-sm text-primary hover:underline underline-offset-4 shrink-0 whitespace-nowrap"
                        >
                          Open in Reader
                        </button>
                      </div>
                      <p
                        className={`text-body-sm text-on-surface text-pretty ${
                          regional ? 'font-regional' : ''
                        }`}
                        lang={regional ? refBook?.languageId : undefined}
                      >
                        {note.body}
                      </p>
                    <div className="flex items-center justify-between gap-sm">
                      <span className="text-label-sm text-on-surface-variant">
                        {note.updatedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          deleteNote(note.id);
                          showToast('Note deleted');
                        }}
                        className="text-label-sm text-on-surface-variant hover:text-error"
                      >
                        Delete
                      </button>
                    </div>
                    </article>
                  );
                })
              )}
            </section>
          )}

          {/* Saved Books */}
          {activeTab === 'books' && (
            <section aria-label="Saved books">
              {savedBooks.length === 0 ? (
                <EmptySavedCard
                  icon="auto_stories"
                  title="No Saved Books"
                  desc="Bookmark books from their Details screen to collect them here."
                />
              ) : (
                <div className="grid grid-cols-2 gap-md">
                  {savedBooks.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => goTo('book-details', { bookId: book.id })}
                      className="flex flex-col gap-sm text-left group min-w-0"
                    >
                      <div className="w-full aspect-[2/3] rounded-md overflow-hidden border border-outline bg-surface group-hover:border-primary transition-colors">
                        <EditorialBookCover book={book} variant="md" />
                      </div>
                      <span
                        className={`text-body-sm text-on-surface font-medium truncate ${
                          book.isRegional ? 'font-regional' : ''
                        }`}
                        lang={book.isRegional ? book.languageId : undefined}
                      >
                        {book.shortTitle}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}
        </main>
      </div>

      <BottomNav active="saved" />
    </div>
  );
}

function EmptySavedCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-sm">
      <Icon name={icon} className="text-[32px] text-on-surface-variant" />
      <span className="text-title-md text-on-surface">{title}</span>
      <p className="text-body-sm text-on-surface-variant max-w-[280px]">{desc}</p>
    </div>
  );
}

/* 17 · Book Reader */
type ActiveSheet = 'none' | 'toc' | 'notes' | 'prefs';

export function BookReaderScreen() {
  const {
    state,
    activeBookId,
    goBack,
    togglePageBookmark,
    toggleHighlight,
    saveNote,
    setBookChapter,
    setReaderTheme,
    setReaderSize,
    showToast,
    frameScrollRef,
  } = useApp();

  const book = BOOKS.find((b) => b.id === activeBookId) ?? BOOKS[0];
  const chapterIdx = Math.max(
    0,
    Math.min(state.chapterByBook[book.id] ?? book.defaultChapterIdx, book.chapters.length - 1)
  );
  const chapter = book.chapters[chapterIdx] ?? book.chapters[0];
  const progress = state.readingProgress[book.id] ?? chapter.progress;

  const [sheet, setSheet] = useState<ActiveSheet>('none');
  const [noteDraft, setNoteDraft] = useState('');

  const isPageBookmarked = state.bookmarks.some(
    (b) => b.bookId === book.id && b.chapterIdx === chapterIdx
  );
  const isChapterHighlighted = state.highlights.some(
    (h) => h.bookId === book.id && h.chapterIdx === chapterIdx
  );
  const chapterNote = state.notes.find(
    (n) => n.bookId === book.id && n.chapterIdx === chapterIdx
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheet('none');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const themeMap: Record<
    ReaderTheme,
    {
      shell: string;
      bar: string;
      border: string;
      status: 'dark' | 'light';
      mark: string;
      noteLabel: string;
      track: string;
      fill: string;
    }
  > = {
    light: {
      shell: 'bg-reader-light-bg text-reader-light-text',
      bar: 'bg-reader-light-bg',
      border: 'border-outline/60',
      status: 'dark',
      mark: 'bg-accent-container text-on-accent-container',
      noteLabel: 'text-primary',
      track: 'bg-outline/50',
      fill: 'bg-primary',
    },
    sepia: {
      shell: 'bg-reader-sepia-bg text-reader-sepia-text',
      bar: 'bg-reader-sepia-bg',
      border: 'border-[#DDD0B6]',
      status: 'dark',
      mark: 'bg-accent-container text-on-accent-container',
      noteLabel: 'text-primary',
      track: 'bg-[#D8CAAE]',
      fill: 'bg-primary',
    },
    dark: {
      shell: 'bg-reader-dark-bg text-reader-dark-text',
      bar: 'bg-reader-dark-bg',
      border: 'border-[#2E3531]',
      status: 'light',
      mark: 'bg-accent/25 text-reader-dark-text',
      noteLabel: 'text-accent',
      track: 'bg-[#2E3531]',
      fill: 'bg-accent',
    },
  };

  const sizeClass: Record<ReaderSize, string> = {
    sm: 'text-reader-sm',
    md: 'text-reader-md',
    lg: 'text-reader-lg',
  };

  const t = themeMap[state.readerTheme];
  const shortSource = `${book.title} · ${
    chapter.tocLabel.includes('·') ? chapter.tocLabel.split('·')[0].trim().replace('Chapter', 'Ch.') : `p. ${chapter.page}`
  }`;

  const handleToggleBookmark = () => {
    const added = togglePageBookmark({
      bookId: book.id,
      chapterIdx,
      bookTitle: book.displayTitle,
      bookLang: book.isRegional ? book.languageId : undefined,
      location: chapter.headerSubtitle,
      meta: `Page ${chapter.page} · ${progress}%`,
    });
    showToast(added ? 'Page bookmarked' : 'Bookmark removed');
  };

  const handleToggleHighlight = () => {
    const featuredPara = chapter.paragraphs.find((p) => p.highlight) ?? chapter.paragraphs[0];
    const quoteText =
      book.id === 'bhagavad-gita' && chapterIdx === 2
        ? 'As a lamp in a windless place does not flicker, so the disciplined mind remains steady in meditation.'
        : featuredPara?.highlight || featuredPara?.text || '';
    if (!quoteText) return;
    const added = toggleHighlight({
      bookId: book.id,
      chapterIdx,
      source: shortSource,
      date: '16 Dec',
      quote: quoteText,
    });
    showToast(added ? 'Passage highlighted & synced' : 'Highlight removed');
  };

  const openNotesSheet = () => {
    setNoteDraft(chapterNote?.body ?? '');
    setSheet('notes');
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteDraft.trim()) return;
    saveNote({
      bookId: book.id,
      chapterIdx,
      source: shortSource,
      body: noteDraft,
    });
    setSheet('none');
    showToast('Personal note saved');
  };

  const handleSelectChapter = (idx: number) => {
    const target = book.chapters[idx];
    if (!target) return;
    setBookChapter(book.id, idx, target.progress);
    setNoteDraft('');
    setSheet('none');
    frameScrollRef.current?.scrollTo({ top: 0 });
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <div
      className={`min-h-[100dvh] lg:min-h-full w-full ${t.shell} flex flex-col justify-between transition-colors duration-state-change screen-enter`}
    >
      <div className="flex flex-col flex-1">
        <div className="opacity-75">
          <StatusBar tone={t.status} />
        </div>

        {/* Top Reader Bar */}
        <header
          className={`px-page py-sm flex items-center justify-between border-b ${t.border} ${t.bar} sticky top-0 z-10`}
        >
          <button
            type="button"
            onClick={() => goBack('book-details')}
            aria-label="Exit reader"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:opacity-75 transition-opacity shrink-0"
          >
            <Icon name="arrow_back" className="text-[22px]" />
          </button>
          <div className="flex flex-col items-center min-w-0 px-sm text-center">
            <span className="text-label-lg truncate max-w-full">{book.title}</span>
            <span
              className={`text-label-sm opacity-75 truncate max-w-full ${
                book.isRegional ? 'font-regional' : ''
              }`}
              lang={book.isRegional ? book.languageId : undefined}
            >
              {chapter.headerSubtitle}
            </span>
          </div>
          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-label={isPageBookmarked ? 'Remove page bookmark' : 'Bookmark page'}
            aria-pressed={isPageBookmarked}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:opacity-75 transition-opacity shrink-0"
          >
            <Icon
              name="bookmark"
              filled={isPageBookmarked}
              className="text-[22px] text-accent"
            />
          </button>
        </header>

        {/* Distraction-Free Reading Canvas */}
        <main
          className="flex-1 px-xl py-xl flex flex-col gap-lg"
          lang={book.isRegional ? book.languageId : 'en'}
        >
          <h1
            className={`text-title-lg ${book.isRegional ? 'font-regional' : 'font-headline'}`}
          >
            {chapter.heading}
          </h1>

          {chapter.paragraphs.map((para, idx) => {
            const hasExplicitHighlight = Boolean(para.highlight);
            const showMark = hasExplicitHighlight
              ? isChapterHighlighted
              : idx === 0 && !chapter.paragraphs.some((p) => p.highlight) && isChapterHighlighted;

            return (
              <React.Fragment key={para.id}>
                <p
                  className={`${sizeClass[state.readerSize]} ${
                    book.isRegional ? 'font-regional' : 'font-reader'
                  } text-pretty`}
                >
                  {hasExplicitHighlight ? (
                    <>
                      {para.before}
                      {showMark ? (
                        <mark className={`${t.mark} px-xs rounded-sm`}>{para.highlight}</mark>
                      ) : (
                        para.highlight
                      )}
                      {para.after}
                    </>
                  ) : showMark ? (
                    <mark className={`${t.mark} px-xs rounded-sm`}>{para.text}</mark>
                  ) : (
                    para.text
                  )}
                </p>

                {para.attachNoteAfter && chapterNote && (
                  <aside className="border-l-2 border-accent pl-md py-xs">
                    <span className={`text-label-sm ${t.noteLabel}`}>Personal Note · Synced</span>
                    <p
                      className={`text-body-sm opacity-80 ${
                        book.isRegional ? 'font-regional' : ''
                      }`}
                    >
                      {chapterNote.body}
                    </p>
                  </aside>
                )}
              </React.Fragment>
            );
          })}

          {!chapter.paragraphs.some((p) => p.attachNoteAfter) && chapterNote && (
            <aside className="border-l-2 border-accent pl-md py-xs">
              <span className={`text-label-sm ${t.noteLabel}`}>Personal Note · Synced</span>
              <p
                className={`text-body-sm opacity-80 ${book.isRegional ? 'font-regional' : ''}`}
              >
                {chapterNote.body}
              </p>
            </aside>
          )}
        </main>
      </div>

      {/* Bottom Reader Controls */}
      <footer
        className={`sticky bottom-0 z-10 px-page py-md border-t ${t.border} ${t.bar} flex flex-col gap-md shrink-0`}
      >
        <div className="flex items-center justify-between text-label-sm opacity-80">
          <span className="tabular-nums">
            Page {chapter.page} of {book.totalPages}
          </span>
          <span className="tabular-nums">{progress}% · Synced</span>
        </div>
        <div className={`w-full h-1 rounded-full ${t.track} overflow-hidden`}>
          <div
            className={`h-full ${t.fill} transition-all duration-state-change ${progressWidthClass(progress)}`}
          />
        </div>
        <div className="flex items-center justify-around pt-xs">
          <button
            type="button"
            onClick={() => setSheet('toc')}
            className="flex flex-col items-center gap-xs px-md py-xs hover:opacity-75"
          >
            <Icon name="format_list_bulleted" className="text-[22px]" />
            <span className="text-nav-label">Contents</span>
          </button>
          <button
            type="button"
            onClick={handleToggleHighlight}
            aria-pressed={isChapterHighlighted}
            className={`flex flex-col items-center gap-xs px-md py-xs hover:opacity-75 ${
              isChapterHighlighted ? 'text-accent' : ''
            }`}
          >
            <Icon name="ink_highlighter" filled={isChapterHighlighted} className="text-[22px]" />
            <span className="text-nav-label">Highlight</span>
          </button>
          <button
            type="button"
            onClick={openNotesSheet}
            className={`flex flex-col items-center gap-xs px-md py-xs hover:opacity-75 ${
              chapterNote ? t.noteLabel : ''
            }`}
          >
            <Icon name="edit_note" className="text-[22px]" />
            <span className="text-nav-label">Notes</span>
          </button>
          <button
            type="button"
            onClick={() => setSheet('prefs')}
            className="flex flex-col items-center gap-xs px-md py-xs hover:opacity-75"
          >
            <Icon name="text_fields" className="text-[22px]" />
            <span className="text-nav-label">Themes</span>
          </button>
        </div>
      </footer>

      {/* Table of Contents Bottom Sheet */}
      {sheet === 'toc' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="toc-heading"
          className="fixed inset-0 lg:absolute z-40 bg-on-background/40 flex items-end justify-center"
          onClick={() => setSheet('none')}
        >
          <div
            className="bg-surface text-on-surface border-t border-outline rounded-t-xl p-xl max-w-[440px] w-full screen-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-lg">
              <h2 id="toc-heading" className="text-title-md">
                Table of Contents
              </h2>
              <button
                type="button"
                onClick={() => setSheet('none')}
                aria-label="Close"
                className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface-variant"
              >
                <Icon name="close" className="text-[22px]" />
              </button>
            </div>
            <ul className="flex flex-col divide-y divide-outline mb-md">
              {book.chapters.map((ch, idx) => {
                const isCurrent = idx === chapterIdx;
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectChapter(idx)}
                      className={`w-full py-md flex items-center justify-between gap-md text-left transition-colors ${
                        isCurrent
                          ? 'text-primary font-semibold'
                          : 'text-on-surface hover:text-primary'
                      }`}
                    >
                      <span
                        className={`text-body-sm truncate ${book.isRegional ? 'font-regional' : ''}`}
                      >
                        {ch.tocLabel}
                      </span>
                      <span
                        className={`text-label-sm tabular-nums shrink-0 ${
                          isCurrent ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        p. {ch.page}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* Personal Note Bottom Sheet */}
      {sheet === 'notes' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notes-heading"
          className="fixed inset-0 lg:absolute z-40 bg-on-background/40 flex items-end justify-center"
          onClick={() => setSheet('none')}
        >
          <form
            onSubmit={handleSaveNote}
            className="bg-surface text-on-surface border-t border-outline rounded-t-xl p-xl max-w-[440px] w-full flex flex-col gap-md screen-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="notes-heading" className="text-title-md">
                Personal Note
              </h2>
              <button
                type="button"
                onClick={() => setSheet('none')}
                aria-label="Close"
                className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface-variant"
              >
                <Icon name="close" className="text-[22px]" />
              </button>
            </div>
            <span
              className={`text-label-md text-primary ${book.isRegional ? 'font-regional' : ''}`}
              lang={book.isRegional ? book.languageId : undefined}
            >
              {shortSource}
            </span>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write a quiet reflection for this passage..."
              className={`w-full p-md rounded-md bg-background border border-outline text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary ${
                book.isRegional ? 'font-regional' : ''
              }`}
            />
            <button
              type="submit"
              disabled={!noteDraft.trim()}
              className="w-full min-h-[48px] rounded-md bg-primary text-on-primary text-label-lg hover:opacity-90 disabled:opacity-45"
            >
              Save Note
            </button>
          </form>
        </div>
      )}

      {/* Reading Preferences Bottom Sheet */}
      {sheet === 'prefs' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prefs-heading"
          className="fixed inset-0 lg:absolute z-40 bg-on-background/40 flex items-end justify-center"
          onClick={() => setSheet('none')}
        >
          <div
            className="bg-surface text-on-surface border-t border-outline rounded-t-xl p-xl max-w-[440px] w-full screen-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-lg">
              <h2 id="prefs-heading" className="text-title-md">
                Reading Preferences
              </h2>
              <button
                type="button"
                onClick={() => setSheet('none')}
                aria-label="Close"
                className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface-variant"
              >
                <Icon name="close" className="text-[22px]" />
              </button>
            </div>
            <div className="flex flex-col gap-lg mb-md">
              <div className="flex flex-col gap-sm">
                <span className="text-label-md text-on-surface-variant">Text Size</span>
                <div className="grid grid-cols-3 gap-sm">
                  {(
                    [
                      { id: 'sm', label: '18px' },
                      { id: 'md', label: '19px' },
                      { id: 'lg', label: '20px' },
                    ] as { id: ReaderSize; label: string }[]
                  ).map((opt) => {
                    const active = state.readerSize === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setReaderSize(opt.id)}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-md bg-surface text-on-surface text-label-lg tabular-nums ${
                          active ? 'border-2 border-primary' : 'border border-outline'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-col gap-sm">
                <span className="text-label-md text-on-surface-variant">Reader Theme</span>
                <div className="grid grid-cols-3 gap-sm">
                  {(
                    [
                      { id: 'light', label: 'Light', cls: 'bg-reader-light-bg text-reader-light-text' },
                      { id: 'sepia', label: 'Sepia', cls: 'bg-reader-sepia-bg text-reader-sepia-text' },
                      { id: 'dark', label: 'Dark', cls: 'bg-reader-dark-bg text-reader-dark-text' },
                    ] as { id: ReaderTheme; label: string; cls: string }[]
                  ).map((opt) => {
                    const active = state.readerTheme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setReaderTheme(opt.id);
                          setSheet('none');
                        }}
                        aria-pressed={active}
                        className={`min-h-[48px] rounded-md text-label-lg ${opt.cls} ${
                          active ? 'border-2 border-primary' : 'border border-outline'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
