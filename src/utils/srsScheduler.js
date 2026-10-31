import dayjs from 'dayjs';
import { addDays, getTodayString } from './dateHelper.js';

export const DEFAULT_GAPS = {
  rev1: 2,
  rev2: 7,
  rev3: 21
};

/**
 * Calculates revision due dates based on solved & done dates
 */
export const calculateDueDates = (question, gaps = DEFAULT_GAPS) => {
  const rev1Due = question.dateSolved ? addDays(question.dateSolved, gaps.rev1) : null;
  const rev2Due = question.rev1Done ? addDays(question.rev1Done, gaps.rev2) : null;
  const rev3Due = question.rev2Done ? addDays(question.rev2Done, gaps.rev3) : null;

  return {
    rev1Due,
    rev2Due,
    rev3Due
  };
};

/**
 * Computes status, overdue state, and progress fraction for a question
 */
export const evaluateQuestionStatus = (question, gaps = DEFAULT_GAPS) => {
  const today = getTodayString();
  const { rev1Due, rev2Due, rev3Due } = calculateDueDates(question, gaps);

  const rev1Done = question.rev1Done || null;
  const rev2Done = question.rev2Done || null;
  const rev3Done = question.rev3Done || null;

  let status = 'Rev 1 Pending';
  let isOverdue = false;
  let overdueDays = 0;
  let currentDueRevision = null; // 1, 2, or 3
  let activeDueDate = null;

  if (rev1Done && rev2Done && rev3Done) {
    status = 'Mastered';
  } else if (rev1Done && rev2Done) {
    currentDueRevision = 3;
    activeDueDate = rev3Due;
    if (rev3Due && dayjs(rev3Due).isSame(dayjs(today), 'day')) {
      status = 'Rev 3 Due';
    } else if (rev3Due && dayjs(rev3Due).isBefore(dayjs(today), 'day')) {
      status = 'Rev 3 Due';
      isOverdue = true;
      overdueDays = dayjs(today).diff(dayjs(rev3Due), 'day');
    } else {
      status = 'Rev 3 Pending';
    }
  } else if (rev1Done) {
    currentDueRevision = 2;
    activeDueDate = rev2Due;
    if (rev2Due && dayjs(rev2Due).isSame(dayjs(today), 'day')) {
      status = 'Rev 2 Due';
    } else if (rev2Due && dayjs(rev2Due).isBefore(dayjs(today), 'day')) {
      status = 'Rev 2 Due';
      isOverdue = true;
      overdueDays = dayjs(today).diff(dayjs(rev2Due), 'day');
    } else {
      status = 'Rev 2 Pending';
    }
  } else {
    currentDueRevision = 1;
    activeDueDate = rev1Due;
    if (rev1Due && dayjs(rev1Due).isSame(dayjs(today), 'day')) {
      status = 'Rev 1 Due';
    } else if (rev1Due && dayjs(rev1Due).isBefore(dayjs(today), 'day')) {
      status = 'Rev 1 Due';
      isOverdue = true;
      overdueDays = dayjs(today).diff(dayjs(rev1Due), 'day');
    } else {
      status = 'Rev 1 Pending';
    }
  }

  // Calculate completed revisions count (0, 1, 2, or 3)
  const completedCount = (rev1Done ? 1 : 0) + (rev2Done ? 1 : 0) + (rev3Done ? 1 : 0);
  const progressPercent = Math.round((completedCount / 3) * 100);

  return {
    ...question,
    rev1Due,
    rev2Due,
    rev3Due,
    status,
    isOverdue,
    overdueDays,
    currentDueRevision,
    activeDueDate,
    completedCount,
    progressPercent
  };
};
