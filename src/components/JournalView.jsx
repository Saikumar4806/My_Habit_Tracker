import React, { useState } from 'react';
import { format } from 'date-fns';
import { Save, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

export const JournalView = ({ notes, onSaveEntry }) => {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [formData, setFormData] = useState({ text: '', mood: 'neutral', tags: '' });
  const [showPrompts, setShowPrompts] = useState(false);

  const journalEntries = notes
    .filter((n) => n.habitId === 'journal')
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const currentEntry = notes.find(
    (n) => n.habitId === 'journal' && n.date === selectedDate
  );

  // Load entry when date changes
  React.useEffect(() => {
    if (currentEntry) {
      setFormData({
        text: currentEntry.text || '',
        mood: currentEntry.mood || 'neutral',
        tags: currentEntry.tags || '',
      });
    } else {
      setFormData({ text: '', mood: 'neutral', tags: '' });
    }
  }, [selectedDate, currentEntry]);

  const handleSave = () => {
    onSaveEntry(selectedDate, formData.text, formData.mood, formData.tags);
    alert('Journal entry saved!');
  };

  const moods = [
    { value: 'amazing', emoji: '😍', label: 'Amazing' },
    { value: 'happy', emoji: '😊', label: 'Happy' },
    { value: 'neutral', emoji: '😐', label: 'Neutral' },
    { value: 'sad', emoji: '😞', label: 'Sad' },
    { value: 'stressed', emoji: '😰', label: 'Stressed' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Daily Journal</h1>
        <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">
          Reflect on your day and track your thoughts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Panel - 70% */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-effect p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Write Your Entry
              </h2>
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-600 dark:text-gray-400" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-field text-sm"
                  style={{ maxWidth: '180px' }}
                />
              </div>
            </div>

            {/* Mood Selector - Large Emoji Chips */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">
                How are you feeling?
              </label>
              <div className="grid grid-cols-5 gap-3">
                {moods.map((m) => (
                  <button
                    key={m.value}
                    onClick={() => setFormData({ ...formData, mood: m.value })}
                    className={`flex flex-col items-center gap-2 py-4 rounded-xl transition-all ${
                      formData.mood === m.value
                        ? 'ring-2 shadow-lg'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                    style={{
                      ringColor: formData.mood === m.value ? '#5B5AF7' : 'transparent',
                      background: formData.mood === m.value ? '#EEF0FF' : 'transparent'
                    }}
                    title={m.label}
                  >
                    <span className="text-3xl">{m.emoji}</span>
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Text Editor - Limited width for readability */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">
                What happened today?
              </label>
              <div style={{ maxWidth: '720px' }}>
                <textarea
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  className="input-field h-64 resize-none font-sans"
                  placeholder="Write about your day, thoughts, feelings, achievements, challenges..."
                  style={{ lineHeight: '1.7' }}
                />
              </div>
              <div className="flex items-center justify-between mt-2" style={{ maxWidth: '720px' }}>
                <p className="text-xs" style={{ color: '#94A3B8' }}>
                  {formData.text.length} characters • {formData.text.split(/\s+/).filter(Boolean).length} words
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFormData({ ...formData, text: '' })}
                    className="text-xs px-3 py-1.5 btn-secondary"
                  >
                    Clear
                  </button>
                  <button
                    onClick={handleSave}
                    className="btn-primary text-xs px-4 py-1.5 flex items-center gap-1"
                  >
                    <Save size={14} /> Save Entry
                  </button>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div style={{ maxWidth: '720px' }}>
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                Tags (optional)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="input-field text-sm"
                placeholder="e.g., work, exercise, family (comma separated)"
              />
            </div>
          </div>

          {/* Writing Prompts - Collapsible */}
          <div className="glass-effect p-5">
            <button
              onClick={() => setShowPrompts(!showPrompts)}
              className="w-full flex items-center justify-between"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white">💡 Writing Prompts</h3>
              {showPrompts ? <ChevronUp size={18} className="text-gray-600 dark:text-gray-400" /> : <ChevronDown size={18} className="text-gray-600 dark:text-gray-400" />}
            </button>
            {showPrompts && (
              <div className="mt-3 space-y-2 text-sm" style={{ color: '#64748B' }}>
                <p>• What made you smile today?</p>
                <p>• What challenged you and how did you handle it?</p>
                <p>• What are you grateful for right now?</p>
                <p>• What did you learn today?</p>
                <p>• What's one thing you'd like to improve tomorrow?</p>
              </div>
            )}
          </div>
        </div>

        {/* History Sidebar - 30% */}
        <div className="space-y-4">
          {/* Stats Card */}
          <div className="glass-effect p-5">
            <h3 className="font-bold mb-4 text-gray-900 dark:text-white">📊 Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Entries</span>
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{journalEntries.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">This Month</span>
                <span className="text-xl font-bold text-green-600 dark:text-green-400">
                  {
                    journalEntries.filter(
                      (e) =>
                        format(new Date(e.date), 'yyyy-MM') ===
                        format(new Date(), 'yyyy-MM')
                    ).length
                  }
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Words Written</span>
                <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                  {journalEntries.reduce((sum, e) => sum + (e.text?.split(' ').length || 0), 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Previous Entries */}
          <div className="glass-effect p-5">
            <h3 className="font-bold mb-3 text-gray-900 dark:text-white">📚 Previous Entries</h3>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {journalEntries.length === 0 ? (
                <div className="text-sm text-center py-8" style={{ color: '#CBD5E1' }}>
                  No entries yet
                </div>
              ) : (
                journalEntries.map((entry) => (
                  <div
                    key={entry.id}
                    onClick={() => setSelectedDate(entry.date)}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${
                      entry.date === selectedDate
                        ? 'bg-indigo-50 dark:bg-indigo-900/30 shadow-md'
                        : 'bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <div className="text-xs font-semibold text-gray-900 dark:text-white">
                        {format(new Date(entry.date), 'MMM d, yyyy')}
                      </div>
                      {entry.mood && (
                        <span className="text-lg">
                          {moods.find((m) => m.value === entry.mood)?.emoji || '😐'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs line-clamp-2 text-gray-600 dark:text-gray-400">
                      {entry.text}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
