# 🚀 Quick Reference Card

## Installation & Running

```bash
# First time only
npm install

# Start development server
npm run dev
# Visit: http://localhost:5173/

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── CourseCard.tsx
│   ├── CourseDetail.tsx
│   └── CodeViewer.tsx
├── data/
│   └── coursesData.ts (All courses content)
├── App.tsx (Main component)
├── main.tsx (Entry point)
└── index.css (Global styles)
```

## Courses Available

| # | Course | Level |
|---|--------|-------|
| 1 | Arrays & Pointers | Beginner |
| 2 | Structures & Unions | Intermediate |
| 3 | Linked Lists | Intermediate |
| 4 | Recursion | Intermediate |
| 5 | Binary Trees | Advanced |
| 6 | Sorting & Searching | Intermediate |
| 7 | File I/O & Streams | Intermediate |

## Push to GitHub

```bash
# Step 1: Create repo on github.com
# Step 2: Add remote
git remote add origin https://github.com/USERNAME/tree-project.git

# Step 3: Push code
git branch -M main
git push -u origin main

# Step 4: Enable Pages
# Settings → Pages → Deploy from main → Save
```

## Deploy

- **GitHub Pages**: Auto via Actions (https://username.github.io/tree-project)
- **Vercel**: `vercel`
- **Netlify**: Connect via web interface

## Tech Stack

| Tech | Use |
|------|-----|
| React | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind | Styling |
| Framer Motion | Animations |
| Lucide | Icons |

## Key Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run lint` | Check code |
| `npm run preview` | Preview build |

## Documentation Files

| File | Purpose |
|------|---------|
| README.md | Overview |
| GUIDE.md | Learning guide |
| DEPLOYMENT.md | Deploy guide |
| GITHUB_SETUP.md | GitHub steps |
| PROJECT_SUMMARY.md | This summary |

## Ports & URLs

- **Dev Server**: http://localhost:5173/
- **GitHub Pages**: https://USERNAME.github.io/tree-project
- **Vercel**: https://tree-project-USERNAME.vercel.app

## Tips

✅ Hot reload enabled in dev  
✅ Production build optimized (~50KB gzipped)  
✅ Mobile responsive  
✅ TypeScript type-safe  
✅ GitHub Actions configured  
✅ Copy-to-clipboard on code blocks  

## Troubleshooting

**Port 5173 in use?**
```bash
npm run dev -- --port 3000
```

**Module errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build fails?**
```bash
rm -rf dist node_modules/.vite
npm run build
```

## File Sizes

- Development: Full source + deps
- Production: ~50KB (gzipped)
- Uncompressed: ~350KB

## Browser Support

- Chrome/Edge: Latest
- Firefox: Latest
- Safari: Latest
- Mobile browsers: Latest versions

---

**Happy Coding! 🎉**
