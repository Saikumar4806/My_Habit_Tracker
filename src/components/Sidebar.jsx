import React, { useState } from 'react';
import { Plus, Settings, Moon, Sun, Eye, EyeOff, LogOut, User } from 'lucide-react';

export const Sidebar = ({
  activeView,
  setActiveView,
  onAddHabit,
  settings,
  onSettingsChange,
  currentUser,
  onLogout,
}) => {
  const [showSettings, setShowSettings] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'habits', label: 'My Habits', icon: '✓' },
    { id: 'tasks', label: 'Tasks', icon: '🗒️' },
    { id: 'calendar', label: 'Calendar', icon: '📅' },
    { id: 'journal', label: 'Journal', icon: '📓' },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed top-4 left-4 z-40">
        <button className="btn-primary">☰</button>
      </div>

      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-screen bg-gradient-to-b from-indigo-600 to-purple-600 text-white shadow-xl hidden md:flex flex-col" style={{ width: '260px' }}>
        {/* Logo */}
        <div className="px-6 pt-8 pb-6 border-b border-white/10">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            🎯 HabitFlow
          </h1>
          <p className="text-indigo-200 text-sm mt-2">Build better habits</p>
          
          {/* Current User */}
          {currentUser && (
            <div className="mt-4 flex items-center gap-2 text-sm bg-white/10 rounded-lg px-3 py-2">
              <User size={16} className="text-indigo-200" />
              <span className="text-indigo-100">{currentUser}</span>
            </div>
          )}
        </div>

        {/* Add Habit Button */}
        <div className="px-6 mb-6 mt-6">
          <button
            onClick={onAddHabit}
            className="w-full py-3 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            <Plus size={20} /> New Habit
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all relative ${
                activeView === item.id
                  ? 'bg-white text-indigo-600 font-semibold shadow-md'
                  : 'hover:bg-white/10 text-white'
              }`}
            >
              {activeView === item.id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-600 rounded-r-full" />
              )}
              <span className="text-lg mr-3">{item.icon}</span>
              <span className="text-[15px]">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Settings Button */}
        <div className="px-4 pb-6 border-t border-white/10 pt-4">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="w-full px-4 py-3 rounded-xl hover:bg-white/10 transition-all flex items-center gap-2 text-white"
          >
            <Settings size={20} /> Settings
          </button>

          {/* Settings Panel */}
          {showSettings && (
            <div className="mt-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl space-y-4">
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Dark Mode</span>
                <button
                  onClick={() =>
                    onSettingsChange({ darkMode: !settings.darkMode })
                  }
                  className="p-2 rounded-lg hover:bg-white/10 transition-all"
                >
                  {settings.darkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </div>
            </div>
          )}

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="w-full mt-3 px-4 py-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 transition-all flex items-center justify-center gap-2 text-white border border-red-400/30"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
};
