import React, { useState } from 'react';
import { format } from 'date-fns';
import { NotesModal } from './NotesModal';

export const NotesView = ({
  habits,
  completions,
  notes,
  categories,
  onSaveNote,
}) => {
  const [selectedHabitId, setSelectedHabitId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const activeHabits = habits.filter((h) => h.isActive);

  const handleNoteClick = (habitId, date) => {
    setSelectedHabitId(habitId);
    setSelectedDate(date);
    setShowModal(true);
  };

  const handleSaveNote = (noteData) => {
    if (selectedHabitId && selectedDate) {
      onSaveNote(selectedHabitId, selectedDate, noteData.text, noteData.mood);
    }
    setShowModal(false);
  };

  const getHabitNotes = (habitId) => {
    return notes
      .filter((n) => n.habitId === habitId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  if (activeHabits.length === 0) {
    return (
      <div className="glass-effect p-12 rounded-2xl text-center">
        <div className="text-5xl mb-4">📝</div>
        <h3 className="text-2xl font-bold mb-2">No habits yet</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Create a habit and add notes to track your progress
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Your Notes & Reflections</h2>

      {/* Notes by Habit */}
      {activeHabits.map((habit) => {
        const habitNotes = getHabitNotes(habit.id);
        const categoryInfo = categories.find((c) => c.id === habit.category);

        return (
          <section key={habit.id} className="glass-effect p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-2xl">{categoryInfo?.icon}</span>
              <h3 className="text-xl font-bold">{habit.name}</h3>
              <span className="text-sm bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                {habitNotes.length} notes
              </span>
            </div>

            {habitNotes.length > 0 ? (
              <div className="space-y-4">
                {habitNotes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() =>
                      handleNoteClick(habit.id, note.date)
                    }
                    className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="text-sm font-semibold">
                        {format(new Date(note.date), 'MMM d, yyyy')}
                      </div>
                      {note.mood && (
                        <span className="text-xl">
                          {note.mood === 'happy'
                            ? '😊'
                            : note.mood === 'neutral'
                            ? '😐'
                            : '😞'}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <div className="text-4xl mb-2">✨</div>
                <p className="text-sm">
                  No notes yet. Click a date to add your reflections!
                </p>
                <button
                  onClick={() => handleNoteClick(habit.id, format(new Date(), 'yyyy-MM-dd'))}
                  className="mt-4 btn-primary"
                >
                  Add Note
                </button>
              </div>
            )}
          </section>
        );
      })}

      {/* Notes Modal */}
      {showModal && selectedHabitId && selectedDate && (
        <NotesModal
          habit={habits.find((h) => h.id === selectedHabitId)}
          date={selectedDate}
          note={notes.find((n) => n.habitId === selectedHabitId && n.date === selectedDate)}
          onSave={handleSaveNote}
          onClose={() => setShowModal(false)}
          categories={categories}
        />
      )}
    </div>
  );
};
