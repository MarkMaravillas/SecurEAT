# Vercel Deployment Guide

Since Vercel requires authentication, you'll need to deploy the application yourself. Here's a step-by-step guide.

## Method 1: Deploy via Vercel Website (Recommended)

### Step 1: Push Code to GitHub

First, make sure your code is committed to GitHub:

```bash
cd C:\Users\Nard\source\SecurEat
git add .
git commit -m "Final Project: PWA, voice input, offline access"
git push
```

### Step 2: Create Vercel Account

1. Go to https://vercel.com
2. Click "Sign Up"
3. Sign up with GitHub (recommended) or email
4. Complete the registration process

### Step 3: Import from GitHub

1. After logging in, click **"Add New Project"** or **"New Project"**
2. Select **"Import Project"**
3. Connect your GitHub account if prompted
4. Find and select the repository: `MarkMaravillas/SecurEAT`
5. Click **"Import"**

### Step 4: Configure Project

Vercel will automatically detect it's a Vite project. Configure:

- **Project Name:** SecurEat (or leave as is)
- **Framework Preset:** Vite (auto-detected)
- **Root Directory:** ./ (leave as is)
- **Build Command:** `npm run build` (auto-detected)
- **Output Directory:** `dist` (auto-detected)

Click **"Deploy"**

### Step 5: Wait for Deployment

- Vercel will build and deploy your application
- This usually takes 1-3 minutes
- You'll see a live URL when complete (e.g., `https://secureat.vercel.app`)

### Step 6: Test Deployment

1. Click the provided URL
2. Verify the application loads correctly
3. Test all features:
   - PWA installation (Chrome/Edge)
   - Voice input
   - Offline mode
   - API calls

### Step 7: Update README

Once you have the deployment URL, update README.md line 6:

```markdown
**Live Deployment:** https://markmaravillas.github.io/SecurEAT/
```

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI (Already Done)

Vercel CLI is already installed on your system.

### Step 2: Login to Vercel

```bash
vercel login
```

This will open a browser window to authenticate.

### Step 3: Deploy

```bash
cd C:\Users\Nard\source\SecurEat
vercel
```

### Step 4: Follow Prompts

1. **Set up and deploy?** → Select **Yes**
2. **Scope:** → Select **Yes** (recommended for first deployment)
3. **Link to existing project?** → Select **No** (for first deployment)
4. **Project name:** Type `secureat` or leave default
5. **Directory:** Accept default `./`
6. **Settings:** Review and confirm

Vercel will deploy and provide a URL.

## After Deployment

### Update README.md

Add your deployment URL to line 6 of README.md:
```markdown
**Live Deployment:** https://markmaravillas.github.io/SecurEAT/
```

### Test PWA Installation

1. Open your deployed URL in Chrome or Edge
2. Click address bar menu (⋮)
3. Select "Install SecurEat"
4. Verify it runs as standalone app

### Test Voice Input

1. Navigate to Pantry page
2. Click 🎤 Voice button
3. Allow microphone permission
4. Speak a product name
5. Verify item is added

### Test Offline Mode

1. Disconnect from network
2. Refresh the page
3. Verify cached pages load
4. Verify offline warning appears
5. Reconnect and verify warning disappears

## Troubleshooting

### Build Fails

**Problem:** Build fails during deployment

**Solutions:**
- Run `npm run build` locally first to check for errors
- Ensure all dependencies are installed
- Check package.json is correct
- Check build logs in Vercel dashboard

### Deployment Fails

**Problem:** Deployment errors

**Solutions:**
- Check Vercel deployment logs
- Ensure repository is public (or grant Vercel access)
- Try re-deploying
- Contact Vercel support if issue persists

### PWA Not Installing

**Problem:** "Add to Home Screen" not available

**Solutions:**
- Ensure using Chrome or Edge
- Ensure HTTPS (Vercel provides this automatically)
- Refresh the page
- Check if manifest.json is accessible

### Offline Not Working

**Problem:** Pages don't load offline

**Solutions:**
- Ensure service worker is registered (check console)
- Check that sw.js is in public folder
- Reinstall PWA
- Clear browser cache

## Next Steps After Deployment

1. **Record Video** - Follow VIDEO_SCRIPT.md
2. **Convert Documentation to PDF** - Convert FINAL_DOCUMENTATION.md and USER_MANUAL.md to PDF
3. **Create Google Drive Folder** - Upload all files
4. **Create Submission PDF** - Include all required links
5. **Submit to LMS** - Upload Section_YourSystem_FinalProject.pdf

## Deployment URL

After deployment, update these files with your URL:

1. **README.md** - Line 6
2. **FINAL_DOCUMENTATION.md** - Update references
3. **USER_MANUAL.md** - Update installation instructions
4. **Submission PDF** - Include the URL

## HTTPS

Vercel automatically provides HTTPS for all deployments. No additional configuration needed.
