import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Bookmark,
  BookOpen,
  Layers,
  Home,
} from 'lucide-react';
import { SectionType } from '../types/content';
import { getCategoriesForSection } from '../data';

interface SidebarProps {
  activeSection: SectionType;
  activeTopicId: string | null;
  completedTopics: string[];
  bookmarks: string[];
  onSelectSection: (section: SectionType) => void;
  onSelectTopic: (topicId: string) => void;
  onGoHome: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  activeTopicId,
  completedTopics,
  bookmarks,
  onSelectSection,
  onSelectTopic,
  onGoHome,
  mobileOpen,
  onCloseMobile,
}) => {
  const categories = getCategoriesForSection(activeSection);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [bookmarksOnly, setBookmarksOnly] = useState(false);

  const toggleCategory = (cat: string) => {
    setCollapsed((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const sectionTopics = categories.flatMap((c) => c.topics);
  const doneCount = sectionTopics.filter((t) =>
    completedTopics.includes(t.id)
  ).length;
  const pct = sectionTopics.length
    ? Math.round((doneCount / sectionTopics.length) * 100)
    : 0;

  const content = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800/80 transition-colors">
      {/* Section Switcher */}
      <div className="p-3 border-b border-slate-200 dark:border-slate-800/80 space-y-2.5">
        <button
          type="button"
          onClick={() => {
            onGoHome();
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            activeTopicId === null
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900'
          }`}
        >
          <Home className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
          <span>Overview &amp; Roadmap</span>
        </button>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onSelectSection('ds-algo')}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeSection === 'ds-algo'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>DS &amp; Algo</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('patterns')}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeSection === 'patterns'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Patterns</span>
          </button>
        </div>

        {/* Section Mastery Progress */}
        <div className="px-1">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1">
            <span>
              {activeSection === 'ds-algo' ? 'DS & Algo' : 'Patterns'} Mastery
            </span>
            <span className="font-mono text-slate-700 dark:text-slate-300">
              {doneCount}/{sectionTopics.length} ({pct}%)
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                activeSection === 'ds-algo' ? 'bg-indigo-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Quick Bookmarked Filter */}
        <button
          type="button"
          onClick={() => setBookmarksOnly((v) => !v)}
          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            bookmarksOnly
              ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/30 text-amber-700 dark:text-amber-300'
              : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Bookmark className="w-3.5 h-3.5 text-amber-500" />
            <span>Bookmarked only</span>
          </span>
          <span className="font-mono text-[11px]">
            {sectionTopics.filter((t) => bookmarks.includes(t.id)).length}
          </span>
        </button>
      </div>

      {/* Scrollable Category Tree */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-3">
        {categories.map(({ category, topics }) => {
          const visibleTopics = bookmarksOnly
            ? topics.filter((t) => bookmarks.includes(t.id))
            : topics;
          if (visibleTopics.length === 0) return null;

          const isCollapsed = !!collapsed[category];
          return (
            <div key={category}>
              <button
                type="button"
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <span className="truncate">{category}</span>
                {isCollapsed ? (
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>

              {!isCollapsed && (
                <ul className="mt-1 space-y-0.5">
                  {visibleTopics.map((topic) => {
                    const isActive = activeTopicId === topic.id;
                    const isDone = completedTopics.includes(topic.id);
                    const isBookmarked = bookmarks.includes(topic.id);

                    return (
                      <li key={topic.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectTopic(topic.id);
                            onCloseMobile();
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-[13px] transition-all cursor-pointer ${
                            isActive
                              ? activeSection === 'ds-algo'
                                ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-200 font-semibold border border-indigo-200 dark:border-indigo-500/30'
                                : 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-200 font-semibold border border-emerald-200 dark:border-emerald-500/30'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white border border-transparent'
                          }`}
                        >
                          <span className="truncate">{topic.title}</span>
                          <span className="flex items-center gap-1 shrink-0">
                            {isBookmarked && (
                              <Bookmark className="w-3 h-3 text-amber-500 fill-amber-500" />
                            )}
                            {isDone && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 h-[calc(100vh-3.5rem)] sticky top-14">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-50 w-72 max-w-[85vw] h-full shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
