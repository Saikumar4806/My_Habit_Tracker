import React, { useState } from 'react';
import { format } from 'date-fns';
import { Edit2, Trash2, Pause, Play, CheckCircle2, Circle, MoreVertical, Flame } from 'lucide-react';
import { calculateStreak } from '../utils/habits';

export const HabitCard = ({
  habit,
  completions,
  isToday,
  onToggle,
  onEdit,
  onDelete,
  onTogglePause,
  categories,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const categoryInfo = categories.find((c) => c.id === habit.category);
  const streak = calculateStreak(completions, habit.id);

  return (
    <div className="glass-effect hover:shadow-xl transition-all duration-300 relative group">
      {/* Card Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: `${categoryInfo?.color}20` }}
          >
            {categoryInfo?.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold truncate">{habit.name}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span 
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ 
                  background: `${categoryInfo?.color}20`,
                  color: categoryInfo?.color 
                }}
              >
                {categoryInfo?.name || habit.category}
              </span>
              {habit.targetTime > 0 && (
                <span className="text-xs" style={{ color: '#64748B' }}>⏱️ {habit.targetTime}min</span>
              )}
            </div>
          </div>
        </div>

        {/* 3-dot Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <MoreVertical size={18} style={{ color: '#64748B' }} />
          </button>
          
          {showMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-10 z-20 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 min-w-[160px]">
                <button
                  onClick={() => { onEdit(habit); setShowMenu(false); }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <Edit2 size={16} style={{ color: '#3B82F6' }} />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => { onTogglePause(habit.id); setShowMenu(false); }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  {habit.isActive ? <Pause size={16} style={{ color: '#F59E0B' }} /> : <Play size={16} style={{ color: '#22C55E' }} />}
                  <span>{habit.isActive ? 'Pause' : 'Resume'}</span>
                </button>
                <button
                  onClick={() => { onDelete(habit.id); setShowMenu(false); }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <Trash2 size={16} style={{ color: '#EF4444' }} />
                  <span>Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Streak and Frequency */}
      <div className="flex items-center gap-3 mb-4">
        <div 
          className="flex-1 p-3 rounded-xl"
          style={{ background: '#FEF3C7' }}
        >
          <div className="flex items-center gap-2">
            <Flame size={18} style={{ color: '#F59E0B' }} />
            <div>
              <div className="text-xl font-bold" style={{ color: '#F59E0B' }}>{streak}</div>
              <div className="text-xs" style={{ color: '#92400E' }}>Day Streak</div>
            </div>
          </div>
        </div>
        <div 
          className="flex-1 p-3 rounded-xl"
          style={{ background: '#EEF0FF' }}
        >
          <div className="text-sm font-medium capitalize" style={{ color: '#5B5AF7' }}>{habit.frequency}</div>
          <div className="text-xs" style={{ color: '#64748B' }}>Frequency</div>
        </div>
      </div>

      {!habit.isActive && (
        <div className="mb-4 px-3 py-2 rounded-lg" style={{ background: '#FEF3C7' }}>
          <span className="text-sm font-medium" style={{ color: '#F59E0B' }}>⏸️ Paused</span>
        </div>
      )}

      {/* Primary CTA Button */}
      {habit.isActive && (
        <button
          onClick={() => onToggle(habit.id)}
          className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
            isToday?.completed
              ? 'btn-success'
              : 'btn-outline'
          }`}
        >
          {isToday?.completed ? (
            <>
              <CheckCircle2 size={20} /> Completed Today
            </>
          ) : (
            <>
              <Circle size={20} /> Mark Done
            </>
          )}
        </button>
      )}
    </div>
  );
};
