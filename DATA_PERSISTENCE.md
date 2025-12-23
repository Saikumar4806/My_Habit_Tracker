# Data Persistence in Habit Tracker

## How Data is Stored

Your Habit Tracker uses **LocalStorage** to automatically save all your data in your browser. This means:

✅ **All data persists** when you close and reopen the app  
✅ **No backend required** - everything stays in your browser  
✅ **Automatic saving** - data saves every time you make a change  
✅ **Privacy-first** - your data never leaves your computer  

## What Data is Saved

All of the following are automatically saved:

1. **Habits**: All your habits with their details (name, category, type, frequency, target time, etc.)
2. **Completions**: Your habit completion records (dates, status, values)
3. **Notes**: Habit-specific notes and mood tracking
4. **Journal Entries**: Your daily journal entries with mood and tags
5. **Tasks**: All your tasks with status (pending, done, shifted)
6. **Settings**: App settings (dark mode, font size, etc.)

## How It Works

The app automatically:
- Loads your data when you first open the app
- Saves changes instantly whenever you:
  - Add, edit, or delete a habit
  - Mark a habit as complete or skip it
  - Create or update a task
  - Write a journal entry
  - Change any settings

## Important Notes

### ✅ Your Data is Safe When:
- You close the browser tab
- You refresh the page
- You restart your computer
- You come back days or weeks later

### ⚠️ Your Data Will Be Lost If:
- You clear your browser's cache/storage
- You use Private/Incognito mode (data only lasts that session)
- You use a different browser
- You use a different device
- You manually delete browser data

## Backup Your Data

To backup your data:

1. Open browser DevTools (F12)
2. Go to Application tab (Chrome) or Storage tab (Firefox)
3. Find LocalStorage → `habit_tracker_data`
4. Copy the value and save it to a file

To restore:
1. Open DevTools again
2. Paste your saved data back into `habit_tracker_data`
3. Refresh the page

## For Developers

The storage implementation is in `src/utils/storage.js`:

```javascript
// Save data
storage.save({ habits, completions, notes, tasks, settings });

// Load data
const data = storage.load();

// Clear all data
storage.clear();
```

The hook `useHabitTracker.js` automatically:
- Loads data on mount
- Saves data whenever state changes
- Uses a single storage key: `habit_tracker_data`

## FAQ

**Q: Will my data sync across devices?**  
A: No, LocalStorage is per-browser per-device. To sync, you'd need to export/import manually or add a backend.

**Q: Is there a size limit?**  
A: LocalStorage typically allows 5-10MB per domain, which is more than enough for years of habit tracking.

**Q: Can I export my data?**  
A: Yes! You can copy it from LocalStorage (see Backup section above). Future updates may add export/import features.

**Q: What if I accidentally delete something?**  
A: If you delete a habit, task, or entry, it's removed from LocalStorage immediately. There's no undo (yet). Regular backups are recommended for important data.

## Testing Persistence

To test that persistence works:

1. Add a few habits
2. Mark some as complete
3. Write a journal entry
4. Create some tasks
5. Close the browser completely
6. Reopen and navigate to your app
7. All your data should still be there!
