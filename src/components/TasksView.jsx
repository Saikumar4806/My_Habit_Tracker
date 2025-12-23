import React, { useState } from 'react';
import { format, isToday, isPast } from 'date-fns';
import { Plus, X, Edit2, Trash2, MoreVertical } from 'lucide-react';

const priorityColors = {
  high: { bg: '#FEE2E2', color: '#EF4444', dot: '#DC2626' },
  medium: { bg: '#FEF3C7', color: '#F59E0B', dot: '#D97706' },
  low: { bg: '#D1FAE5', color: '#22C55E', dot: '#16A34A' },
};

export const TasksView = ({ tasks, onAdd, onEdit, onDelete, onToggleStatus }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: format(new Date(), 'yyyy-MM-dd'),
    priority: 'medium',
  });

  const todayTasks = tasks.filter((t) => isToday(new Date(t.dueDate)));
  const pendingTasks = tasks.filter((t) => t.status === 'pending');
  const doneTasks = tasks.filter((t) => t.status === 'done');
  const shiftedTasks = tasks.filter((t) => t.status === 'shifted');
  const overdueTasks = tasks.filter(
    (t) => t.status === 'pending' && isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate))
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTask) {
      onEdit(editingTask.id, formData);
    } else {
      onAdd(formData);
    }
    setFormData({
      title: '',
      description: '',
      dueDate: format(new Date(), 'yyyy-MM-dd'),
      priority: 'medium',
    });
    setShowForm(false);
    setEditingTask(null);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate,
      priority: task.priority,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="page-header flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tasks & To-Do</h1>
          <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">
            Organize your work with a clear Kanban board
          </p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18}/> New Task
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Pending" value={pendingTasks.length} color="#F59E0B" bgColor="#FEF3C7" hint="Need attention" />
        <StatCard label="Done" value={doneTasks.length} color="#22C55E" bgColor="#D1FAE5" hint="Great job!" />
        <StatCard label="Shifted" value={shiftedTasks.length} color="#3B82F6" bgColor="#DBEAFE" hint="Rescheduled" />
        <StatCard label="Overdue" value={overdueTasks.length} color="#EF4444" bgColor="#FEE2E2" hint="Catch up" />
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <KanbanColumn 
          title="📋 Pending"
          color="#F59E0B"
          items={pendingTasks}
          onToggleStatus={onToggleStatus}
          onEdit={handleEdit}
          onDelete={onDelete}
        />
        <KanbanColumn 
          title="✅ Done"
          color="#22C55E"
          items={doneTasks}
          onToggleStatus={onToggleStatus}
          onEdit={handleEdit}
          onDelete={onDelete}
        />
        <KanbanColumn 
          title="⏭️ Shifted"
          color="#3B82F6"
          items={shiftedTasks}
          onToggleStatus={onToggleStatus}
          onEdit={handleEdit}
          onDelete={onDelete}
        />
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass-effect max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">{editingTask ? 'Edit Task' : 'New Task'}</h2>
              <button onClick={() => { setShowForm(false); setEditingTask(null); }} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl">
                <X size={18}/>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  required
                  placeholder="e.g., Finish report"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field h-24 resize-none"
                  placeholder="Details, context, links"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-2">Due Date *</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="input-field"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setShowForm(false); setEditingTask(null); }} className="flex-1 btn-secondary">Cancel</button>
                <button type="submit" className="flex-1 btn-primary">{editingTask ? 'Update' : 'Create'} Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Stat Card Component
const StatCard = ({ label, value, color, bgColor, hint }) => (
  <div className="glass-effect p-5">
    <div className="text-3xl font-bold mb-1" style={{ color }}>{value}</div>
    <div className="text-sm font-medium mb-1 text-gray-600 dark:text-gray-300">{label}</div>
    <div className="text-xs text-gray-500 dark:text-gray-400">{hint}</div>
  </div>
);

// Kanban Column Component
const KanbanColumn = ({ title, color, items, onToggleStatus, onEdit, onDelete }) => {
  // Sort tasks by priority: high -> medium -> low
  const priorityOrder = { high: 1, medium: 2, low: 3 };
  const sortedItems = [...items].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  
  return (
    <div className="glass-effect p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold" style={{ color }}>{title}</h3>
        <span className="text-xs px-2 py-1 rounded-full" style={{ background: `${color}20`, color }}>
          {items.length}
        </span>
      </div>
      
      <div className="space-y-3 min-h-[400px]">
        {items.length === 0 && (
          <div className="text-center py-8 text-sm" style={{ color: '#CBD5E1' }}>
            No tasks here
          </div>
        )}
        {sortedItems.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleStatus={onToggleStatus}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

// Task Card Component
const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);
  const priority = priorityColors[task.priority] || priorityColors.medium;
  const isOverdue = isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate)) && task.status === 'pending';
  const taskDate = new Date(task.dueDate);
  const taskTime = task.time || '06:30 PM';

  return (
    <div className="p-3 rounded-xl bg-white dark:bg-gray-800 border hover:shadow-md transition-all relative" style={{ borderColor: '#E5E7EB' }}>
      {/* Task Name (bold) */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-bold text-sm flex-1 text-gray-900 dark:text-white">{task.title}</h4>
        
        {/* 3-Dot Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <MoreVertical size={16} className="text-gray-600 dark:text-gray-400" />
          </button>
          
          {showMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-8 z-20 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 min-w-[140px]">
                <button
                  onClick={() => { onEdit(task); setShowMenu(false); }}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-gray-700 dark:text-gray-300"
                >
                  <Edit2 size={14} />
                  Edit
                </button>
                {task.status !== 'done' && (
                  <button
                    onClick={() => { onToggleStatus(task.id, 'done'); setShowMenu(false); }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    Mark Done
                  </button>
                )}
                {task.status === 'pending' && (
                  <button
                    onClick={() => { onToggleStatus(task.id, 'shifted'); setShowMenu(false); }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    Shift
                  </button>
                )}
                <button
                  onClick={() => { onDelete(task.id); setShowMenu(false); }}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-red-600"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      {/* Priority, Date, Time badges */}
      <div className="flex items-center gap-2 flex-wrap">
        <span 
          className="text-xs px-2 py-0.5 rounded font-medium uppercase"
          style={{ background: priority.bg, color: priority.color }}
        >
          {task.priority}
        </span>
        <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
          📅 {format(taskDate, 'MMM d')}
        </span>
        <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
          ⏰ {taskTime}
        </span>
      </div>
    </div>
  );
};
