import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { format, startOfMonth, eachDayOfInterval, endOfMonth } from 'date-fns';

export const CompletionChart = ({ completions, habitId, title = 'Weekly Progress' }) => {
  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - 6);

  const data = eachDayOfInterval({ start: startDate, end: endDate }).map((date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    if (!habitId) {
      const dayCount = completions.filter((c) => c.date === dateStr && c.completed).length;
      return { date: format(date, 'EEE'), completed: dayCount, full_date: dateStr };
    }
    const completion = completions.find(
      (c) => c.habitId === habitId && c.date === dateStr
    );
    return {
      date: format(date, 'EEE'),
      completed: completion?.completed ? 1 : 0,
      full_date: dateStr,
    };
  });

  return (
    <div className="glass-effect p-6 rounded-xl">
      <h3 className="text-lg font-bold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="completed"
            fill="#10b981"
            radius={[8, 8, 0, 0]}
            name="Completed"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const MonthlyOverview = ({ completions, habits }) => {
  if (habits.length === 0) {
    return (
      <div className="glass-effect p-6 rounded-xl text-center text-gray-500">
        No habits yet. Create your first habit to see analytics.
      </div>
    );
  }

  const startDate = startOfMonth(new Date());
  const endDate = endOfMonth(new Date());

  const data = eachDayOfInterval({ start: startDate, end: endDate }).map((date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayCompletions = completions.filter(
      (c) => c.date === dateStr && c.completed
    ).length;
    return {
      date: format(date, 'd'),
      completed: dayCompletions,
      full_date: dateStr,
    };
  });

  return (
    <div className="glass-effect p-6 rounded-xl">
      <h3 className="text-lg font-bold mb-4">Monthly Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="completed"
            stroke="#6366f1"
            strokeWidth={2}
            name="Daily Completions"
            dot={{ fill: '#6366f1', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const HabitCompletionDistribution = ({ completions, habits }) => {
  const data = habits.map((habit) => {
    const completed = completions.filter(
      (c) => c.habitId === habit.id && c.completed
    ).length;
    return {
      name: habit.name,
      value: completed,
    };
  });

  const COLORS = [
    '#6366f1',
    '#8b5cf6',
    '#ec4899',
    '#f59e0b',
    '#10b981',
    '#3b82f6',
  ];

  return (
    <div className="glass-effect p-6 rounded-xl">
      <h3 className="text-lg font-bold mb-4">Habit Completion Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CompletionStats = ({ completions, habits }) => {
  const total = completions.length;
  const completed = completions.filter((c) => c.completed).length;
  const missed = completions.filter((c) => !c.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="glass-effect p-4 rounded-xl text-center">
        <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
          {total}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Total Days</div>
      </div>
      <div className="glass-effect p-4 rounded-xl text-center">
        <div className="text-3xl font-bold text-green-600 dark:text-green-400">
          {completed}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
      </div>
      <div className="glass-effect p-4 rounded-xl text-center">
        <div className="text-3xl font-bold text-red-600 dark:text-red-400">
          {missed}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Missed</div>
      </div>
      <div className="glass-effect p-4 rounded-xl text-center">
        <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
          {percentage}%
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
      </div>
    </div>
  );
};
