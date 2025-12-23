import { format, isAfter, isBefore, addDays, startOfDay } from 'date-fns';

// Calculate streak for a habit
export const calculateStreak = (completions, habitId) => {
  if (!completions || completions.length === 0) return 0;

  const habitCompletions = completions
    .filter((c) => c.habitId === habitId && c.completed)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (habitCompletions.length === 0) return 0;

  let streak = 0;
  let currentDate = startOfDay(new Date());

  for (const completion of habitCompletions) {
    const completionDate = startOfDay(new Date(completion.date));

    if (
      format(completionDate, 'yyyy-MM-dd') ===
      format(currentDate, 'yyyy-MM-dd')
    ) {
      streak++;
      currentDate = addDays(currentDate, -1);
    } else if (isBefore(completionDate, currentDate)) {
      break;
    }
  }

  return streak;
};

// Calculate longest streak
export const calculateLongestStreak = (completions, habitId) => {
  if (!completions || completions.length === 0) return 0;

  const habitCompletions = completions
    .filter((c) => c.habitId === habitId && c.completed)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  if (habitCompletions.length === 0) return 0;

  let longestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < habitCompletions.length; i++) {
    const prevDate = startOfDay(new Date(habitCompletions[i - 1].date));
    const currentDate = startOfDay(new Date(habitCompletions[i].date));

    if (format(addDays(prevDate, 1), 'yyyy-MM-dd') === format(currentDate, 'yyyy-MM-dd')) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return longestStreak;
};

// Get completion data for a date range
export const getCompletionsByDateRange = (
  completions,
  habitId,
  startDate,
  endDate
) => {
  return completions.filter((c) => {
    const cDate = new Date(c.date);
    return (
      c.habitId === habitId &&
      isAfter(cDate, startDate) &&
      isBefore(cDate, addDays(endDate, 1))
    );
  });
};

// Calculate completion percentage
export const calculateCompletionPercentage = (completions, habitId, days = 7) => {
  const endDate = new Date();
  const startDate = addDays(endDate, -days);

  const rangeCompletions = getCompletionsByDateRange(
    completions,
    habitId,
    startDate,
    endDate
  );

  if (rangeCompletions.length === 0) return 0;

  const completed = rangeCompletions.filter((c) => c.completed).length;
  return Math.round((completed / rangeCompletions.length) * 100);
};

// Get completion status for today
export const getTodayStatus = (completions, habitId) => {
  const today = format(new Date(), 'yyyy-MM-dd');
  return completions.find((c) => c.habitId === habitId && c.date === today);
};

// Get completion calendar data for month
export const getMonthCalendarData = (completions, habitId, date = new Date()) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1);

  const calendarData = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = format(new Date(year, month, day), 'yyyy-MM-dd');
    const completion = completions.find(
      (c) => c.habitId === habitId && c.date === dateStr
    );

    calendarData.push({
      date: dateStr,
      day,
      completed: completion?.completed || false,
      value: completion?.value || 0,
    });
  }

  return calendarData;
};

// Get weekly data
export const getWeeklyData = (completions, habitId) => {
  const days = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = addDays(today, -i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const completion = completions.find(
      (c) => c.habitId === habitId && c.date === dateStr
    );

    days.push({
      date: dateStr,
      day: format(date, 'EEE'),
      completed: completion?.completed || false,
      value: completion?.value || 0,
    });
  }

  return days;
};
