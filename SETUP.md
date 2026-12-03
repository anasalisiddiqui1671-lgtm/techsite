# TECHVAULT Pakistan — Step-by-Step Setup & GitHub Publishing Guide

Follow these steps in order to run **TECHVAULT Pakistan** locally, capture website screenshots, and publish the repository publicly on GitHub.

---

## Step 1: Prerequisites

Install the following tools on your computer if they are not already installed:

1. **Node.js (v20 or higher)** — Download from [nodejs.org](https://nodejs.org/)
2. **Git** — Download from [git-scm.com](https://git-scm.com/)
3. **GitHub Account** — Sign in or create an account at [github.com](https://github.com/)

Verify your installation in a terminal:

```bash
node -v
npm -v
git --version
```

---

## Step 2: Local Project Setup

1. Open your terminal inside the project folder (`techvault-pakistan`).
2. Install all project dependencies:

```bash
npm install
```

3. Create your local environment file from `.env.example` (no secrets are required to run the marketplace UI):

```bash
cp .env.example .env
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000` in your browser to verify the site is running.

6. Run a production build check before publishing:

```bash
npm run lint
npm run build
```

---

## Step 3: Capture Website Screenshots for GitHub

To display real screenshots of your website in `README.md` on GitHub:

### Option A — Automated Screenshot Capture (Recommended)

Run Playwright once (without adding it to your app bundle) to build and capture desktop screenshots automatically into `docs/screenshots/`:

```bash
npm install --no-save playwright
npx playwright install chromium
npm run screenshots
```

This creates three PNG files inside `docs/screenshots/`:
- `docs/screenshots/01-hero-pakistan.png`
- `docs/screenshots/02-featured-and-categories.png`
- `docs/screenshots/03-inspection-escrow-modal.png`

### Option B — Manual Browser Screenshots

1. Open `http://localhost:3000` in Chrome or Edge at `1440px` width.
2. Take screenshots of the hero section, equipment catalog, and inspection modal.
3. Save them inside `docs/screenshots/` using the filenames above.

4. Once the PNG files are saved in `docs/screenshots/`, open `README.md` and uncomment the image lines under the **Screenshots** section so GitHub displays them automatically.

---

## Step 4: Publish Publicly to GitHub

### 4.1 Create a Public Repository on GitHub

1. Go to [github.com/new](https://github.com/new).
2. Set **Repository name** to `techvault-pakistan` (or your preferred name).
3. Select **Public** visibility.
4. Leave **Add a README file** unchecked (this project already includes `README.md` and `SETUP.md`).
5. Click **Create repository**.

### 4.2 Initialize Git, Commit, and Push

Run these commands from the project root directory (replace `YOUR_USERNAME` with your GitHub username):

```bash
git init -b main
git add .
git status
```

Verify `.env` is **not** listed in `git status` (`.gitignore` excludes `.env*` while keeping `.env.example`). Then commit and push:

```bash
git commit -m "Initial commit: TECHVAULT Pakistan IT Equipment Marketplace"
git remote add origin https://github.com/YOUR_USERNAME/techvault-pakistan.git
git push -u origin main
```

---

## Step 5: Deploy Publicly via GitHub Pages (Optional)

This repository includes `.github/workflows/deploy.yml` for automatic deployment:

1. Open your repository on GitHub.
2. Go to **Settings -> Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions**.
4. Push any commit to `main` (or run the **Deploy TECHVAULT to GitHub Pages** workflow manually under the **Actions** tab).
5. Your live site URL will appear at:
   `https://YOUR_USERNAME.github.io/techvault-pakistan/`

---

## Region & Contact Configuration

- **Region**: Pakistan (`Karachi · Lahore · Islamabad`, `PKR` currency, IBFT/Raast Escrow & COD checkout)
- **Concierge Phone / WhatsApp**: `030131198765` (`src/data/catalog.ts`)
