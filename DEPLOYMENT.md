# DEPLOYMENT GUIDE

## Deploying to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [https://github.com/new](https://github.com/new)
2. Create a new repository named `tree-project`
3. Copy the repository URL

### Step 2: Add Remote and Push

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/tree-project.git

# Push the main branch
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository settings
2. Navigate to "Pages"
3. Under "Source", select `Deploy from a branch`
4. Select `main` branch and `/root` folder
5. Click "Save"

## Deploying to Vercel

### Step 1: Connect Vercel to GitHub

1. Go to [https://vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Select the `tree-project` repository

### Step 2: Configure Project

- **Framework**: React
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Step 3: Deploy

Click "Deploy" and Vercel will automatically build and deploy your project.

## Deploying to Netlify

### Step 1: Connect to Netlify

1. Go to [https://netlify.com](https://netlify.com)
2. Click "Add new site"
3. Select "Connect to Git"
4. Choose GitHub and select `tree-project`

### Step 2: Configure Build Settings

- **Build command**: `npm run build`
- **Publish directory**: `dist`

### Step 3: Deploy

Click "Deploy" and Netlify will handle the rest.

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables (if needed)

Create a `.env` file in the project root:

```
VITE_API_URL=https://api.example.com
```

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Troubleshooting

### Build Fails
- Clear cache: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (should be >= 16)

### Deployment Issues
- Check branch name matches deployment settings
- Verify environment variables are set correctly
- Review build logs for errors

### Site Not Loading
- Clear browser cache
- Check deployed URL in deployment settings
- Verify custom domain DNS settings (if used)

## Links to Deployed Sites

Once deployed, your site will be available at:

- **GitHub Pages**: `https://YOUR_USERNAME.github.io/tree-project`
- **Vercel**: `https://tree-project-YOUR_USERNAME.vercel.app`
- **Netlify**: `https://tree-project-app.netlify.app` (custom subdomain)

## Support & Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [GitHub Pages Help](https://pages.github.com)
