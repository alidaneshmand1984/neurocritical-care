import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'ncc_learning_state_v1';

const DEFAULT_STATE = {
  sessionMode: '10min', // '5min' | '10min'
  theme: 'light', // 'light' | 'dark'
  briefOffset: 0,
  bookmarks: [],
  topicMastery: {}, // { [topicId]: 'familiar' | 'weak' }
  completedCards: {}, // { [cardId]: isoString }
  spacedRepetition: {}, // { [cardId]: { cardId, cardType, misses, streak, intervalDays, nextReviewAt, lastResult } }
  lastSuccessfulSearch: '2026-12-26T22:50:00.000Z',
  weeklySync: {
    lastCheckedIso: null,
    cards: [], // Dynamically ingested PubMed weekly evidence cards
  },
};

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      topicMastery: parsed.topicMastery && typeof parsed.topicMastery === 'object' ? parsed.topicMastery : {},
      completedCards: parsed.completedCards && typeof parsed.completedCards === 'object' ? parsed.completedCards : {},
      spacedRepetition: parsed.spacedRepetition && typeof parsed.spacedRepetition === 'object' ? parsed.spacedRepetition : {},
      weeklySync:
        parsed.weeklySync && typeof parsed.weeklySync === 'object'
          ? {
              lastCheckedIso: parsed.weeklySync.lastCheckedIso || null,
              cards: Array.isArray(parsed.weeklySync.cards) ? parsed.weeklySync.cards : [],
            }
          : DEFAULT_STATE.weeklySync,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useLearningState() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const setSessionMode = useCallback((mode) => {
    setState((prev) => ({ ...prev, sessionMode: mode }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const stepBrief = useCallback((delta) => {
    setState((prev) => ({ ...prev, briefOffset: Math.max(0, prev.briefOffset + delta) }));
  }, []);

  const setBriefOffset = useCallback((offset) => {
    setState((prev) => ({ ...prev, briefOffset: Math.max(0, offset) }));
  }, []);

  const toggleBookmark = useCallback((cardId) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(cardId);
      const bookmarks = exists
        ? prev.bookmarks.filter((id) => id !== cardId)
        : [cardId, ...prev.bookmarks];
      return { ...prev, bookmarks };
    });
  }, []);

  const setTopicMastery = useCallback((topicId, status) => {
    setState((prev) => {
      const next = { ...prev.topicMastery };
      if (next[topicId] === status || !status) {
        delete next[topicId];
      } else {
        next[topicId] = status;
      }
      return { ...prev, topicMastery: next };
    });
  }, []);

  const markCardCompleted = useCallback((cardId, done = true) => {
    setState((prev) => {
      const next = { ...prev.completedCards };
      if (done) {
        next[cardId] = new Date().toISOString();
      } else {
        delete next[cardId];
      }
      return { ...prev, completedCards: next };
    });
  }, []);

  const recordQuizAttempt = useCallback((cardId, cardType, isCorrect) => {
    setState((prev) => {
      const existing = prev.spacedRepetition[cardId] || {
        cardId,
        cardType,
        misses: 0,
        streak: 0,
        intervalDays: 0,
        nextReviewAt: new Date().toISOString(),
        lastResult: null,
      };

      const now = Date.now();
      let updated;
      if (!isCorrect) {
        updated = {
          ...existing,
          cardType,
          misses: existing.misses + 1,
          streak: 0,
          intervalDays: 0,
          nextReviewAt: new Date(now).toISOString(),
          lastResult: 'missed',
        };
      } else {
        const nextStreak = existing.streak + 1;
        const schedule = [1, 3, 7, 14, 30];
        const intervalDays = schedule[Math.min(nextStreak - 1, schedule.length - 1)];
        updated = {
          ...existing,
          cardType,
          streak: nextStreak,
          intervalDays,
          nextReviewAt: new Date(now + intervalDays * 24 * 60 * 60 * 1000).toISOString(),
          lastResult: 'correct',
        };
      }

      return {
        ...prev,
        completedCards: {
          ...prev.completedCards,
          [cardId]: new Date(now).toISOString(),
        },
        spacedRepetition: {
          ...prev.spacedRepetition,
          [cardId]: updated,
        },
      };
    });
  }, []);

  const setLastSuccessfulSearch = useCallback((iso) => {
    if (!iso) return;
    setState((prev) => ({ ...prev, lastSuccessfulSearch: iso }));
  }, []);

  const saveWeeklySync = useCallback((cards, checkedIso) => {
    setState((prev) => {
      const byPmid = new Map();
      // Preserve previously discovered weekly cards, update/prepend newly synced ones
      for (const oldCard of prev.weeklySync?.cards || []) {
        if (oldCard?.pmid) byPmid.set(String(oldCard.pmid), oldCard);
      }
      for (const newCard of cards || []) {
        if (newCard?.pmid) byPmid.set(String(newCard.pmid), newCard);
      }
      const merged = [...byPmid.values()]
        .sort((a, b) => (b.rankScore || 0) - (a.rankScore || 0))
        .slice(0, 24);

      return {
        ...prev,
        lastSuccessfulSearch: checkedIso || prev.lastSuccessfulSearch,
        weeklySync: {
          lastCheckedIso: checkedIso || new Date().toISOString(),
          cards: merged,
        },
      };
    });
  }, []);

  return {
    state,
    setSessionMode,
    toggleTheme,
    stepBrief,
    setBriefOffset,
    toggleBookmark,
    setTopicMastery,
    markCardCompleted,
    recordQuizAttempt,
    setLastSuccessfulSearch,
    saveWeeklySync,
  };
}
