import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  Menu,
  X,
  BookOpen,
  Layers,
  Cpu,
  Sun,
  Moon,
  Bookmark,
  Save,
  Compass,
} from 'lucide-react';
import { SectionType } from './types/content';
import { topicById, dsAlgoTopics, patternTopics } from './data';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';
import { Sidebar } from './components/Sidebar';
import { HomeDashboard } from './components/HomeDashboard';
import { TopicView } from './components/TopicView';
import { SearchModal } from './components/SearchModal';
import { LiveClock } from './components/LiveClock';
import { BookmarksModal } from './components/BookmarksModal';
import { ProgressModal } from './components/ProgressModal';
import { ConstraintAdvisorModal } from './components/ConstraintAdvisorModal';

function parseHashTopic(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#topic/')) {
    const id = hash.slice('#topic/'.length);
    if (topicById[id]) return id;
  }
  return null;
}

export function App() {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(() =>
    parseHashTopic()
  );
  const [activeSection, setActiveSection] = useState<SectionType>(() => {
    const id = parseHashTopic();
    return id && topicById[id] ? topicById[id].section : 'ds-algo';
  });
  const [preferredLang, setPreferredLang] = useState<'cpp' | 'python'>('cpp');
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [progressOpen, setProgressOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();

  const {
    completedTopics,
    solvedProblems,
    bookmarks,
    notes,
    lastSaved,
    toggleTopicComplete,
    toggleProblemSolved,
    toggleBookmark,
    updateNote,
    exportProgress,
    importProgress,
    resetProgress,
  } = useProgress();

  // Sync URL hash for browser back/forward navigation & shareable links
  useEffect(() => {
    const onHashChange = () => {
      const id = parseHashTopic();
      setActiveTopicId(id);
      if (id && topicById[id]) {
        setActiveSection(topicById[id].section);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectTopic = useCallback((topicId: string) => {
    const t = topicById[topicId];
    if (!t) return;
    setActiveTopicId(topicId);
    setActiveSection(t.section);
    window.location.hash = `#topic/${topicId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    setActiveTopicId(null);
    window.location.hash = '#home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectSection = useCallback(
    (section: SectionType) => {
      setActiveSection(section);
      if (activeTopicId && topicById[activeTopicId]?.section !== section) {
        const first = section === 'ds-algo' ? dsAlgoTopics[0] : patternTopics[0];
        if (first) handleSelectTopic(first.id);
      }
    },
    [activeTopicId, handleSelectTopic]
  );

  const activeTopic = activeTopicId ? topicById[activeTopicId] : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col transition-colors duration-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="h-full px-3 sm:px-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={handleGoHome}
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center shadow-md shadow-indigo-500/20">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                  AlgoAtlas
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block mt-0.5">
                  DS &amp; Algo • CP Patterns
                </div>
              </div>
            </button>
          </div>

          {/* Primary Two-Section Tabs in Top Bar */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setActiveSection('ds-algo');
                if (!activeTopic || activeTopic.section !== 'ds-algo') {
                  handleSelectTopic(dsAlgoTopics[0].id);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTopic && activeSection === 'ds-algo'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>1. DS &amp; Algo ({dsAlgoTopics.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveSection('patterns');
                if (!activeTopic || activeTopic.section !== 'patterns') {
                  handleSelectTopic(patternTopics[0].id);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTopic && activeSection === 'patterns'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>2. Patterns ({patternTopics.length})</span>
            </button>
          </div>

          {/* Right Controls: Live Clock, Advisor, Search, Bookmarks, Progress Save, Theme Toggle */}
          <div className="flex items-center gap-1.5">
            <LiveClock />

            <button
              type="button"
              onClick={() => setAdvisorOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 hover:border-indigo-400/60 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 text-xs font-medium transition-colors cursor-pointer"
              title="Constraint-to-Algorithm Advisor (Pick N -> Get Pattern)"
            >
              <Compass className="w-3.5 h-3.5 text-indigo-500" />
              <span className="hidden 2xl:inline">Advisor</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 text-xs transition-colors cursor-pointer"
              title="Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-700">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setBookmarksOpen(true)}
              className="relative flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 hover:border-amber-400/60 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-300 text-xs font-medium transition-colors cursor-pointer"
              title="Saved Bookmarks"
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-500" />
              {bookmarks.length > 0 && (
                <span className="font-mono text-[11px] font-bold">
                  {bookmarks.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setProgressOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 hover:border-emerald-400/60 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-300 text-xs font-medium transition-colors cursor-pointer"
              title="Progress Save & Backup"
            >
              <Save className="w-3.5 h-3.5 text-emerald-500" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 hover:border-indigo-400/60 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1">
        <Sidebar
          activeSection={activeSection}
          activeTopicId={activeTopicId}
          completedTopics={completedTopics}
          bookmarks={bookmarks}
          onSelectSection={handleSelectSection}
          onSelectTopic={handleSelectTopic}
          onGoHome={handleGoHome}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0">
          {activeTopic ? (
            <TopicView
              topic={activeTopic}
              isCompleted={completedTopics.includes(activeTopic.id)}
              isBookmarked={bookmarks.includes(activeTopic.id)}
              solvedProblems={solvedProblems}
              note={notes[activeTopic.id] || ''}
              preferredLang={preferredLang}
              onChangeLang={setPreferredLang}
              onToggleComplete={toggleTopicComplete}
              onToggleBookmark={toggleBookmark}
              onToggleProblemSolved={toggleProblemSolved}
              onUpdateNote={updateNote}
              onSelectTopic={handleSelectTopic}
            />
          ) : (
            <HomeDashboard
              completedTopics={completedTopics}
              solvedProblems={solvedProblems}
              onSelectTopic={handleSelectTopic}
              onSelectSection={setActiveSection}
              onOpenAdvisor={() => setAdvisorOpen(true)}
            />
          )}
        </main>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTopic={handleSelectTopic}
      />

      <BookmarksModal
        isOpen={bookmarksOpen}
        bookmarks={bookmarks}
        onClose={() => setBookmarksOpen(false)}
        onSelectTopic={handleSelectTopic}
        onRemoveBookmark={toggleBookmark}
      />

      <ProgressModal
        isOpen={progressOpen}
        completedTopics={completedTopics}
        solvedProblems={solvedProblems}
        bookmarks={bookmarks}
        lastSaved={lastSaved}
        onClose={() => setProgressOpen(false)}
        onExport={exportProgress}
        onImport={importProgress}
        onReset={resetProgress}
      />

      <ConstraintAdvisorModal
        isOpen={advisorOpen}
        onClose={() => setAdvisorOpen(false)}
        onSelectTopic={handleSelectTopic}
      />
    </div>
  );
}

export default App;
