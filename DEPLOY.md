# Deploying to Vercel

## Quick Deploy

1. **Push to GitHub:**
```bash
cd C:\resume-analyzer
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/resume-analyzer.git
git push -u origin main
```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the settings
   - Click "Deploy"

## Configuration

Vercel will automatically:
- Install dependencies
- Build the frontend
- Deploy the API serverless function

### Manual Configuration (if needed)

If Vercel doesn't auto-detect, set these in Project Settings:

| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Build Command | `cd frontend && npm install && npm run build` |
| Output Directory | `frontend/dist` |
| Install Command | `npm install` |

## Project Structure for Vercel

```
resume-analyzer/
├── api/
│   └── analyze.js      # Serverless function (auto-deployed)
├── frontend/
│   ├── src/            # React app
│   └── dist/           # Built output
├── vercel.json         # Vercel configuration
└── package.json        # Root dependencies
```

## Environment Variables

No environment variables required. The app runs entirely serverless.

## Custom Domain

After deployment:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Local Development

```bash
# Install all dependencies
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Run both servers
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## Troubleshooting

### API not working on Vercel?
- Check that `api/analyze.js` exists in root
- Verify `vercel.json` has correct rewrites
- Check Vercel function logs in dashboard

### Build fails?
- Ensure all dependencies are in `package.json`
- Check Node.js version (use 18.x)

### File upload not working?
- Vercel has a 4.5MB payload limit for serverless functions
- The app already enforces a 5MB limit client-side
