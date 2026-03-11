# Sentra.AI - Retail Security OS

Sentra.AI is a mock mobile-first web application designed for retail security managers. It acts as a demo interface for an AI-powered surveillance platform, simulating features like real-time RTSP camera analysis, loitering detection, barcode scanning for inventory management, and store zone monitoring.

This project was built fully responsive, specifically prioritizing mobile design (375px - 430px), featuring a startup-grade UI, smooth animations, and theming.

**Note:** This is a UI prototype/demo and does not perform actual RTSP video streaming or real machine learning analysis. It is designed to illustrate the user experience out in the field.

---

## 📱 Features

- **Dashboard:** At-a-glance store status, alert statistics, and risk distribution progress.
- **Alert Feed:** Swipe-capable alert cards (Reject / Solve) with risk-level filtering.
- **Incident Drilldown:** Detailed view of suspicious activity alerts with timeline, mock video playback, and confidence scoring.
- **Barcode Scanner:** Mock fullscreen camera view with an animated scanning frame and bottom sheet results.
- **Inventory Tracking:** Categorized inventory view identifying items approaching expiration.
- **Zone Monitoring:** Interactive 3x2 grid of store sections detailing people counts, average times, and active alerts.
- **Settings & Theming:** Integrated Light/Dark modes, language selection UI, and notification toggles.

---

## 🛠 Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Theming:** [next-themes](https://github.com/pacocoursey/next-themes)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have Node.js (v18+) and `npm` installed.

### Installation

1. Clone or download the repository.
2. Navigate to the project directory:
   ```bash
   cd sentra_mobile
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

*Recommendation:* View this application using Mobile Viewport Emulation in Chrome DevTools (e.g., iPhone 14 Pro size) for the optimal intended experience. On a desktop browser, the interface is styled to center in a mobile-proportioned container.

---

## 📂 Project Structure

```
sentra_mobile/
├── app/
│   ├── alerts/          # Alert Feed & Detail Screens
│   ├── api/             # Mock Backend Endpoints
│   ├── inventory/       # Expiration & Inventory Screen
│   ├── monitor/         # Store Map & Monitoring Screen
│   ├── scanner/         # Fullscreen Scanner Mock
│   ├── settings/        # App Preferences & Theme Toggle
│   ├── globals.css      # Core Tailwind and Theme Variables
│   ├── layout.tsx       # Root Provider and Mobile Wrapper
│   └── page.tsx         # Home Dashboard
├── components/
│   ├── features/        # High-level specific components (AppHeader, BottomNav)
│   ├── providers/       # ThemeProvider wrapper
│   └── ui/              # Base reusable blocks (Button, Card, Badge, etc.)
└── lib/
    ├── store.ts         # Global Zustand state definition
    └── utils.ts         # Utility functions (cn tailwind merge)
```

---

## 🎨 Design System

The app utilizes a custom styling scheme based on the technical specification:
- **Primary:** `#2563EB`
- **Dark Mode Card Surfaces:** `#111827`
- **Semantic Colors:** Emerald Green for Success, Amber for Warning, Red for Danger.
- **Radii:** Consistently uses 20px / 24px border radii for modern soft-cornered aesthetics.
