# 🌍 Sicchy Tours

**AI-Powered Web3 Travel Experience Marketplace**

A full-stack React application inspired by Viator — featuring AI concierge, NFT bookings, 10-language support, and Hedera blockchain integration.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Auth | Sign in / Sign up with social login (Google, Facebook, Apple) |
| 🌐 10 Languages | EN, FR, DE, ES, IT, JA, ZH, AR, PT, KO — full UI translation |
| 🧭 Explore | Browse 8 cities, filter by category, live search |
| 🎴 Experience Cards | Ratings, reviews, badges, wishlist hearts |
| 📄 Detail Page | Overview, Highlights, Reviews tabs |
| 🤖 AI Insider Tips | Real Claude AI tips per experience |
| 🤖 AI Review Summary | Claude summarises traveller reviews |
| 📅 Booking Flow | Date + guest picker → NFT mint confirmation |
| ⛓️ NFT Tickets | Hedera Hashgraph simulation (transferable, resellable) |
| 🤖 AI Concierge | Full chat interface powered by Claude |
| 🗺️ AI Trip Planner | Multi-day itinerary generator |
| 🤍 Wishlist | Save and manage favourite experiences |
| 🎫 My Trips | Booking history, NFT wallet, RoamTokens |
| 👤 Profile | Preferences, language switcher, account settings |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## 🗂️ File Structure

```
sicchy-tours/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                  # App entry point
    ├── App.jsx                   # Router / screen switcher
    ├── styles/
    │   └── global.css            # CSS variables, animations
    ├── data/
    │   ├── experiences.js        # Experience & city data
    │   └── i18n.js               # 10-language translations
    ├── utils/
    │   └── api.js                # Anthropic Claude API helpers
    ├── hooks/
    │   └── useApp.jsx            # Global state context
    └── components/
        ├── auth/
        │   └── AuthScreen.jsx    # Sign in / Sign up
        ├── layout/
        │   ├── UI.jsx            # Shared components (Btn, Card, Toast…)
        │   ├── TopBar.jsx        # Header with language picker
        │   └── BottomNav.jsx     # Bottom navigation
        ├── marketplace/
        │   ├── HomeScreen.jsx    # Explore / search
        │   ├── ExpCard.jsx       # Experience card
        │   ├── DetailScreen.jsx  # Experience detail + booking bar
        │   ├── WishlistScreen.jsx
        │   ├── MyTripsScreen.jsx # Bookings + NFT wallet
        │   └── ProfileScreen.jsx # Profile + AI trip planner
        ├── booking/
        │   └── BookingScreen.jsx # Checkout + NFT mint
        └── ai/
            └── ChatOverlay.jsx   # AI concierge chat
```

---

## 🤖 AI Features (Claude API)

The app calls `claude-sonnet-4-6` for:
- **AI Insider Tips** — per-experience travel tips
- **AI Review Summary** — aggregated review insights
- **AI Concierge Chat** — multi-turn travel assistant
- **AI Trip Planner** — day-by-day itinerary generation
- **Trip Insight** — smart advice for booked trips

The Anthropic API key is handled by the Claude.ai artifact environment. When deploying to your own server, add your key to a `.env` file:

```env
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

And update `src/utils/api.js` to read:
```js
headers: {
  'Content-Type': 'application/json',
  'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
  'anthropic-version': '2023-06-01',
}
```

---

## 🌐 Languages Supported

English · Français · Deutsch · Español · Italiano · 日本語 · 中文 · العربية · Português · 한국어

---

## ⛓️ Hedera Web3

NFT bookings are simulated with realistic Hedera token IDs (`0.0.XXXXXXX`). To connect a real Hedera testnet:
1. Install `@hashgraph/sdk`
2. Replace the mock mint in `BookingScreen.jsx` with `TokenMintTransaction`
3. Connect HashPack wallet via WalletConnect

---

## 🎨 Design

- **Colours:** Indigo `#1E1B4B` + Emerald `#059669` + White
- **Typography:** Sora (display) + Inter (body)
- **Style:** Glassmorphism-inspired, mobile-first, max-width 680px

---

## 📄 License

MIT — free to use, fork, and build on.
