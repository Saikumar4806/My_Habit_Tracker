# Habit Tracker - Deployment Guide

## Vercel Deployment Instructions

### Prerequisites
- GitHub account
- Vercel account (free)

### Step-by-Step Guide

1. **Initialize Git Repository** (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: Habit Tracker"
```

2. **Push to GitHub**
```bash
git remote add origin https://github.com/yourusername/habit-tracker.git
git push -u origin main
```

3. **Deploy to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"
   - Vercel will auto-detect Vite configuration
   - Click "Deploy"

4. **Done!** 🎉
   - Your app is live at `https://your-project-name.vercel.app`

### Configuration

**vercel.json** (optional, for advanced settings):
```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/[^.]+$",
      "dest": "/index.html"
    }
  ]
}
```

### Environment Variables
None required! This app uses LocalStorage for all data.

### Performance Optimization

The app is already optimized for Vercel:
- ✅ Single Page Application (SPA)
- ✅ Static file serving
- ✅ No backend required
- ✅ LocalStorage for persistence
- ✅ Optimized bundle size

### Troubleshooting

**Issue**: Blank page after deployment
**Solution**: Check that `dist` folder is generated. Run `npm run build` locally.

**Issue**: Styles not loading
**Solution**: Tailwind CSS is bundled. Check that CSS is imported in `src/main.jsx`.

**Issue**: Data not persisting
**Solution**: LocalStorage works in all modern browsers. Check browser console for errors.

### Custom Domain

To add a custom domain:
1. Go to Vercel project settings
2. Click "Domains"
3. Enter your domain
4. Follow DNS setup instructions

### Auto-Deployment

Every push to `main` branch triggers automatic deployment:
- Updates automatically
- No manual deployment needed
- Built-in CI/CD pipeline

### Monitoring

Monitor your app on Vercel dashboard:
- View deployment logs
- Check analytics
- Monitor errors
- View performance metrics

---

**Your Habit Tracker is now live!** 🚀
