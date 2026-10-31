import { create } from 'zustand';
import dayjs from 'dayjs';
import {
  SEED_QUESTIONS,
  DEFAULT_GAPS,
  evaluateQuestionStatus,
  calculateDueDates,
  getTodayString,
  detectPlatform,
  DEFAULT_PLATFORM,
  STRIVER_SHEET_QUESTIONS
} from '@/utils';


const STORAGE_KEY = 'dsa_tracker_v1';

const getInitialState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.questions && Array.isArray(parsed.questions)) {
        // Ensure every question has a normalized platform
        const normalizedQuestions = parsed.questions.map((q) => ({
          ...q,
          platform: q.platform || detectPlatform(q.link).name || DEFAULT_PLATFORM
        }));
        return {
          ...parsed,
          questions: normalizedQuestions,
          settings: {
            revGaps: DEFAULT_GAPS,
            darkMode: true,
            defaultPlatform: DEFAULT_PLATFORM,
            ...(parsed.settings || {})
          }
        };
      }
    }
  } catch (err) {
    console.error('Failed to load from localStorage:', err);
  }

  // Fallback default state
  return {
    questions: SEED_QUESTIONS,
    settings: {
      revGaps: DEFAULT_GAPS,
      darkMode: true,
      defaultPlatform: DEFAULT_PLATFORM,
      streakLastActiveDate: getTodayString()
    },
    streak: {
      currentStreak: 2,
      longestStreak: 5,
      activeDates: [
        dayjs().subtract(1, 'day').format('YYYY-MM-DD'),
        dayjs().format('YYYY-MM-DD')
      ]
    }
  };
};

