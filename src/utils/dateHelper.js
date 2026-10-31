import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime.js';

dayjs.extend(relativeTime);

export const formatDate = (date) => {
  if (!date) return '-';
  return dayjs(date).format('DD MMM YYYY');
};

export const formatShortDate = (date) => {
  if (!date) return '-';
  return dayjs(date).format('DD MMM');
};

export const getTodayString = () => {
  return dayjs().format('YYYY-MM-DD');
};

export const getDaysDiff = (dateA, dateB = dayjs()) => {
  if (!dateA) return 0;
  return dayjs(dateA).diff(dayjs(dateB), 'day');
};

export const isPast = (date) => {
  if (!date) return false;
  return dayjs(date).isBefore(dayjs(), 'day');
};

export const isToday = (date) => {
  if (!date) return false;
  return dayjs(date).isSame(dayjs(), 'day');
};

export const addDays = (date, days) => {
  return dayjs(date).add(days, 'day').format('YYYY-MM-DD');
};
