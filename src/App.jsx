import React, { useState, useEffect } from 'react';
import { useHabitTracker } from './hooks/useHabitTracker';
import { getTodayStatus } from './utils/habits';
import { format } from 'date-fns';
import { Sidebar } from './components/Sidebar';
import { HabitForm } from './components/HabitForm';
import { HabitsView } from './components/HabitsView';
import { DashboardView } from './components/DashboardView';
import { CalendarViewPage } from './components/CalendarViewPage';
import { JournalView } from './components/JournalView';
import { TasksView } from './components/TasksView';
import { AuthForm } from './components/AuthForm';
import { authService } from './utils/auth';
import './styles/globals.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const user = authService.getCurrentUser();
    setCurrentUser(user);
    setAuthChecked(true);
  }, []);

  const handleLogin = (username, password) => {
    try {
      const user = authService.login(username, password);
      setCurrentUser(user);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleRegister = (username, password) => {
    try {
      const user = authService.register(username, password);
      authService.login(username, password);
      setCurrentUser(user);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
  };

  // Show loading while checking auth
  if (!authChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="text-4xl mb-4">🎯</div>
          <p className="text-lg font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  // Show auth form if not logged in
  if (!currentUser) {
    return <AuthForm onLogin={handleLogin} onRegister={handleRegister} />;
  }

  return <MainApp currentUser={currentUser} onLogout={handleLogout} />;
}

function MainApp({ currentUser, onLogout }) {
  const {
    habits,
    completions,
    notes,
    tasks,
    settings,
    addHabit,
    editHabit,
    deleteHabit,
    toggleHabitStatus,
    markCompleted,
    markMissed,
    addNote,
    addTask,
    editTask,
    deleteTask,
    toggleTaskStatus,
    updateSettings,
    categories,
    loading,
  } = useHabitTracker();

  const [activeView, setActiveView] = useState('dashboard');
  const [showHabitForm, setShowHabitForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="text-4xl mb-4">🎯</div>
          <p className="text-lg font-semibold">Loading your habits...</p>
        </div>
      </div>
    );
  }

  const handleAddHabit = (habitData) => {
    const newHabit = addHabit(habitData);
    setShowHabitForm(false);
    setEditingHabit(null);
  };

  const handleEditHabit = (habitData) => {
    editHabit(editingHabit.id, habitData);
    setShowHabitForm(false);
    setEditingHabit(null);
  };

  const handleToggleHabit = (habitId, date = format(new Date(), 'yyyy-MM-dd')) => {
    const status = completions.find((c) => c.habitId === habitId && c.date === date);
    if (status?.completed) {
      markMissed(habitId, date);
    } else {
      markCompleted(habitId, date);
    }
  };

  const handleEditClick = (habit) => {
    setEditingHabit(habit);
    setShowHabitForm(true);
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <DashboardView
            habits={habits}
            completions={completions}
            tasks={tasks}
            categories={categories}
          />
        );
      case 'habits':
        return (
          <HabitsView
            habits={habits}
            completions={completions}
            settings={settings}
            onToggle={handleToggleHabit}
            onEdit={handleEditClick}
            onDelete={deleteHabit}
            onTogglePause={toggleHabitStatus}
            onAddHabit={() => {
              setEditingHabit(null);
              setShowHabitForm(true);
            }}
            categories={categories}
          />
        );
      case 'tasks':
        return (
          <TasksView
            tasks={tasks}
            onAdd={addTask}
            onEdit={editTask}
            onDelete={deleteTask}
            onToggleStatus={toggleTaskStatus}
          />
        );
      case 'calendar':
        return (
          <CalendarViewPage
            habits={habits}
            completions={completions}
            tasks={tasks}
            categories={categories}
            onToggle={handleToggleHabit}
          />
        );
      case 'journal':
        return (
          <JournalView
            notes={notes}
            onSaveEntry={(date, text, mood, tags) => addNote('journal', date, text, mood, tags)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={settings.darkMode ? 'dark' : ''}>
      <div className={`min-h-screen transition-colors ${
        settings.darkMode
          ? 'bg-gray-900 text-white'
          : 'bg-gray-50 text-gray-900'
      }`}
        style={{
          fontSize: settings.fontSize === 'small' ? '14px' : settings.fontSize === 'large' ? '18px' : '16px',
        }}
      >
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          onAddHabit={() => {
            setEditingHabit(null);
            setShowHabitForm(true);
          }}
          settings={settings}
          onSettingsChange={updateSettings}
          currentUser={currentUser}
          onLogout={onLogout}
        />

        {/* Main Content */}
        <main style={{ marginLeft: '260px', padding: '32px' }}>
          <div className="max-w-7xl mx-auto fade-in">
            {renderView()}
          </div>
        </main>

        {/* Habit Form Modal */}
        {showHabitForm && (
          <HabitForm
            onSubmit={editingHabit ? handleEditHabit : handleAddHabit}
            onClose={() => {
              setShowHabitForm(false);
              setEditingHabit(null);
            }}
            initialData={editingHabit}
            categories={categories}
          />
        )}
      </div>
    </div>
  );
}

export default App;
