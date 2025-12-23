import React, { useState } from 'react';
import { X } from 'lucide-react';
import { format } from 'date-fns';

export const NotesModal = ({ habit, date, note, onSave, onClose, categories }) => {
  const [text, setText] = useState(note?.text || '');
  const [mood, setMood] = useState(note?.mood || 'neutral');

  const moods = [
    { value: 'sad', emoji: '😞', label: 'Struggle' },
    { value: 'neutral', emoji: '😐', label: 'Okay' },
    { value: 'happy', emoji: '😊', label: 'Great' },
  ];

  const categoryInfo = categories.find((c) => c.id === habit.category);

  const handleSave = () => {
    onSave({
      text,
      mood,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="glass-effect max-w-md w-full rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">
              📝 {habit.name}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {format(new Date(date), 'MMMM d, yyyy')}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-lg dark:hover:bg-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Mood Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">How did you feel?</label>
          <div className="flex gap-3">
            {moods.map((m) => (
              <button
                key={m.value}
                onClick={() => setMood(m.value)}
                className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-lg transition-all ${
                  mood === m.value
                    ? 'ring-2 ring-indigo-500 bg-indigo-50 dark:bg-indigo-900'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="text-xs">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Note Textarea */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Your Notes</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What went well? What could improve? How did this habit make you feel?"
            className="input-field h-32 resize-none"
          />
          <p className="text-xs text-gray-500 mt-1">{text.length} characters</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 btn-secondary">
            Cancel
          </button>
          <button onClick={handleSave} className="flex-1 btn-primary">
            Save Note
          </button>
        </div>
      </div>
    </div>
  );
};
