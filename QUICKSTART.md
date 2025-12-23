# Quick Start Guide 🚀

Get your Habit Tracker up and running in minutes!

## Installation

### Option 1: Windows Users
```bash
setup.bat
```

### Option 2: Mac/Linux Users
```bash
chmod +x setup.sh
./setup.sh
```

### Option 3: Manual Installation
```bash
npm install
```

## Development

### Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The app will automatically reload when you make changes.

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Deploying to Vercel

### Quick Deploy (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Go to Vercel**
   - Visit https://vercel.com
   - Click "New Project"
   - Select your GitHub repo
   - Click "Deploy"

That's it! Your app is live. 🎉

### See DEPLOYMENT.md for detailed instructions

## Features You Can Use Right Away

### Dashboard
- 📊 View today's summary
- 🔥 See your top streaks
- 📈 Track your progress

### Create a Habit
1. Click "New Habit" button
2. Enter habit name (e.g., "Morning Meditation")
3. Choose type: Yes/No, Count, or Duration
4. Select category: Health, Fitness, Study, Work, Personal, or Hobbies
5. Set frequency and reminder time
6. Click "Create Habit"

### Track Your Day
1. Go to "My Habits"
2. Click "Mark Done" for completed habits
3. Watch your progress update in real-time

### View Progress
- **Calendar**: See monthly completion pattern
- **Analytics**: View detailed charts and stats
- **Notes**: Add reflections and mood tracking

## Customization

### Dark Mode
- Click "Settings" in sidebar
- Toggle "Dark Mode"

### Font Size
- Click "Settings" in sidebar
- Choose Small, Medium, or Large

### Hide Completed Habits
- Click "Settings" in sidebar
- Toggle "Hide Completed"

## File Structure

```
Habit_Tracker/
├── src/
│   ├── components/          # React components
│   ├── hooks/              # Custom hooks
│   ├── styles/             # CSS files
│   ├── utils/              # Helper functions
│   ├── App.jsx             # Main app
│   └── main.jsx            # Entry point
├── public/                 # Static files
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind config
├── vite.config.js          # Vite config
└── index.html              # HTML template
```

## Troubleshooting

### Dependencies Won't Install
```bash
rm -rf node_modules
npm install
```

### Port 3000 Already in Use
```bash
npm run dev -- --port 3001
```

### Blank Page After Deploy
- Run `npm run build` locally
- Check that `dist` folder is created
- Verify all files are committed to git

### Data Not Saving
- Check browser console for errors (F12)
- Clear browser cache and reload
- Check if LocalStorage is enabled in browser

## Performance Tips

✅ The app is already optimized for:
- Fast load times
- Smooth animations
- Mobile responsiveness
- Minimal bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari
- Chrome Mobile

## Next Steps

1. ✅ Install dependencies
2. ✅ Run dev server
3. ✅ Create your first habit
4. ✅ Track consistently
5. ✅ Deploy to Vercel

## Need Help?

Check these files:
- **README.md** - Full documentation
- **DEPLOYMENT.md** - Deployment guide
- **package.json** - Dependencies and scripts

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vercel Documentation](https://vercel.com/docs)

---

**Happy tracking!** 🎯
