import React, { useMemo, useState } from 'react';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, startOfMonth, endOfMonth } from 'date-fns';

const formatReminder = (timeStr) => {
  if (!timeStr) return '';
  return timeStr;
};

export const HabitTable = ({ habits, completions, onToggle }) => {
  const [rangeType, setRangeType] = useState('week'); // 'week' | 'month'

  const dates = useMemo(() => {
    const now = new Date();
    if (rangeType === 'month') {
      const start = startOfMonth(now);
      const end = endOfMonth(now);
      return eachDayOfInterval({ start, end });
    }
    const start = startOfWeek(now, { weekStartsOn: 0 });
    const end = endOfWeek(now, { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [rangeType]);

  const isCompleted = (habitId, date) => {
    const key = format(date, 'yyyy-MM-dd');
    const c = completions.find((x) => x.habitId === habitId && x.date === key);
    return c?.completed || false;
  };

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold">Habits Table</h3>
        <div className="flex gap-2">
          <button
            className={`px-3 py-1 rounded ${rangeType === 'week' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            onClick={() => setRangeType('week')}
          >
            This Week
          </button>
          <button
            className={`px-3 py-1 rounded ${rangeType === 'month' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            onClick={() => setRangeType('month')}
          >
            This Month
          </button>
        </div>
      </div>

      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-2 sticky left-0 bg-white dark:bg-gray-900 z-10">Habit</th>
              {dates.map((d) => (
                <th key={d.toISOString()} className="p-2 text-center whitespace-nowrap">
                  <div className="font-medium">{format(d, 'EEE')}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">{format(d, 'MM/dd')}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => (
              <tr key={habit.id} className="border-t border-gray-200 dark:border-gray-700">
                <td className="p-2 sticky left-0 bg-white dark:bg-gray-900 z-10">
                  <div className="font-semibold flex items-center gap-2">
                    <span>{habit.name}</span>
                    {habit.reminderTime && (
                      <span className="text-xs text-indigo-600 dark:text-indigo-300">- {formatReminder(habit.reminderTime)}</span>
                    )}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 capitalize flex items-center gap-2">
                    <span>{habit.category}</span>
                    {habit.targetTime > 0 && (
                      <span className="text-[11px] text-indigo-600 dark:text-indigo-300">⏱️ {habit.targetTime}m</span>
                    )}
                  </div>
                </td>
                {dates.map((d) => {
                  const completed = isCompleted(habit.id, d);
                  const dateStr = format(d, 'yyyy-MM-dd');
                  return (
                    <td key={dateStr} className="p-2 text-center">
                      <button
                        onClick={() => onToggle(habit.id, dateStr)}
                        className={`w-8 h-8 rounded-full inline-flex items-center justify-center ${
                          completed ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700'
                        }`}
                        title={completed ? 'Completed' : 'Mark done'}
                      >
                        {completed ? '✓' : ''}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
