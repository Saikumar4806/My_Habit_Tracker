import { useState, useCallback, useEffect } from 'react';
import { storage } from '../utils/storage';
import { format } from 'date-fns';

const CATEGORIES = [
  { id: 'health', name: 'Health', color: '#10b981', icon: '❤️' },
  { id: 'fitness', name: 'Fitness', color: '#f59e0b', icon: '💪' },
  { id: 'study', name: 'Study', color: '#3b82f6', icon: '📚' },
  { id: 'work', name: 'Work', color: '#6366f1', icon: '💼' },
  { id: 'personal', name: 'Personal', color: '#8b5cf6', icon: '🎯' },
  { id: 'hobbies', name: 'Hobbies', color: '#ec4899', icon: '🎮' },
];

export const useHabitTracker = () => {
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState([]);
  const [notes, setNotes] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [settings, setSettings] = useState({
    darkMode: false,
    hideCompleted: false,
    fontSize: 'medium',
  });
  const [loading, setLoading] = useState(true);

  // Load data from storage
  useEffect(() => {
    const savedData = storage.load();
    if (savedData) {
      setHabits(savedData.habits || []);
      setCompletions(savedData.completions || []);
      setNotes(savedData.notes || []);
      setTasks(savedData.tasks || []);
      setSettings(savedData.settings || settings);
    }
    setLoading(false);
  }, []);

  // Save data to storage whenever it changes
  useEffect(() => {
    if (!loading) {
      storage.save({ habits, completions, notes, tasks, settings });
    }
  }, [habits, completions, notes, tasks, settings, loading]);

  // Create a new habit
  const addHabit = useCallback(
    (habitData) => {
      const newHabit = {
        id: Date.now().toString(),
        ...habitData,
        createdAt: format(new Date(), 'yyyy-MM-dd'),
        isActive: true,
      };
      setHabits((prev) => [newHabit, ...prev]);
      return newHabit;
    },
    []
  );

  // Edit habit
  const editHabit = useCallback((habitId, updates) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === habitId ? { ...habit, ...updates } : habit
      )
    );
  }, []);

  // Delete habit
  const deleteHabit = useCallback((habitId) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    setCompletions((prev) => prev.filter((c) => c.habitId !== habitId));
    setNotes((prev) => prev.filter((n) => n.habitId !== habitId));
  }, []);

  // Pause/resume habit
  const toggleHabitStatus = useCallback((habitId) => {
    editHabit(habitId, { isActive: !habits.find((h) => h.id === habitId)?.isActive });
  }, [habits, editHabit]);

  // Reorder habits
  const reorderHabits = useCallback((newOrder) => {
    setHabits(newOrder);
  }, []);

  // Mark habit as completed
  const markCompleted = useCallback((habitId, date = format(new Date(), 'yyyy-MM-dd'), value = 1) => {
    setCompletions((prev) => {
      const existing = prev.find((c) => c.habitId === habitId && c.date === date);
      if (existing) {
        return prev.map((c) =>
          c.habitId === habitId && c.date === date
            ? { ...c, completed: true, value }
            : c
        );
      }
      return [
        ...prev,
        {
          id: Date.now().toString(),
          habitId,
          date,
          completed: true,
          value,
          timestamp: new Date().toISOString(),
        },
      ];
    });
  }, []);

  // Mark habit as missed
  const markMissed = useCallback((habitId, date = format(new Date(), 'yyyy-MM-dd')) => {
    setCompletions((prev) => {
      const existing = prev.find((c) => c.habitId === habitId && c.date === date);
      if (existing) {
        return prev.map((c) =>
          c.habitId === habitId && c.date === date
            ? { ...c, completed: false }
            : c
        );
      }
      return [
        ...prev,
        {
          id: Date.now().toString(),
          habitId,
          date,
          completed: false,
          timestamp: new Date().toISOString(),
        },
      ];
    });
  }, []);

  // Undo completion
  const undoCompletion = useCallback((habitId, date) => {
    setCompletions((prev) =>
      prev.filter((c) => !(c.habitId === habitId && c.date === date))
    );
  }, []);

  // Skip day (doesn't count as failure)
  const skipDay = useCallback((habitId, date) => {
    setCompletions((prev) =>
      prev.map((c) =>
        c.habitId === habitId && c.date === date ? { ...c, skipped: true } : c
      )
    );
  }, []);

  // Add note / journal entry
  const addNote = useCallback((habitId, date, text, mood = null, tags = '') => {
    setNotes((prev) => {
      const existing = prev.find((n) => n.habitId === habitId && n.date === date);
      if (existing) {
        return prev.map((n) =>
          n.habitId === habitId && n.date === date
            ? { ...n, text, mood, tags, timestamp: new Date().toISOString() }
            : n
        );
      }
      return [
        ...prev,
        {
          id: Date.now().toString(),
          habitId,
          date,
          text,
          mood,
          tags,
          timestamp: new Date().toISOString(),
        },
      ];
    });
  }, []);

  // Update settings
  const updateSettings = useCallback((newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  // Task operations
  const addTask = useCallback((taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      createdAt: new Date().toISOString(),
      status: 'pending', // pending, done, shifted
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const editTask = useCallback((taskId, updates) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, ...updates } : task))
    );
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const toggleTaskStatus = useCallback((taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }, []);

  return {
    habits,
    completions,
    notes,
    tasks,
    settings,
    loading,
    addHabit,
    editHabit,
    deleteHabit,
    toggleHabitStatus,
    reorderHabits,
    markCompleted,
    markMissed,
    undoCompletion,
    skipDay,
    addNote,
    updateSettings,
    addTask,
    editTask,
    deleteTask,
    toggleTaskStatus,
    categories: CATEGORIES,
  };
};
