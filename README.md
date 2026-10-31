# DSA Revision Tracker

A modern, high-performance Data Structures & Algorithms revision tracker built with **React**, **Vite**, **Tailwind CSS**, and **Zustand**. It leverages a scientifically-grounded **Spaced Repetition System (SRS)** (2-7-21 interval curve) to help software engineers retain problem-solving patterns and conquer technical coding interviews.

---

## 🌟 Key Features

- **Spaced Repetition Engine (SRS)**: Automatically schedules subsequent revision dates (Revision 1 at +2 days, Revision 2 at +7 days, Revision 3 at +21 days) based on actual completion dates. Intervals are fully customizable in Settings.
- **Intelligent Dashboard**: Highlights overdue problems, questions due today, streak counter, and offers quick mark-done workflows with celebratory confetti.
- **Comprehensive Question Bank**: Filter by topic (Arrays, Dynamic Programming, Graphs, etc.), difficulty (Easy, Medium, Hard), or SRS status (New, Rev 1 Due, Rev 2 Due, Rev 3 Due, Mastered).
- **Global Search & Shortcuts**: Press <kbd>Ctrl</kbd> + <kbd>K</kbd> / <kbd>Cmd</kbd> + <kbd>K</kbd> anywhere to immediately focus problem search.
- **Bulk Operations**: Multi-select problems to batch mark revisions as completed or batch remove entries.
- **Visual Analytics**:
  - GitHub-style 365-day activity heatmap
  - Topic-wise mastery and distribution charts
  - Difficulty distribution with dynamic Recharts graphs
  - Daily problem-solving streaks
- **Complete Data Portability**:
  - Export all questions or only due questions as clean CSV spreadsheets
  - Full JSON backup and one-click database restore
  - CSV question import with error validation

---

## 🏗️ Project Architecture & Directory Structure

```
dsa-tracker/
├── jsconfig.json             # Path alias (@/*) mapping for IDE autocompletion
├── index.html                # Vite HTML entry point
├── package.json              # Project dependencies & npm scripts
├── postcss.config.js         # PostCSS configuration
├── tailwind.config.js        # Custom Tailwind design tokens & dark theme
├── vite.config.js            # Vite configuration with @ path alias resolution
├── tests/
│   └── verification.test.mjs # Automated SRS math and status transition test suite
└── src/
    ├── main.jsx              # React DOM entry point
    ├── App.jsx               # Root application component
    ├── index.css             # Tailwind base styles and CSS variables
    ├── components/
    │   ├── index.js          # Master components barrel export
    │   ├── common/           # Reusable UI primitives
    │   │   ├── index.js
    │   │   ├── Badge.jsx
    │   │   ├── Button.jsx
    │   │   ├── ConfidenceStars.jsx
    │   │   ├── Modal.jsx
    │   │   ├── ProgressBar.jsx
    │   │   └── Toast.jsx
    │   ├── dashboard/        # Dashboard view & review cards
    │   │   ├── index.js
    │   │   ├── DashboardView.jsx
    │   │   ├── DueCard.jsx
    │   │   ├── MarkDoneModal.jsx
    │   │   ├── OverdueBanner.jsx
    │   │   └── StatCards.jsx
    │   ├── layout/           # App shell, navigation, header
    │   │   ├── index.js
    │   │   ├── AppLayout.jsx
    │   │   ├── Header.jsx
    │   │   └── Sidebar.jsx
    │   ├── questions/        # Question table, filters, modal
    │   │   ├── index.js
    │   │   ├── AddQuestionModal.jsx
    │   │   ├── BulkActionBar.jsx
    │   │   ├── QuestionFilters.jsx
    │   │   ├── QuestionRow.jsx
    │   │   └── QuestionTable.jsx
    │   ├── settings/         # Interval settings, CSV/JSON backup & import
    │   │   ├── index.js
    │   │   ├── ImportModal.jsx
    │   │   └── SettingsView.jsx
    │   └── stats/            # Analytics, Heatmap, Recharts visualizers
    │       ├── index.js
    │       ├── ActivityHeatmap.jsx
    │       └── StatsView.jsx
    ├── store/                # State management
    │   ├── index.js
    │   └── useTrackerStore.js # Zustand store with localStorage persistence
    └── utils/                # Pure utilities & domain logic
        ├── index.js
        ├── csvHelper.js      # CSV and JSON import/export
        ├── dateHelper.js     # Date math and formatting (Day.js)
        ├── seedData.js       # Preloaded high-yield interview problems
        └── srsScheduler.js   # Spaced repetition scheduling math
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Installation

```bash
# Clone or navigate to the repository
cd dsa-tracker

# Install dependencies
npm install
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server on `http://localhost:3000` |
| `npm run build` | Compiles and bundles production-ready assets into `dist/` |
| `npm run preview` | Locally serves the production build from `dist/` |
| `npm test` | Runs the automated SRS scheduling & verification test suite |

---

## 🧠 Spaced Repetition System (SRS) Schedule

1. **Initial Solve (`Day 0`)**: Problem is solved and logged. Initial status: `New`.
2. **Revision 1 (`Day +2`)**: Scheduled 2 days after the initial solve.
3. **Revision 2 (`Rev1 Done + 7 days`)**: Scheduled 7 days after Revision 1 is completed.
4. **Revision 3 (`Rev2 Done + 21 days`)**: Scheduled 21 days after Revision 2 is completed.
5. **Mastery (`100%`)**: Once Revision 3 is completed, the question transitions to `Mastered`.

*Note: In the Settings view, you can configure the exact number of days for intervals 1, 2, and 3 according to your preferred study rhythm.*

---

## 🛡️ License

MIT License. Built for ambitious software engineers mastering DSA.
