import React, { useState } from 'react';
import { CalendarView } from './Calendar';
import { format } from 'date-fns';
import { X, CheckCircle2, Circle, MinusCircle } from 'lucide-react';

export const CalendarViewPage = ({ habits, completions, tasks = [], onToggle, categories }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  if (habits.length === 0) {
    return (
      <div className="glass-effect p-12 rounded-2xl text-center">
        <div className="text-5xl mb-4">📅</div>
        <h3 className="text-2xl font-bold mb-2">No habits yet</h3>
        <p className="text-gray-600 dark:text-gray-400">Create a habit to see the calendar overview</p>
      </div>
    );
  }

  const selectedDateStr = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : null;
  const selectedDayCompletions = selectedDateStr 
    ? completions.filter(c => c.date === selectedDateStr)
    : [];
  const selectedDayTasks = selectedDateStr
    ? tasks.filter(t => t.dueDate === selectedDateStr)
    : [];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calendar</h1>
        <p className="text-sm mt-1" style={{ color: '#64748B' }}>
          Track your progress over time with visual insights
        </p>
      </div>

      <CalendarView
        completions={completions}
        habits={habits}
        tasks={tasks}
        categories={categories}
        onDateClick={(date) => setSelectedDate(date)}
      />

      {/* Selected Day Detail Panel (Below Calendar) */}
      {selectedDate && (
        <div className="glass-effect p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold" style={{ color: '#0F172A' }}>
                {format(selectedDate, 'EEEE, MMMM d, yyyy')}
              </h3>
              <p className="text-sm mt-1" style={{ color: '#64748B' }}>
                {selectedDayCompletions.filter(c => c.completed).length} of {habits.filter(h => h.isActive).length} habits completed
              </p>
            </div>
            <button
              onClick={() => setSelectedDate(null)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X size={20} />
            </button>
          </div>

          {/* Habits List */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold mb-3" style={{ color: '#64748B' }}>HABITS</h4>
            {habits.filter(h => h.isActive).map(habit => {
              const completion = selectedDayCompletions.find(c => c.habitId === habit.id);
              const category = categories.find(c => c.id === habit.category);
              
              return (
                <div 
                  key={habit.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                      style={{ background: `${category?.color}20` }}
                    >
                      {category?.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{habit.name}</div>
                      <div className="text-xs" style={{ color: '#64748B' }}>{category?.name}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {completion?.completed ? (
                      <div className="flex items-center gap-2 text-sm font-medium" style={{ color: '#22C55E' }}>
                        <CheckCircle2 size={18} />
                        Done
                      </div>
                    ) : completion?.skipped ? (
                      <div className="flex items-center gap-2 text-sm font-medium" style={{ color: '#94A3B8' }}>
                        <MinusCircle size={18} />
                        Skipped
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm font-medium" style={{ color: '#EF4444' }}>
                        <Circle size={18} />
                        Missed
                      </div>
                    )}
                    <button
                      onClick={() => onToggle(habit.id, selectedDateStr)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        completion?.completed
                          ? 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                    >
                      {completion?.completed ? 'Undo' : 'Mark Done'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tasks if any */}
          {selectedDayTasks.length > 0 && (
            <div className="mt-6 pt-6 border-t" style={{ borderColor: '#E5E7EB' }}>
              <h4 className="text-sm font-semibold mb-3" style={{ color: '#64748B' }}>TASKS</h4>
              <div className="space-y-2">
                {selectedDayTasks.map(task => (
                  <div key={task.id} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
                    <div className="font-medium">{task.title}</div>
                    {task.description && (
                      <div className="text-sm mt-1" style={{ color: '#64748B' }}>{task.description}</div>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <span 
                        className="text-xs px-2 py-1 rounded-lg"
                        style={{ 
                          background: task.status === 'done' ? '#D1FAE5' : task.status === 'shifted' ? '#DBEAFE' : '#FEF3C7',
                          color: task.status === 'done' ? '#22C55E' : task.status === 'shifted' ? '#3B82F6' : '#F59E0B'
                        }}
                      >
                        {task.status}
                      </span>
                      <span 
                        className="text-xs px-2 py-1 rounded-lg"
                        style={{ 
                          background: task.priority === 'high' ? '#FEE2E2' : task.priority === 'low' ? '#D1FAE5' : '#FEF3C7',
                          color: task.priority === 'high' ? '#EF4444' : task.priority === 'low' ? '#22C55E' : '#F59E0B'
                        }}
                      >
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
