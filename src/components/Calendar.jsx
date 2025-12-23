import React, { useMemo, useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isToday } from 'date-fns';

// Calendar overview: shows all tasks per day (habits + tasks)
export const CalendarView = ({ completions, habits, tasks = [], onDateClick, categories }) => {
  const now = new Date();
  const startDate = startOfMonth(now);
  const endDate = endOfMonth(now);
  const monthDays = eachDayOfInterval({ start: startDate, end: endDate });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const firstDayOfWeek = getDay(startDate);

  const calendarGrid = Array(firstDayOfWeek).fill(null);
  const days = [...calendarGrid, ...monthDays];

  const getDayData = (date) => {
    if (!date) return { habits: [], tasks: [], stats: { done: 0, total: habits.filter(h => h.isActive).length } };
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayCompletions = completions.filter((c) => c.date === dateStr);
    const dayTasks = tasks.filter((t) => t.dueDate === dateStr);
    const done = dayCompletions.filter((c) => c.completed).length;
    const activeHabits = habits.filter(h => h.isActive);
    return {
      habits: dayCompletions,
      tasks: dayTasks,
      stats: { done, total: activeHabits.length },
    };
  };

  const getCellBg = (dayData, date) => {
    if (!date) return '';
    const completionRate = dayData.stats.total > 0 ? dayData.stats.done / dayData.stats.total : 0;
    
    if (completionRate === 1) return '#ECFDF5'; // Full completion - light green
    if (completionRate > 0) return '#FFFBEB'; // Partial - light amber  
    return '#F1F5F9'; // No habits done - neutral gray
  };

  return (
    <div className="glass-effect p-6 max-w-[1100px] mx-auto">
      <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        📅 {format(now, 'MMMM yyyy')} Calendar
      </h3>

      {/* Week Day Headers */}
      <div className="grid grid-cols-7 gap-3 mb-3">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center font-semibold text-sm py-2 text-gray-600 dark:text-gray-400"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days - Redesigned cells */}
      <div className="grid grid-cols-7 gap-3">
        {days.map((date, idx) => {
          const dayData = getDayData(date);
          const cellBg = getCellBg(dayData, date);
          const isTodayDate = date && isToday(date);

          return (
            <button
              key={idx}
              onClick={() => date && onDateClick?.(date)}
              className={`rounded-xl p-3 text-left transition-all hover:shadow-lg min-h-[100px] relative ${
                date ? 'hover:scale-105' : ''
              } ${isTodayDate ? 'ring-2' : ''}`}
              style={{ 
                background: date ? cellBg : 'transparent',
                ringColor: isTodayDate ? '#5B5AF7' : 'transparent'
              }}
              disabled={!date}
              title={date ? `${dayData.stats.done}/${dayData.stats.total} habits completed` : ''}
            >
              {date && (
                <div>
                  {/* Top Row: Date (left) + Completion Ratio (right) */}
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-bold ${isTodayDate ? 'text-white px-2 py-0.5 rounded-full bg-indigo-600' : 'text-gray-900 dark:text-white'}`}
                    >
                      {format(date, 'd')}
                    </span>
                    {/* Completion Ratio as text */}
                    {dayData.stats.total > 0 && (
                      <span className={`text-xs font-semibold ${dayData.stats.done === dayData.stats.total ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'}`}>
                        {dayData.stats.done}/{dayData.stats.total}
                      </span>
                    )}
                  </div>

                  {/* Habit Indicator Dots at bottom */}
                  <div className="absolute bottom-2 left-2 right-2 flex gap-1.5 flex-wrap">
                    {dayData.habits.slice(0, 4).map((completion, i) => {
                      const habit = habits.find(h => h.id === completion.habitId);
                      const category = categories?.find(c => c.id === habit?.category);
                      return (
                        <div 
                          key={`h-${i}`}
                          className="w-2 h-2 rounded-full"
                          style={{ 
                            background: completion.completed ? (category?.color || '#22C55E') : '#CBD5E1'
                          }}
                          title={habit?.name || 'Habit'}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
