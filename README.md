# Habit Tracker 🎯

A beautiful, feature-rich habit tracking application built with React and Tailwind CSS. Track your habits, monitor your progress, and build lasting positive change!

## Features ✨

### Core Features
- ✅ **Habit Management** - Create, edit, pause, and delete habits
- 📊 **Daily Tracking** - Mark habits as done or missed
- 🔥 **Streak Tracking** - Monitor current and longest streaks with achievements
- 🏆 **Gamification** - Earn badges for 7, 14, and 30-day streaks
- 📅 **Calendar View** - Visual representation of habit completion patterns
- 📈 **Analytics** - Track progress with beautiful charts and statistics
- 📝 **Notes & Reflection** - Add daily notes and mood tracking
- 💾 **Auto-Save** - LocalStorage persistence across sessions

### Advanced Features
- 🎨 **Dark Mode** - Complete dark theme support
- 🏷️ **Categories** - Organize habits (Health, Fitness, Study, Work, Personal, Hobbies)
- ⏸️ **Flexible Habits** - Pause/resume without deleting
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🔔 **Reminders** - Set reminder times for each habit
- 📊 **Multiple Habit Types** - Yes/No, Count, and Duration habits
- 🎯 **Weekly/Monthly Goals** - Set frequency and track completion percentage

## Technology Stack 🛠️

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Data Visualization**: Recharts
- **Date Management**: date-fns
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Storage**: LocalStorage (Vercel-friendly, no backend required)

## Getting Started 🚀

### Installation

1. Clone the repository
```bash
cd Habit_Tracker
npm install
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

## Project Structure 📁

```
src/
├── components/
│   ├── Sidebar.jsx              # Navigation sidebar
│   ├── HabitForm.jsx            # Habit creation/editing
│   ├── HabitCard.jsx            # Individual habit display
│   ├── Charts.jsx               # Data visualization components
│   ├── Calendar.jsx             # Calendar view
│   ├── NotesModal.jsx           # Notes input modal
│   ├── ProgressComponents.jsx   # Progress bars and stats
│   ├── DashboardView.jsx        # Dashboard page
│   ├── HabitsView.jsx           # Habits list page
│   ├── AnalyticsView.jsx        # Analytics page
│   ├── CalendarViewPage.jsx     # Calendar page
│   └── NotesView.jsx            # Notes page
├── hooks/
│   └── useHabitTracker.js       # Main state management hook
├── utils/
│   ├── storage.js               # LocalStorage utilities
│   └── habits.js                # Habit calculation functions
├── styles/
│   └── globals.css              # Global styles
├── App.jsx                      # Main app component
└── main.jsx                     # Entry point
```

## Usage Guide 📖

### Creating a Habit
1. Click "New Habit" button in the sidebar
2. Fill in habit details (name, type, category, frequency)
3. Set reminder time if desired
4. Click "Create Habit"

### Tracking Daily
- Navigate to "My Habits" view
- Click "Mark Done" button for each completed habit
- Your progress is automatically saved

### Viewing Progress
- **Dashboard**: Quick overview of today's progress and top streaks
- **Calendar**: Monthly view with color-coded completion status
- **Analytics**: Detailed charts and statistics
- **Notes**: Add reflections and mood tracking

### Customization
- **Dark Mode**: Toggle in settings
- **Font Size**: Small, medium, or large
- **Hide Completed**: Hide completed habits from view

## Data Storage 💾

All data is stored locally in your browser's localStorage:
- Habits configuration
- Completion history
- Notes and reflections
- User settings

**No backend required** - Perfect for Vercel deployment!

## Deployment 🌐

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click "Deploy"

That's it! Your app will be live in seconds.

### Environment Setup
No environment variables required - this app runs entirely in the browser!

## Features Breakdown 🎯

### Habit Types
- **Yes/No Habits**: Simple done/not done tracking
- **Count Habits**: Track quantities (e.g., 8 glasses of water)
- **Duration Habits**: Track time spent on activities

### Categories
- ❤️ Health
- 💪 Fitness
- 📚 Study
- 💼 Work
- 🎯 Personal
- 🎮 Hobbies

### Analytics
- Weekly and monthly completion rates
- Streak distribution
- Habit completion comparison
- Success rate percentage
- Daily completion trends

### Achievements
- 🌟 1-Week Wonder (7-day streak)
- ⚡ 2-Week Warrior (14-day streak)
- 🏆 30-Day Champion (30-day streak)

## Tips for Success 💡

1. **Start Small**: Begin with 3-5 habits
2. **Be Consistent**: Mark daily, even if you missed
3. **Use Categories**: Organize by life areas
4. **Track Streaks**: Use them as motivation
5. **Add Notes**: Reflection helps identify patterns
6. **Set Reminders**: Don't forget your habits

## Browser Compatibility ✅

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance ⚡

- Fast load times
- Smooth animations
- Responsive design
- Optimized for mobile

## License 📄

MIT License - Feel free to use and modify!

## Contributing 🤝

Feel free to submit issues and enhancement requests!

---

**Start building better habits today!** 🚀
