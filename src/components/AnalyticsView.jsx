import React, { useState } from 'react';
import {
  CompletionChart,
  MonthlyOverview,
  CompletionStats,
} from './Charts';

export const AnalyticsView = ({ habits, completions }) => {
  const [selectedHabitId, setSelectedHabitId] = useState(
    habits.length > 0 ? habits[0].id : null
  );

  const activeHabits = habits.filter((h) => h.isActive);

  if (activeHabits.length === 0) {
    return (
      <div className="glass-effect p-12 rounded-2xl text-center">
        <div className="text-5xl mb-4">📊</div>
        <h3 className="text-2xl font-bold mb-2">No data yet</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Create and complete some habits to see analytics
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Overall Stats */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Overall Statistics</h2>
        <CompletionStats completions={completions} habits={habits} />
      </section>

      {/* Habit Selector */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Habit Details</h2>
        <div className="flex flex-wrap gap-2 mb-6">
          {activeHabits.map((habit) => (
            <button
              key={habit.id}
              onClick={() => setSelectedHabitId(habit.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedHabitId === habit.id
                  ? 'bg-indigo-600 text-white'
                  : 'glass-effect hover:bg-indigo-50 dark:hover:bg-indigo-900'
              }`}
            >
              {habit.name}
            </button>
          ))}
        </div>

        {selectedHabitId && (
          <div className="grid grid-cols-1 gap-4">
            <CompletionChart
              completions={completions}
              habitId={selectedHabitId}
              title="Weekly Progress"
            />
          </div>
        )}
      </section>

      {/* Monthly Overview */}
      <section>
        <MonthlyOverview completions={completions} habits={habits} />
      </section>
    </div>
  );
};