const saveToLocalStorage = (state) => {
  try {
    const payload = {
      questions: state.questions,
      settings: state.settings,
      streak: state.streak
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
};

export const useTrackerStore = create((set, get) => {
  const initial = getInitialState();

  const recordActivity = (state) => {
    const today = getTodayString();
    const streak = state.streak || { currentStreak: 0, longestStreak: 0, activeDates: [] };
    const activeDates = Array.isArray(streak.activeDates) ? [...streak.activeDates] : [];
    
    if (activeDates.includes(today)) {
      return streak; // already recorded today
    }

    activeDates.push(today);
    const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
    const wasActiveYesterday = activeDates.includes(yesterday);
    
    const newCurrent = wasActiveYesterday ? (streak.currentStreak || 0) + 1 : 1;
    const newLongest = Math.max(streak.longestStreak || 0, newCurrent);

    return {
      currentStreak: newCurrent,
      longestStreak: newLongest,
      activeDates
    };
  };

  return {
    questions: initial.questions,
    settings: initial.settings || { revGaps: DEFAULT_GAPS, darkMode: true, defaultPlatform: DEFAULT_PLATFORM },
    streak: initial.streak || { currentStreak: 0, longestStreak: 0, activeDates: [] },
    
    // UI state
    searchQuery: '',
    selectedTopic: 'All',
    selectedDifficulty: 'All',
    selectedStatus: 'All',
    selectedPlatform: 'All',
    selectedQuestionIds: [],
    activeTab: 'dashboard', // 'dashboard' | 'questions' | 'stats' | 'settings'
    toast: null, // { type: 'success'|'error'|'info', message: '' }

    setToast: (toast) => {
      set({ toast });
      if (toast) {
        setTimeout(() => {
          if (get().toast === toast) {
            set({ toast: null });
          }
        }, 3500);
      }
    },

    setActiveTab: (tab) => set({ activeTab: tab }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    setSelectedTopic: (topic) => set({ selectedTopic: topic }),
    setSelectedDifficulty: (difficulty) => set({ selectedDifficulty: difficulty }),
    setSelectedStatus: (status) => set({ selectedStatus: status }),
    setSelectedPlatform: (platform) => set({ selectedPlatform: platform }),

    toggleSelectQuestion: (id) => {
      const selected = get().selectedQuestionIds;
      if (selected.includes(id)) {
        set({ selectedQuestionIds: selected.filter((item) => item !== id) });
      } else {
        set({ selectedQuestionIds: [...selected, id] });
      }
    },

    selectAllQuestions: (ids) => {
      set({ selectedQuestionIds: ids });
    },

    clearSelection: () => {
      set({ selectedQuestionIds: [] });
    },

    addQuestion: (formData) => {
      const gaps = get().settings.revGaps;
      const id = 'q-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
      
      const link = (formData.link || '').trim();
      const detectedPlatform = detectPlatform(link, formData.platform);
      
      const newQuestion = {
        id,
        question: formData.question.trim(),
        platform: formData.platform || detectedPlatform.name || DEFAULT_PLATFORM,
        link,
        topic: formData.topic || 'Arrays',
        pattern: (formData.pattern || '').trim(), // Optional!
        difficulty: formData.difficulty || 'Medium',
        dateSolved: formData.dateSolved || getTodayString(),
        notes: formData.notes || '',
        confidence: Number(formData.confidence) || 3,
        rev1Due: null,
        rev1Done: null,
        rev2Due: null,
        rev2Done: null,
        rev3Due: null,
        rev3Done: null,
        createdAt: new Date().toISOString()
      };

      const withDates = calculateDueDates(newQuestion, gaps);
      const readyQuestion = { ...newQuestion, ...withDates };

      set((state) => {
        const nextQuestions = [readyQuestion, ...state.questions];
        const nextStreak = recordActivity(state);
        const nextState = {
          questions: nextQuestions,
          streak: nextStreak
        };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'success',
        message: `Added "${formData.question}" to tracker!`
      });
    },

    updateQuestion: (id, patch) => {
      const gaps = get().settings.revGaps;
      set((state) => {
        const nextQuestions = state.questions.map((q) => {
          if (q.id === id) {
            const nextLink = patch.link !== undefined ? patch.link.trim() : q.link;
            const nextPlatform = patch.platform || (patch.link ? detectPlatform(patch.link).name : q.platform) || DEFAULT_PLATFORM;
            const nextPattern = patch.pattern !== undefined ? patch.pattern.trim() : (q.pattern || '');

            const updated = {
              ...q,
              ...patch,
              link: nextLink,
              platform: nextPlatform,
              pattern: nextPattern,
              updatedAt: new Date().toISOString()
            };
            const withDates = calculateDueDates(updated, gaps);
            return { ...updated, ...withDates };
          }
          return q;
        });

        const nextState = { questions: nextQuestions };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'info',
        message: 'Question updated successfully.'
      });
    },

    deleteQuestion: (id) => {
      let deletedTitle = '';
      set((state) => {
        const target = state.questions.find((q) => q.id === id);
        if (target) deletedTitle = target.question;
        const nextQuestions = state.questions.filter((q) => q.id !== id);
        const nextSelected = state.selectedQuestionIds.filter((item) => item !== id);
        const nextState = {
          questions: nextQuestions,
          selectedQuestionIds: nextSelected
        };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'info',
        message: deletedTitle ? `Deleted "${deletedTitle}".` : 'Question deleted.'
      });
    },

    bulkDelete: (ids) => {
      set((state) => {
        const nextQuestions = state.questions.filter((q) => !ids.includes(q.id));
        const nextState = {
          questions: nextQuestions,
          selectedQuestionIds: []
        };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'info',
        message: `${ids.length} questions removed.`
      });
    },

    markRevisionDone: (id, doneDate = getTodayString(), newConfidence = null) => {
      const gaps = get().settings.revGaps;
      let questionTitle = '';
      let isNowMastered = false;

      set((state) => {
        const nextQuestions = state.questions.map((q) => {
          if (q.id !== id) return q;
          questionTitle = q.question;

          const updated = { ...q };
          if (newConfidence) {
            updated.confidence = Number(newConfidence);
          }

          if (!updated.rev1Done) {
            updated.rev1Done = doneDate;
          } else if (!updated.rev2Done) {
            updated.rev2Done = doneDate;
          } else if (!updated.rev3Done) {
            updated.rev3Done = doneDate;
            isNowMastered = true;
          }

          const withDates = calculateDueDates(updated, gaps);
          return { ...updated, ...withDates, updatedAt: new Date().toISOString() };
        });

        const nextStreak = recordActivity(state);
        const nextState = {
          questions: nextQuestions,
          streak: nextStreak
        };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'success',
        message: isNowMastered
          ? `🎉 "${questionTitle}" is now MASTERED!`
          : `✅ Revision completed for "${questionTitle}"!`
      });

      return isNowMastered;
    },

    bulkMarkDone: (ids, doneDate = getTodayString()) => {
      const gaps = get().settings.revGaps;
      set((state) => {
        const nextQuestions = state.questions.map((q) => {
          if (!ids.includes(q.id)) return q;
          const updated = { ...q };
          if (!updated.rev1Done) {
            updated.rev1Done = doneDate;
          } else if (!updated.rev2Done) {
            updated.rev2Done = doneDate;
          } else if (!updated.rev3Done) {
            updated.rev3Done = doneDate;
          }
          const withDates = calculateDueDates(updated, gaps);
          return { ...updated, ...withDates };
        });

        const nextStreak = recordActivity(state);
        const nextState = {
          questions: nextQuestions,
          streak: nextStreak,
          selectedQuestionIds: []
        };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'success',
        message: `Marked revision done for ${ids.length} questions!`
      });
    },

    updateGaps: (newGaps) => {
      set((state) => {
        const nextSettings = {
          ...state.settings,
          revGaps: { ...state.settings.revGaps, ...newGaps }
        };

        const nextQuestions = state.questions.map((q) => {
          const withDates = calculateDueDates(q, nextSettings.revGaps);
          return { ...q, ...withDates };
        });

        const nextState = {
          settings: nextSettings,
          questions: nextQuestions
        };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'success',
        message: 'Revision gap schedule updated!'
      });
    },

    setDefaultPlatform: (platform) => {
      set((state) => {
        const nextSettings = {
          ...state.settings,
          defaultPlatform: platform
        };
        const nextState = { settings: nextSettings };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'info',
        message: `Default platform set to ${platform}.`
      });
    },

    importQuestions: (importedQuestions, mode = 'append') => {
      const gaps = get().settings.revGaps;
      set((state) => {
        let nextQuestions = [];
        if (mode === 'overwrite') {
          nextQuestions = importedQuestions.map((q) => {
            const withDates = calculateDueDates(q, gaps);
            return {
              ...q,
              platform: q.platform || detectPlatform(q.link).name || DEFAULT_PLATFORM,
              ...withDates
            };
          });
        } else {
          // 'append' or 'skip' duplicates
          const existingNames = new Set(state.questions.map((q) => q.question.toLowerCase().trim()));
          const newEntries = [];

          for (const item of importedQuestions) {
            const isDup = existingNames.has(item.question.toLowerCase().trim());
            if (isDup && mode === 'skip') {
              continue;
            }
            const withDates = calculateDueDates(item, gaps);
            newEntries.push({
              ...item,
              platform: item.platform || detectPlatform(item.link).name || DEFAULT_PLATFORM,
              ...withDates
            });
          }

          nextQuestions = [...newEntries, ...state.questions];
        }

        const nextState = { questions: nextQuestions };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'success',
        message: `Imported ${importedQuestions.length} questions successfully!`
      });
    },

    loadStriverSheet: () => {
      const gaps = get().settings.revGaps;
      const today = getTodayString();
      
      set((state) => {
        const existingNames = new Set(state.questions.map((q) => q.question.toLowerCase().trim()));
        const newQuestions = [];

        STRIVER_SHEET_QUESTIONS.forEach((sq, idx) => {
          if (!existingNames.has(sq.question.toLowerCase().trim())) {
            const rawQ = {
              id: 'striver-' + Date.now() + '-' + idx,
              question: sq.question,
              platform: 'Striver (takeuforward)',
              link: sq.link,
              topic: sq.topic,
              pattern: sq.pattern || '',
              difficulty: sq.difficulty,
              dateSolved: today,
              notes: `From ${sq.sheetCategory}. Solved on Striver's takeuforward platform.`,
              confidence: 3,
              rev1Done: null,
              rev2Done: null,
              rev3Done: null,
              createdAt: new Date().toISOString()
            };
            const withDates = calculateDueDates(rawQ, gaps);
            newQuestions.push({ ...rawQ, ...withDates });
          }
        });

        const nextQuestions = [...newQuestions, ...state.questions];
        const nextState = { questions: nextQuestions };
        saveToLocalStorage({ ...state, ...nextState });
        return nextState;
      });

      get().setToast({
        type: 'success',
        message: `🔥 Striver's Sheet loaded! Questions are ready for spaced repetition.`
      });
    },

    resetToSeedData: () => {
      const nextState = {
        questions: SEED_QUESTIONS,
        selectedQuestionIds: []
      };
      set(nextState);
      saveToLocalStorage({ ...get(), ...nextState });
      get().setToast({
        type: 'info',
        message: "Reset tracker to Striver's sample sheet."
      });
    },

    clearAllData: () => {
      const nextState = {
        questions: [],
        selectedQuestionIds: [],
        streak: { currentStreak: 0, longestStreak: 0, activeDates: [] }
      };
      set(nextState);
      saveToLocalStorage({ ...get(), ...nextState });
      get().setToast({
        type: 'info',
        message: 'All questions and streaks cleared.'
      });
    }
  };
});

/**
 * Custom selector to retrieve evaluated questions with live statuses and overdue metadata
 */
export const useEvaluatedQuestions = () => {
  const questions = useTrackerStore((state) => state.questions);
  const gaps = useTrackerStore((state) => state.settings.revGaps);

  return questions.map((q) => {
    const evaluated = evaluateQuestionStatus(q, gaps);
    return {
      ...evaluated,
      platform: evaluated.platform || detectPlatform(evaluated.link).name || DEFAULT_PLATFORM
    };
  });
};
