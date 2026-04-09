# ⚡ STRK SMP — Website

A production-ready, modern Minecraft SMP website built for **Cloudflare Pages + Workers**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Build for production
npm run build
```

---

## ☁️ Deploying to Cloudflare Pages

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourname/strk-smp.git
git push -u origin main
```

### Step 2 — Connect to Cloudflare Pages
1. Go to [Cloudflare Pages](https://pages.cloudflare.com)
2. Click **Create a project** → **Connect to Git**
3. Select your repository
4. Set build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Node.js version:** `18`

### Step 3 — Add Environment Variables
In Cloudflare Pages → Settings → Environment Variables:

| Variable | Value | Notes |
|----------|-------|-------|
| `DISCORD_TOKEN` | `Bot YOUR_TOKEN` | From Discord Developer Portal |
| `GUILD_ID` | `123456789` | Your Discord server ID |
| `MC_SERVER_IP` | `play.strksmp.net` | Your Minecraft server IP |

> ⚠️ Mark `DISCORD_TOKEN` as **Secret** (encrypted)

### Step 4 — Deploy
Cloudflare will auto-deploy on every push to `main`.

---

## 🔧 Local Development with Workers

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Run Pages dev server (includes Functions/Workers)
npx wrangler pages dev ./out --port 3000
```

---

## 📁 Project Structure

```
strk-smp/
├── pages/                  # Next.js pages
│   ├── index.js           # Home page
│   ├── community.js       # Community page
│   ├── store.js           # Store / Ranks page
│   └── leaderboard.js     # Leaderboard page
├── components/            # Reusable React components
│   ├── Layout.js          # Main layout wrapper
│   ├── Navbar.js          # Navigation bar
│   ├── Footer.js          # Footer with socials
│   ├── ServerStatus.js    # Minecraft server status
│   ├── DiscordPanel.js    # Discord live stats
│   └── AnimatedCounter.js # Animated number counter
├── styles/
│   └── globals.css        # Global styles + animations
├── functions/             # Cloudflare Workers (API routes)
│   └── api/
│       ├── mc-status.js   # Minecraft status proxy
│       └── discord.js     # Discord REST API proxy
├── public/                # Static assets
├── wrangler.toml          # Cloudflare Workers config
├── next.config.js         # Next.js config (static export)
└── tailwind.config.js     # Tailwind CSS config
```

---

## 🔐 Getting Your Discord Bot Token

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a New Application
3. Go to **Bot** tab → **Add Bot**
4. Copy the **Token**
5. Under **Privileged Gateway Intents**, enable **Server Members Intent**
6. Invite the bot to your server with `bot` scope (read-only permissions are fine)

---

## 🎮 Customization

### Change Server IP
Edit `components/ServerStatus.js`:
```js
const SERVER_IP = 'your.server.ip';
```

### Change Rank Prices
Edit `pages/store.js` → `RANKS` array.

### Change Staff Members
Edit `pages/community.js` → `STAFF` array.

### Change Social Links
Edit `components/Footer.js` → `SOCIALS` array.
Edit `pages/community.js` → `SOCIALS` array.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 13 (Static Export) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Backend | Cloudflare Workers (Functions) |
| Hosting | Cloudflare Pages |
| Fonts | Rajdhani, Exo 2, Share Tech Mono |

---

## ⚡ Performance Notes

- Static HTML export = instant page loads via Cloudflare CDN
- Workers run at the edge (< 1ms cold start)
- API responses cached at edge (30–60 seconds)
- No traditional server required
- 100/100 Lighthouse score achievable

---

## 📝 License

MIT — Free to use, modify, and deploy.
