# Nagesh Jumanal Portfolio — NAMCRAFT

A personal portfolio website for **Nagesh Jumanal**, founder of **NAMCRAFT** — showcasing graphic design, YouTube thumbnail design, Canva expertise, content writing, and script writing services.

**Live Demo:** [Lovable Preview](https://id-preview--780327a7-d83a-4052-99cd-ca0bb9c1272a.lovable.app)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) v1 (React 19, SSR/SSG) |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| Language | TypeScript 5 |
| Package Manager | Bun |
| UI Components | Radix UI + shadcn/ui |

---

## Prerequisites

Before deploying, make sure you have:

- [Node.js](https://nodejs.org/) 18+ (or [Bun](https://bun.sh/) 1.1+)
- A [GitHub](https://github.com/) account
- A [Vercel](https://vercel.com/), [Netlify](https://netlify.com/), or [Cloudflare Pages](https://pages.cloudflare.com/) account (optional, for hosting)

---

## Step 1: Connect Lovable to GitHub

1. Open your project in the **Lovable editor**.
2. Click the **Plus (+)** menu in the bottom-left chat input.
3. Choose **GitHub → Connect project**.
4. Authorize the **Lovable GitHub App** when prompted.
5. Select the **GitHub account / organization** where you want the repository.
6. Click **Create Repository** — your code will sync to GitHub automatically (two-way sync).

> **Tip:** Once connected, every change you make in Lovable pushes to GitHub instantly, and vice versa.

---

## Step 2: Clone the Repository Locally

After the repo is created on GitHub, clone it to your machine:

**Using Git:**
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

**Or download as ZIP:**
1. Go to your GitHub repository page.
2. Click **Code → Download ZIP**.
3. Extract the ZIP and open the folder in your code editor.

---

## Step 3: Install Dependencies

This project uses **Bun**. Install dependencies with:

```bash
bun install
```

If you prefer npm:

```bash
npm install
```

---

## Step 4: Run Locally

Start the development server:

```bash
bun run dev
```

Or with npm:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Step 5: Build for Production

Generate the production build:

```bash
bun run build
```

Or:

```bash
npm run build
```

The output will be in the `dist/` directory.

---

## Step 6: Deploy

### Option A — Deploy on Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com/) and sign in.
2. Click **Add New → Project**.
3. Import your GitHub repository.
4. Vercel auto-detects the framework. Leave default settings.
5. Click **Deploy**.
6. Your portfolio will be live at `https://your-project.vercel.app`.

> For custom domains: go to **Project Settings → Domains** in Vercel.

### Option B — Deploy on Netlify

1. Go to [netlify.com](https://netlify.com/) and sign in.
2. Click **Add new site → Import an existing project**.
3. Connect your GitHub repository.
4. Set **Build command:** `bun run build` (or `npm run build`)
5. Set **Publish directory:** `dist`
6. Click **Deploy site**.

### Option C — Deploy on Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com/) and sign in.
2. Click **Create a project → Connect to Git**.
3. Select your GitHub repository.
4. Set **Build command:** `bun run build`
5. Set **Build output directory:** `dist`
6. Click **Save and Deploy**.

### Option D — Self-Host / Any Static Host

After building, upload the contents of the `dist/` folder to any static hosting provider (GitHub Pages, Surge, Firebase Hosting, etc.).

---

## Project Structure

```
├── src/
│   ├── routes/          # TanStack Start file-based routes
│   │   ├── index.tsx    # Homepage (Hero, Services, Work, About, Contact)
│   │   └── __root.tsx   # Root layout (HTML shell)
│   ├── components/      # Reusable React components
│   ├── hooks/           # Custom React hooks
│   ├── assets/          # Images, logos, fonts
│   ├── styles.css       # Global styles & Tailwind theme
│   └── router.tsx       # Router configuration
├── public/              # Static public assets
├── package.json         # Dependencies & scripts
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── README.md            # This file
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start development server with hot reload |
| `bun run build` | Build for production |
| `bun run build:dev` | Build in development mode |
| `bun run preview` | Preview the production build locally |
| `bun run lint` | Run ESLint |
| `bun run format` | Format code with Prettier |

---

## Need Help?

- **Lovable Docs:** [https://docs.lovable.dev](https://docs.lovable.dev)
- **TanStack Start Docs:** [https://tanstack.com/start](https://tanstack.com/start)
- **Tailwind CSS Docs:** [https://tailwindcss.com](https://tailwindcss.com)

---

**Made with ❤️ by Nagesh Jumanal | NAMCRAFT**
