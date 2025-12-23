import React, { useState } from 'react';
import { X } from 'lucide-react';

export const HabitForm = ({ onSubmit, onClose, initialData = null, categories }) => {
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      description: '',
      type: 'yes-no',
      category: 'personal',
      frequency: 'daily',
      reminderTime: '09:00',
      target: 1,
      unit: 'times',
      targetTime: 0, // in minutes
    }
  );

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Habit name is required';
    if (formData.name.length < 3)
      newErrors.name = 'Habit name must be at least 3 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="glass-effect max-w-md w-full rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {initialData ? '✏️ Edit Habit' : '➕ New Habit'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-lg dark:hover:bg-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Habit Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Habit Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="input-field"
              placeholder="e.g., Morning Meditation"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="input-field h-20 resize-none"
              placeholder="Why is this habit important?"
            />
          </div>

          {/* Habit Type */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Habit Type
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className="input-field"
            >
              <option value="yes-no">Yes/No (Done or Not)</option>
              <option value="count">Count (e.g., 8 glasses of water)</option>
              <option value="duration">Duration (e.g., 30 minutes)</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, category: cat.id })
                  }
                  className={`p-3 rounded-lg text-center transition-all ${
                    formData.category === cat.id
                      ? 'ring-2 ring-indigo-500 scale-105'
                      : 'hover:scale-105'
                  }`}
                  style={{
                    backgroundColor:
                      formData.category === cat.id
                        ? cat.color + '20'
                        : 'transparent',
                  }}
                >
                  <div className="text-xl">{cat.icon}</div>
                  <div className="text-xs mt-1">{cat.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Frequency */}
          <div>
            <label className="block text-sm font-medium mb-2">Frequency</label>
            <select
              value={formData.frequency}
              onChange={(e) =>
                setFormData({ ...formData, frequency: e.target.value })
              }
              className="input-field"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          {/* Reminder Time */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Reminder Time
            </label>
            <input
              type="time"
              value={formData.reminderTime}
              onChange={(e) =>
                setFormData({ ...formData, reminderTime: e.target.value })
              }
              className="input-field"
            />
          </div>

          {/* Target (if count type) */}
          {formData.type === 'count' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Target</label>
                <input
                  type="number"
                  value={formData.target}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      target: parseInt(e.target.value) || 1,
                    })
                  }
                  className="input-field"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Unit</label>
                <input
                  type="text"
                  value={formData.unit}
                  onChange={(e) =>
                    setFormData({ ...formData, unit: e.target.value })
                  }
                  className="input-field"
                  placeholder="e.g., glasses"
                />
              </div>
            </div>
          )}

          {/* Target Time (optional) */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Target Time (minutes)
            </label>
            <input
              type="number"
              value={formData.targetTime}
              onChange={(e) =>
                setFormData({ ...formData, targetTime: parseInt(e.target.value) || 0 })
              }
              className="input-field"
              placeholder="e.g., 30 (optional)"
              min="0"
            />
            <p className="text-xs text-gray-500 mt-1">
              How many minutes do you plan to spend on this habit? (optional)
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="flex-1 btn-primary">
              {initialData ? 'Update' : 'Create'} Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
