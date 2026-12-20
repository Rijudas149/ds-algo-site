import React from 'react';
import { Bookmark, X, Trash2, BookOpen, Layers, ArrowRight } from 'lucide-react';
import { topicById } from '../data';

interface BookmarksModalProps {
  isOpen: boolean;
  bookmarks: string[];
  onClose: () => void;
  onSelectTopic: (topicId: string) => void;
  onRemoveBookmark: (topicId: string) => void;
}

export const BookmarksModal: React.FC<BookmarksModalProps> = ({
  isOpen,
  bookmarks,
  onClose,
  onSelectTopic,
  onRemoveBookmark,
}) => {
  if (!isOpen) return null;

  const items = bookmarks.map((id) => topicById[id]).filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 dark:bg-slate-950/75 backdrop-blur-sm p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Saved Bookmarks ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Bookmark className="w-8 h-8 text-slate-300 dark:text-slate-700 mx-auto" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                No bookmarked topics yet.
              </p>
              <p className="text-xs text-slate-500">
                Click the Bookmark button on any DS-Algo or Pattern page to save it here for quick revision.
              </p>
            </div>
          ) : (
            <ul className="space-y-1.5">
              {items.map((topic) => (
                <li
                  key={topic.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 hover:border-indigo-400/50 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTopic(topic.id);
                      onClose();
                    }}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer group"
                  >
                    <div
                      className={`p-1.5 rounded-lg shrink-0 ${
                        topic.section === 'ds-algo'
                          ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                          : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {topic.section === 'ds-algo' ? (
                        <BookOpen className="w-4 h-4" />
                      ) : (
                        <Layers className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 truncate">
                        {topic.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {topic.category}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 shrink-0 ml-auto" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(topic.id)}
                    title="Remove bookmark"
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
