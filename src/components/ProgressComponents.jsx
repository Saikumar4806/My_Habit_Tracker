import React, { useState } from 'react';
import { format } from 'date-fns';

export const ProgressBar = ({ completed, target, unit, percentage = false }) => {
  const progress = percentage
    ? completed
    : target > 0
    ? (completed / target) * 100
    : 0;

  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium">Today's Progress</span>
        <span className="text-gray-600 dark:text-gray-400">
          {percentage ? `${Math.round(completed)}%` : `${completed}/${target} ${unit}`}
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  );
};

export const StreakBadge = ({ streak, longestStreak }) => {
  const getBadgeInfo = () => {
    if (streak >= 30) return { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100', text: '🏆 30 Day Champion' };
    if (streak >= 14) return { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100', text: '⚡ 2 Week Warrior' };
    if (streak >= 7) return { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100', text: '🌟 1 Week Wonder' };
    return null;
  };

  const badge = getBadgeInfo();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-2xl">🔥 {streak}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Current Streak</div>
        </div>
        <div>
          <div className="text-2xl">🏅 {longestStreak}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Best Streak</div>
        </div>
      </div>
      {badge && (
        <div className={`text-center py-2 rounded-lg text-sm font-semibold ${badge.color}`}>
          {badge.text}
        </div>
      )}
    </div>
  );
};

export const QuickStats = ({ habit, completions, categories }) => {
  const categoryInfo = categories.find((c) => c.id === habit.category);
  const thisMonth = completions
    .filter((c) => c.habitId === habit.id && new Date(c.date).getMonth() === new Date().getMonth())
    .filter((c) => c.completed).length;
  const thisWeek = completions
    .filter((c) => {
      const cDate = new Date(c.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return c.habitId === habit.id && cDate >= weekAgo && c.completed;
    }).length;

  return (
    <div className="glass-effect p-4 rounded-xl space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600 dark:text-gray-400">This Week</span>
        <span className="font-bold">{thisWeek}/7</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600 dark:text-gray-400">This Month</span>
        <span className="font-bold">{thisMonth}/{new Date().getDate()}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600 dark:text-gray-400">Category</span>
        <span className="font-bold">{categoryInfo?.name}</span>
      </div>
    </div>
  );
};
