import React from 'react';
import { format, isToday, isPast } from 'date-fns';
import { calculateStreak, calculateLongestStreak, getTodayStatus } from '../utils/habits';
import { StreakBadge } from './ProgressComponents';
import { CompletionStats, MonthlyOverview } from './Charts';
import { TrendingUp, CheckCircle2, Clock, SkipForward, Target } from 'lucide-react';

export const DashboardView = ({
  habits,
  completions,
  tasks = [],
  categories,
}) => {
  const activeHabits = habits.filter((h) => h.isActive);
  const today = new Date().toISOString().split('T')[0];
  
  // Today's habits categorization
  const todayHabits = activeHabits.map((habit) => {
    const status = getTodayStatus(completions, habit.id);
    return { ...habit, todayStatus: status };
  });
  
  const doneToday = todayHabits.filter((h) => h.todayStatus?.completed);
  const notDoneToday = todayHabits.filter((h) => !h.todayStatus || (!h.todayStatus.completed && !h.todayStatus.skipped));
  const skippedToday = todayHabits.filter((h) => h.todayStatus?.skipped);
  
  // Calculate habit score (completion rate for active habits)
  const habitScore = activeHabits.length > 0
    ? Math.round((doneToday.length / activeHabits.length) * 100)
    : 0;
  
  const todayCompletions = completions.filter(
    (c) => c.date === today && c.completed
  ).length;

  const todayTasks = tasks.filter((t) => isToday(new Date(t.dueDate || t.date)));
  const tasksDone = todayTasks.filter((t) => t.status === 'done');
  const tasksPending = todayTasks.filter((t) => t.status === 'pending');
  const tasksShifted = todayTasks.filter((t) => t.status === 'shifted');
  const tasksOverdue = tasks.filter(
    (t) => t.status === 'pending' && isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate))
  );

  const motivationalMessages = [
    "Keep going! You're building great habits! 🌟",
    "Consistency is key to success! 💪",
    "Every day is a chance to improve! 🚀",
    "You're doing amazing! Keep it up! ✨",
    "Small steps lead to big changes! 🎯"
  ];

  const getMessage = () => {
    if (habitScore >= 80) return "Outstanding work today! 🏆";
    if (habitScore >= 60) return "Great progress! Keep going! 🌟";
    if (habitScore >= 40) return "You're on the right track! 💪";
    return motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
      </div>

      {/* Hero Card */}
      <div className="glass-effect p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-400/20 to-indigo-400/20 rounded-full blur-3xl" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#EEF0FF' }}>
                <Target size={24} style={{ color: '#5B5AF7' }} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Your Habit Score</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{getMessage()}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-8">
            {/* Circular Progress */}
            <div className="relative w-32 h-32">
              <svg className="transform -rotate-90 w-32 h-32">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#E5E7EB"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#5B5AF7"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - habitScore / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold" style={{ color: '#5B5AF7' }}>{habitScore}%</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Complete</div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{doneToday.length}/{activeHabits.length}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Habits completed today</div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards - 4 columns */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard 
          label="Pending Habits" 
          value={notDoneToday.length}
          icon={<Clock size={20} />}
          color="#F59E0B"
          bgColor="#FEF3C7"
          subtitle="skipped"
          subtitleValue={skippedToday.length}
        />
        <KPICard 
          label="Today's Tasks" 
          value={todayTasks.length}
          icon={<Target size={20} />}
          color="#3B82F6"
          bgColor="#DBEAFE"
          subtitle="pending"
          subtitleValue={tasksPending.length}
        />
        <KPICard 
          label="Shifted Tasks" 
          value={tasksShifted.length}
          icon={<SkipForward size={20} />}
          color="#8B5CF6"
          bgColor="#EDE9FE"
          subtitle="overdue"
          subtitleValue={tasksOverdue.length}
        />
        <KPICard 
          label="Completions Today" 
          value={todayCompletions}
          icon={<CheckCircle2 size={20} />}
          color="#22C55E"
          bgColor="#D1FAE5"
          subtitle="Great momentum!"
          subtitleValue=""
        />
      </div>

      {/* Main Content Row - Today's Habits (65%) & Tasks (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2 glass-effect p-6">
          <h3 className="text-xl font-bold mb-4">Today's Habits</h3>
          <div className="grid grid-cols-3 gap-4">
            <StatusColumn title="✅ Done" color="#22C55E" items={doneToday} categories={categories} />
            <StatusColumn title="⏳ Pending" color="#F59E0B" items={notDoneToday} categories={categories} />
            <StatusColumn title="⏭️ Skipped" color="#64748B" items={skippedToday} categories={categories} />
          </div>
        </section>

        <section className="glass-effect p-6">
          <h3 className="text-xl font-bold mb-4">Today's Tasks</h3>
          <div className="space-y-3">
            <TaskList label="Pending" color="#F59E0B" items={tasksPending} />
            <TaskList label="Done" color="#22C55E" items={tasksDone} />
            <TaskList label="Shifted" color="#3B82F6" items={tasksShifted} />
          </div>
        </section>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
        <div className="glass-effect p-6">
          <h3 className="text-lg font-bold mb-4">Monthly Overview</h3>
          <MonthlyOverview completions={completions} habits={habits} />
        </div>
      </div>
    </div>
  );
};

// KPI Card Component
const KPICard = ({ label, value, icon, color, bgColor, subtitle, subtitleValue }) => (
  <div className="glass-effect p-5">
    <div className="flex items-center gap-3 mb-2">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bgColor }}>
        <div style={{ color }}>{icon}</div>
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-gray-700 dark:text-gray-200">{label}</span>
          <span className="text-3xl font-extrabold" style={{ color }}>{value}</span>
        </div>
      </div>
    </div>
    <div className="ml-[52px]">
      <div className="flex items-baseline gap-2">
        <span className="text-lg font-bold text-gray-700 dark:text-gray-200">{subtitle}</span>
        <span className="text-3xl font-extrabold" style={{ color }}>{subtitleValue}</span>
      </div>
    </div>
  </div>
);

const StatusColumn = ({ title, color, items, categories }) => (
  <div>
    <h4 className="text-sm font-semibold mb-3" style={{ color }}>{title}</h4>
    <div className="space-y-2">
      {items.map((habit) => {
        const cat = categories.find((c) => c.id === habit.category);
        return (
          <div key={habit.id} className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-xl flex items-center gap-2 border border-gray-100">
            <span className="text-lg">{cat?.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{habit.name}</div>
              {habit.targetTime > 0 && <div className="text-xs" style={{ color: '#94A3B8' }}>⏱️ {habit.targetTime}m</div>}
            </div>
          </div>
        );
      })}
      {items.length === 0 && (
        <div className="text-sm text-center py-6" style={{ color: '#CBD5E1' }}>Nothing here yet</div>
      )}
    </div>
    <div className="mt-2 text-xs font-semibold" style={{ color: '#94A3B8' }}>
      {items.length} {items.length === 1 ? 'habit' : 'habits'}
    </div>
  </div>
);

const TaskList = ({ label, color, items }) => (
  <div className="border-2 rounded-xl p-3" style={{ borderColor: '#E5E7EB' }}>
    <div className="text-sm font-semibold mb-2 flex items-center justify-between">
      <span style={{ color }}>{label}</span>
      <span className="text-xs" style={{ color: '#94A3B8' }}>({items.length})</span>
    </div>
    <div className="space-y-1.5">
      {items.slice(0, 3).map((t) => (
        <div key={t.id} className="text-xs p-2 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-between">
          <span className="font-medium truncate flex-1">{t.title}</span>
          <span className="text-[10px] ml-2" style={{ color: '#94A3B8' }}>{format(new Date(t.dueDate), 'MMM d')}</span>
        </div>
      ))}
      {items.length === 0 && <div className="text-xs text-center py-2" style={{ color: '#CBD5E1' }}>None</div>}
      {items.length > 3 && (
        <div className="text-xs text-center pt-1" style={{ color: '#64748B' }}>+{items.length - 3} more</div>
      )}
    </div>
  </div>
);
