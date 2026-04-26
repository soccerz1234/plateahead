# PlateAhead — Deployment Guide

Everything you need to go from this zip file to a live app on the internet.

---

## Prerequisites

You need a computer (Mac or Windows), an internet connection, and about 30 minutes.
No coding experience required — just follow each step exactly.

---

## Step 1: Install Node.js

Node.js runs your app. Install it once.

1. Go to https://nodejs.org
2. Click the green **LTS** button and run the installer
3. Click through all defaults
4. Open **Terminal** (Mac) or **Command Prompt** (Windows)
5. Type `node --version` and press Enter — you should see a version number

---

## Step 2: Install Git

Git tracks your code and connects to GitHub.

1. Go to https://git-scm.com/downloads
2. Download and install for your OS (defaults are fine)
3. In Terminal, type `git --version` — should show a version number

---

## Step 3: Create a GitHub Account

1. Go to https://github.com and sign up (free)
2. Verify your email

---

## Step 4: Set Up the Project

1. Unzip the `plateahead-deploy.zip` file you downloaded
2. You'll get a folder called `plateahead`
3. Open Terminal and navigate to it:

**Mac:**
```
cd ~/Downloads/plateahead
```

**Windows:**
```
cd C:\Users\YourName\Downloads\plateahead
```

4. Install dependencies:
```
npm install
```
This takes 1-2 minutes. You'll see a progress bar.

5. Test locally:
```
npm start
```
Your browser opens to http://localhost:3000 with PlateAhead running.
Press Ctrl+C in Terminal to stop when done testing.

---

## Step 5: Push to GitHub

1. Go to https://github.com/new
2. Repository name: `plateahead`
3. Keep it **Public**
4. Do NOT check any boxes
5. Click **Create repository**
6. In Terminal (inside your plateahead folder), run:

```
git init
git add .
git commit -m "PlateAhead v1"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/plateahead.git
git push -u origin main
```

Replace YOUR_USERNAME with your GitHub username.

**If GitHub asks for a password:**
Go to GitHub → Settings → Developer Settings → Personal Access Tokens → Tokens (classic) → Generate New Token. Give it `repo` scope. Copy the token and paste it as your password.

---

## Step 6: Deploy on Netlify

1. Go to https://app.netlify.com and sign up with your GitHub account
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub** and authorize Netlify
4. Select your `plateahead` repository
5. Verify these settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click **Deploy site**
7. Wait 1-2 minutes for the build
8. You'll get a URL like `random-name-123.netlify.app`

---

## Step 7: Set Your Site Name

1. In Netlify, go to **Site configuration** → **Site details** → **Change site name**
2. Change it to `plateahead` → your URL becomes `plateahead.netlify.app`

---

## Step 8: Custom Domain (Optional, Recommended)

1. Buy a domain at https://www.namecheap.com or https://domains.google
   - Try: plateahead.com, plateahead.app, getplateahead.com
   - Cost: ~$12/year
2. In Netlify: **Domain management** → **Add custom domain**
3. Follow the DNS instructions Netlify provides

---

## Step 9: Replace the Logo

Your logo file (`logo.png`) is already in the `public` folder and will display
automatically. If you want to update it later:

1. Replace `public/logo.png` with your new logo file (keep the filename)
2. In Terminal:
```
git add .
git commit -m "Updated logo"
git push
```
3. Netlify auto-deploys in ~60 seconds

---

## Step 10: Test on Your Phone

1. Open your phone's browser (Safari on iPhone, Chrome on Android)
2. Go to your Netlify URL (e.g., plateahead.netlify.app)
3. The install prompt appears with instructions to add to home screen
4. Follow the steps — PlateAhead is now on your phone like a native app

---

## How Updates Work

Every time you push to GitHub, Netlify automatically rebuilds and deploys.

1. Edit files on your computer
2. In Terminal:
```
git add .
git commit -m "describe what changed"
git push
```
3. Live in ~60 seconds worldwide

---

## Monthly Costs

| Item | Cost |
|------|------|
| Netlify hosting | Free (100GB bandwidth) |
| GitHub | Free |
| Domain (optional) | ~$1/month |
| **Total** | **$0–1/month** |

---

## Phase 2 Upgrades (When Ready)

| Feature | What It Does | How |
|---------|-------------|-----|
| User accounts | Real login, saved preferences | Supabase Auth (free tier) |
| AI meal plans | Personalized weekly plans | Anthropic API (~$0.01/plan) |
| Subscriptions | $12-15/month billing | Stripe ($0 until revenue) |
| Instacart cart | One-click grocery ordering | Apply to Instacart Connect |
| Caterer marketplace | Local caterers list menus | Supabase + Stripe Connect |
| Grocery flyer deals | Meals based on weekly sales | Flipp partnership (enterprise) |

---

## Troubleshooting

**"command not found: node"**
Node.js didn't install correctly. Re-download from nodejs.org and reinstall.

**"npm ERR!" during install**
Delete the `node_modules` folder and `package-lock.json`, then run `npm install` again.

**Build fails on Netlify**
Check the build log in Netlify. The most common issue is a typo in the build settings.
Build command should be `npm run build` and publish directory should be `build`.

**Logo doesn't show**
Make sure the file is named exactly `logo.png` (lowercase) in the `public` folder.

**App looks wrong on phone**
Make sure you're accessing via the Netlify URL, not localhost. Clear your browser cache.

---

## Getting Help

Copy any error message you see and bring it back to this chat. I can debug it.
