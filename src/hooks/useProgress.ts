import { useState, useEffect, useCallback } from 'react';

export interface ProgressState {
  completedTopics: string[];
  solvedProblems: string[];
  bookmarks: string[];
  notes: Record<string, string>;
}

const STORAGE_KEY = 'algoatlas_progress_v1';

const defaultState: ProgressState = {
  completedTopics: [],
  solvedProblems: [],
  bookmarks: [],
  notes: {},
};

export function useProgress() {
  const [state, setState] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      // ignore storage errors
    }
    return defaultState;
  });

  const [lastSaved, setLastSaved] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setLastSaved(new Date().toLocaleTimeString());
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const toggleTopicComplete = useCallback((topicId: string) => {
    setState((prev) => ({
      ...prev,
      completedTopics: prev.completedTopics.includes(topicId)
        ? prev.completedTopics.filter((id) => id !== topicId)
        : [...prev.completedTopics, topicId],
    }));
  }, []);

  const toggleProblemSolved = useCallback((problemId: string) => {
    setState((prev) => ({
      ...prev,
      solvedProblems: prev.solvedProblems.includes(problemId)
        ? prev.solvedProblems.filter((id) => id !== problemId)
        : [...prev.solvedProblems, problemId],
    }));
  }, []);

  const toggleBookmark = useCallback((topicId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.includes(topicId)
        ? prev.bookmarks.filter((id) => id !== topicId)
        : [...prev.bookmarks, topicId],
    }));
  }, []);

  const updateNote = useCallback((topicId: string, text: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (text.trim() === '') delete nextNotes[topicId];
      else nextNotes[topicId] = text;
      return { ...prev, notes: nextNotes };
    });
  }, []);

  const exportProgress = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `algoatlas-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgress = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      if (
        parsed &&
        Array.isArray(parsed.completedTopics) &&
        Array.isArray(parsed.solvedProblems) &&
        Array.isArray(parsed.bookmarks)
      ) {
        setState({
          completedTopics: parsed.completedTopics,
          solvedProblems: parsed.solvedProblems,
          bookmarks: parsed.bookmarks,
          notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        });
        return true;
      }
    } catch {
      // invalid JSON
    }
    return false;
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
  }, []);

  return {
    completedTopics: state.completedTopics,
    solvedProblems: state.solvedProblems,
    bookmarks: state.bookmarks,
    notes: state.notes,
    lastSaved,
    toggleTopicComplete,
    toggleProblemSolved,
    toggleBookmark,
    updateNote,
    exportProgress,
    importProgress,
    resetProgress,
  };
}
