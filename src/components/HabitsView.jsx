import React, { useMemo, useState } from 'react';
import { format, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, addDays } from 'date-fns';
import { getTodayStatus, calculateStreak } from '../utils/habits';
import { Flame, MoreVertical, Edit2, Trash2, Pause, Play, CheckCircle2, Circle, Plus } from 'lucide-react';
import { MonthlyOverview } from './Charts';

export const HabitsView = ({
  habits,
  completions,
  settings,
  onToggle,
  onEdit,
  onDelete,
  onTogglePause,
  onAddHabit,
  categories,
}) => {
  const today = new Date();
  const activeHabits = habits.filter((h) => h.isActive);
  const [viewMode, setViewMode] = useState('week'); // 'week' or 'month'
  
  // Get days based on view mode
  const displayDays = useMemo(() => {
    if (viewMode === 'week') {
      // Sunday to Saturday of current week
      const weekStart = startOfWeek(today, { weekStartsOn: 0 }); // 0 = Sunday
      return Array.from({ length: 7 }, (_, i) => {
        const date = addDays(weekStart, i);
        return {
          date,
          dateStr: format(date, 'yyyy-MM-dd'),
          label: format(date, 'EEE'),
          dayNum: format(date, 'd'),
          isToday: format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
        };
      });
    } else {
      // All days of current month
      const monthStart = startOfMonth(today);
      const monthEnd = endOfMonth(today);
      const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
      return days.map(date => ({
        date,
        dateStr: format(date, 'yyyy-MM-dd'),
        label: format(date, 'EEE'),
        dayNum: format(date, 'd'),
        isToday: format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
      }));
    }
  }, [today, viewMode]);

  // Calculate summary stats
  const totalHabits = activeHabits.length;
  const todayCompletions = completions.filter(
    c => c.date === format(today, 'yyyy-MM-dd') && c.completed
  ).length;
  const avgCompletion = totalHabits > 0 
    ? Math.round((todayCompletions / totalHabits) * 100) 
    : 0;
  const bestStreak = Math.max(...activeHabits.map(h => calculateStreak(completions, h.id)), 0);
  const missedToday = totalHabits - todayCompletions;

  const getDayStatus = (habitId, dateStr) => {
    const completion = completions.find(c => c.habitId === habitId && c.date === dateStr);
    if (!completion) return null;
    if (completion.completed) return 'done';
    if (completion.skipped) return 'skipped';
    return 'missed';
  };

  return (
    <div className="space-y-6">
      {/* Page Header with View Toggle and New Habit Button */}
      <div className="page-header flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Habits</h1>
          <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">
            Track and manage your habits with precision
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setViewMode('week')}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
                viewMode === 'week'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
                viewMode === 'month'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Month
            </button>
          </div>
          {/* New Habit Button */}
          <button
            onClick={onAddHabit}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={18} /> New Habit
          </button>
        </div>
      </div>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        <div className="glass-effect p-4 text-center">
          <div className="text-3xl font-bold" style={{ color: '#5B5AF7' }}>{totalHabits}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Total Habits</div>
        </div>
        <div className="glass-effect p-4 text-center">
          <div className="text-3xl font-bold" style={{ color: '#22C55E' }}>{avgCompletion}%</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Avg Completion</div>
        </div>
        <div className="glass-effect p-4 text-center">
          <div className="text-3xl font-bold" style={{ color: '#F59E0B' }}>{bestStreak}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Best Streak</div>
        </div>
        <div className="glass-effect p-4 text-center">
          <div className="text-3xl font-bold" style={{ color: '#EF4444' }}>{missedToday}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Missed Today</div>
        </div>
      </div>

      {/* Main Content: Table (70%) + Analytics (30%) */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        {/* Habit Tracker Table */}
        <div className="lg:col-span-10 glass-effect p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            Habit Tracker - {viewMode === 'week' ? 'This Week' : format(today, 'MMMM yyyy')}
          </h2>
          
          <div className={`overflow-x-auto ${viewMode === 'month' ? 'max-w-full' : ''}`}>
            <table className={`w-full ${viewMode === 'month' ? 'min-w-max' : ''}`}>
              <thead className="sticky top-0 z-10 bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 dark:text-gray-300 sticky left-0 bg-gray-100 dark:bg-gray-800 z-20">Habit</th>
                  <th className="text-center py-3 px-3 font-semibold text-sm text-gray-600 dark:text-gray-300">Frequency</th>
                  <th className="text-center py-3 px-3 font-semibold text-sm text-gray-600 dark:text-gray-300">Streak</th>
                  {displayDays.map(day => (
                    <th 
                      key={day.dateStr} 
                      className={`text-center py-3 px-2 font-semibold text-xs ${day.isToday ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-300'}`}
                    >
                      {day.label}
                      <div className="text-[10px] font-normal">{day.dayNum}</div>
                    </th>
                  ))}
                  <th className="text-center py-3 px-4 font-semibold text-sm text-gray-600 dark:text-gray-300">Today</th>
                  <th className="text-center py-3 px-3 font-semibold text-sm text-gray-600 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeHabits.length === 0 && (
                  <tr>
                    <td colSpan={12} className="text-center py-12" style={{ color: '#94A3B8' }}>
                      No active habits yet. Create one to get started!
                    </td>
                  </tr>
                )}
                {activeHabits.map((habit, idx) => {
                  const category = categories.find(c => c.id === habit.category);
                  const streak = calculateStreak(completions, habit.id);
                  const todayStatus = getTodayStatus(completions, habit.id);
                  
                  return (
                    <tr 
                      key={habit.id}
                      className={`border-b hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors ${
                        idx % 2 === 0 ? 'bg-transparent' : 'bg-gray-50 dark:bg-gray-800/30'
                      }`}
                      style={{ 
                        borderColor: '#E5E7EB'
                      }}
                    >
                      {/* Habit Name + Category */}
                      <td className={`py-3 px-4 sticky left-0 z-10 ${idx % 2 === 0 ? 'bg-transparent dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800/30'}`}>
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                            style={{ background: `${category?.color}20` }}
                          >
                            {category?.icon}
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium truncate text-gray-900 dark:text-white">{habit.name}</div>
                            <span 
                              className="text-xs px-2 py-0.5 rounded-full"
                              style={{ 
                                background: `${category?.color}20`,
                                color: category?.color 
                              }}
                            >
                              {category?.name}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Frequency */}
                      <td className="py-3 px-3 text-center">
                        <span className="text-sm capitalize text-gray-600 dark:text-gray-400">{habit.frequency}</span>
                      </td>

                      {/* Streak */}
                      <td className="py-3 px-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Flame size={16} style={{ color: streak >= 7 ? '#F59E0B' : '#94A3B8' }} />
                          <span className={`font-bold text-sm ${streak >= 7 ? 'text-amber-500' : 'text-gray-600 dark:text-gray-400'}`}>
                            {streak}
                          </span>
                        </div>
                      </td>

                      {/* Day Columns - Week or Month View */}
                      {displayDays.map(day => {
                        const status = getDayStatus(habit.id, day.dateStr);
                        return (
                          <td key={day.dateStr} className="py-3 px-2 text-center">
                            <div className="flex justify-center">
                              <div 
                                className="w-6 h-6 rounded-full flex items-center justify-center"
                                style={{ 
                                  background: status === 'done' 
                                    ? '#22C55E' 
                                    : status === 'skipped' 
                                    ? '#F59E0B' 
                                    : status === 'missed'
                                    ? '#EF4444'
                                    : '#E5E7EB'
                                }}
                                title={status || 'Not tracked'}
                              >
                                {status === 'done' && <span className="text-white text-xs">✓</span>}
                                {status === 'skipped' && <span className="text-white text-xs">-</span>}
                              </div>
                            </div>
                          </td>
                        );
                      })}

                      {/* Today Action */}
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => onToggle(habit.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            todayStatus?.completed
                              ? 'bg-green-500 text-white'
                              : 'border-2 text-indigo-600 hover:bg-indigo-50'
                          }`}
                          style={{ 
                            borderColor: todayStatus?.completed ? 'transparent' : '#5B5AF7'
                          }}
                        >
                          {todayStatus?.completed ? 'Done' : 'Mark'}
                        </button>
                      </td>

                      {/* Actions Menu */}
                      <td className="py-3 px-3 text-center">
                        <HabitActionsMenu
                          habit={habit}
                          onEdit={onEdit}
                          onDelete={onDelete}
                          onTogglePause={onTogglePause}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Monthly Overview Graph - Full Width at Bottom */}
      <div className="glass-effect p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">📊 Monthly Overview</h3>
        <MonthlyOverview completions={completions} habits={activeHabits} />
      </div>

    </div>
  );
};

// Habit Actions Menu Component
const HabitActionsMenu = ({ habit, onEdit, onDelete, onTogglePause }) => {
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <MoreVertical size={16} style={{ color: '#64748B' }} />
      </button>

      {showMenu && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
          <div className="absolute right-0 top-8 z-20 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 min-w-[140px]">
            <button
              onClick={() => { onEdit(habit); setShowMenu(false); }}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
            >
              <Edit2 size={14} style={{ color: '#3B82F6' }} />
              Edit
            </button>
            <button
              onClick={() => { onTogglePause(habit.id); setShowMenu(false); }}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
            >
              {habit.isActive ? <Pause size={14} style={{ color: '#F59E0B' }} /> : <Play size={14} style={{ color: '#22C55E' }} />}
              {habit.isActive ? 'Pause' : 'Resume'}
            </button>
            <button
              onClick={() => { onDelete(habit.id); setShowMenu(false); }}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-red-600"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};
