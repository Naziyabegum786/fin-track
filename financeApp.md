# FinTrack — Personal Finance Dashboard

**Developer:** Shafa Mahin
**Live Stack:** React 18 + Vite + Recharts + Framer Motion + CSS Modules

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

---

## What This App Does

FinTrack is a fully responsive personal finance dashboard with three main pages:

| Page | What It Shows |
|------|--------------|
| **Dashboard** | Summary cards (balance, income, expenses, savings rate), balance trend area chart, spending donut chart, income vs expense grouped bar chart, recent transactions |
| **Transactions** | Full CRUD — add, edit, delete transactions. Search (debounced 300ms), filter by category/type/date range, sort, paginate (10/page). Export to CSV or JSON |
| **Insights** | 8 insight cards (highest/lowest category, avg transaction, biggest transaction, monthly trend, income/expense ratio, most active day, spending pattern), top categories with progress bars, monthly comparison, spending heatmap by day of week |

---

## Key Features to Evaluate

### 1. Responsive Design (Mobile-First)

The app is built mobile-first with three breakpoints. Resize the browser to test:

| Breakpoint | What Changes |
|-----------|-------------|
| **Phone** (< 768px) | Bottom tab navigation, transactions shown as cards, collapsible filter panel, full-screen modals, FAB for adding transactions |
| **Tablet** (768px–1023px) | Slim sidebar (64px, expands on hover), table layout for transactions, centered modals |
| **Desktop** (>= 1024px) | Full sidebar (240px with labels), 4-column summary cards, side-by-side chart layout, all table columns visible |

**Test it:** Open DevTools > Toggle device toolbar, or resize the window.

### 2. Dark Mode

Click the **Sun/Moon icon** in the header. The entire UI switches themes via CSS custom properties — no JS style manipulation. Theme persists in localStorage.

**How it works:** A single `html.dark` class toggles ~30 CSS variables in `src/styles/variables.css`. Every component reads these variables, so the theme switch is instant.

### 3. Role-Based UI (Admin / Viewer)

Click the **Admin/Viewer badge** in the header to toggle roles.

| Feature | Admin | Viewer |
|---------|-------|--------|
| Add transaction | Yes (button + FAB) | Hidden |
| Edit transaction | Yes (pencil icon) | Hidden |
| Delete transaction | Yes (trash icon) | Hidden |
| View data, charts, insights | Yes | Yes |
| "View Only" badge | No | Shown in header |

Role persists in localStorage across refreshes.

### 4. State Management (Context + useReducer)

No external state library. The entire app state is managed with React's built-in `useContext` + `useReducer`:

```
src/context/
  AppContext.jsx    — Provider + custom hook
  appReducer.js    — 8 actions: ADD/EDIT/DELETE_TRANSACTION, SET_ROLE, SET_THEME, SET_FILTER, RESET_FILTERS, SET_PAGE, LOAD_DATA
```

All transaction changes auto-sync to `localStorage`. On page refresh, data loads from localStorage (with JSON.parse error fallback to mock data).

### 5. Form Validation

Open the Add Transaction form and try:
- Submit with empty fields — see inline error messages
- Type a description under 2 chars — validation on blur
- Enter amount 0 or negative — blocked
- Enter amount over 10,00,000 — blocked
- Pick a future date — blocked
- Type a note over 200 chars — blocked
- Change type from expense to income — category dropdown auto-updates

### 6. Search & Filters

On the Transactions page:
- **Search** is debounced (300ms) — searches description, category label, and notes
- **Filters** — category, type, date range, sort by, sort order
- **Result count** updates in real-time
- **Reset button** appears only when filters are active
- All filtering uses `useMemo` for performance — no unnecessary re-renders

### 7. Data Export

Click **Export** on the Transactions page — choose CSV or JSON. Exports the currently filtered transactions (not all data). Filename includes today's date.

### 8. Charts (Recharts)

All charts are in `<ResponsiveContainer>` — they resize with the viewport. No fixed pixel widths.

| Chart | Type | Location |
|-------|------|----------|
| Balance Trend | Area chart with gradient fill | Dashboard |
| Spending Breakdown | Donut chart with center total | Dashboard |
| Income vs Expenses | Grouped bar chart | Dashboard |
| Spending Heatmap | Custom bar visualization | Insights |

### 9. Animations (Framer Motion)

- Page transitions: fade + slide up
- Summary cards: staggered entrance (80ms delay)
- Card hover: lift 2px + shadow deepens
- Modal: backdrop fade + slide-up (mobile) / scale-in (desktop)

### 10. Edge Cases Handled

| Scenario | What Happens |
|----------|-------------|
| No transactions | EmptyState with appropriate message for admin vs viewer |
| No filter results | "No transactions match your filters" + Reset button |
| No search results | "No results for '[query]'" message |
| All income, no expenses | Charts show empty state, savings = 100% |
| All expenses, no income | Balance shows negative (red), savings = N/A |
| Very long description | Truncated with ellipsis |
| Large amounts | Indian format: ₹1,23,45,678 |
| localStorage corrupted | Falls back to mock data silently |
| Delete last item on page | Auto-navigates to previous page |
| 320px screen | 2-column cards still fit, no overflow |

---

## Tech Stack & Why

| Choice | Reason |
|--------|--------|
| **React 18 + Vite** | Fast dev server, HMR, modern build tooling |
| **CSS Modules** | Scoped styles per component — no class collisions, separation of concerns, easy to read |
| **CSS Custom Properties** | Design tokens in one place, theme switching with a single class toggle |
| **Recharts** | React-native charting, declarative API, responsive containers |
| **Framer Motion** | Declarative animations, staggered entrances, layout transitions |
| **Lucide React** | Lightweight, tree-shakable icon set |
| **useReducer + Context** | Native React state management — no Redux overhead for this scale |
| **localStorage** | Data persistence without a backend |
| **Intl.NumberFormat / DateTimeFormat** | Native browser APIs for INR formatting and dates — no moment.js needed |
| **crypto.randomUUID()** | Built-in browser UUID generation — no library needed |

---

## Project Structure

```
src/
├── main.jsx                          Entry point
├── App.jsx                           Root component — page routing
├── index.css                         Global CSS imports
│
├── styles/
│   ├── variables.css                 Design tokens (colors, spacing, shadows — light + dark)
│   ├── reset.css                     CSS reset / normalize
│   ├── typography.css                Google Fonts (Plus Jakarta Sans + DM Sans)
│   └── animations.css                @keyframes (fadeIn, slideUp, pulse, shimmer, etc.)
│
├── context/
│   ├── AppContext.jsx                React Context provider + useAppContext hook
│   └── appReducer.js                Reducer with 8 actions + localStorage sync
│
├── data/
│   └── mockData.js                  12 categories + 60 transactions (Oct 2025 – Mar 2026)
│
├── hooks/
│   ├── useTransactions.js           Filtered, sorted, paginated transactions + totals
│   ├── useInsights.js               Derived analytics (categories, trends, heatmap data)
│   ├── useMediaQuery.js             Returns "mobile" | "tablet" | "desktop"
│   └── useLocalStorage.js           Generic localStorage hook
│
├── utils/
│   ├── formatters.js                INR currency, date, percentage formatting
│   ├── constants.js                 Filter defaults, storage keys, sort options
│   └── exportData.js                CSV + JSON export with browser download
│
├── components/
│   ├── layout/                      AppLayout, Sidebar, Header, MobileBottomNav, Footer, PageWrapper
│   ├── dashboard/                   SummaryCards, BalanceTrendChart, SpendingDonut, IncomeVsExpenseBar, RecentTransactions
│   ├── transactions/                TransactionList, TransactionRow, TransactionCard, TransactionForm, TransactionFilters, TransactionSearch, DeleteConfirm
│   ├── insights/                    InsightCard, TopCategories, MonthlyComparison, SpendingHeatmap
│   └── shared/                      Modal, Badge, EmptyState, ThemeToggle, RoleSwitcher, ExportButton, ConfirmDialog, Pagination, SkeletonLoader, ErrorBoundary
│
└── pages/
    ├── DashboardPage.jsx
    ├── TransactionsPage.jsx
    └── InsightsPage.jsx
```

---

## How to Explore the Code

**Start here:**
1. `src/App.jsx` — See how pages are routed (simple state-based, no react-router)
2. `src/context/appReducer.js` — All state actions in one file
3. `src/hooks/useTransactions.js` — Filtering, sorting, pagination logic
4. `src/hooks/useInsights.js` — How analytics are derived from raw transactions
5. `src/styles/variables.css` — The entire design system in CSS variables

**Component pattern:**
Every component follows the same structure:
- `ComponentName.jsx` — Logic + JSX
- `ComponentName.module.css` — Scoped styles with mobile → tablet → desktop breakpoints

**Responsive pattern:**
All CSS modules use mobile-first with `@media (min-width: 768px)` and `@media (min-width: 1024px)` overrides.

---

## Evaluation Checklist

| Criteria | Where to Check |
|----------|---------------|
| Responsive design | Resize browser from 320px to 1920px — layout adapts at 768px and 1024px |
| Component architecture | `src/components/` — clean separation into layout, dashboard, transactions, insights, shared |
| State management | `src/context/` — single source of truth with useReducer |
| Code readability | Any component — small, focused files, clear naming |
| Styling approach | Any `.module.css` — CSS Modules + design tokens, no Tailwind |
| Data handling | `src/hooks/useTransactions.js` — memoized filtering and pagination |
| Form validation | Add/Edit transaction form — inline validation on blur and submit |
| Error handling | `ErrorBoundary.jsx`, localStorage try-catch, empty states |
| Accessibility | Semantic HTML, aria-labels on icon buttons, keyboard navigation (Tab, Enter, Escape) |
| Performance | `useMemo` for filtering, `React.memo` on list items, debounced search, paginated rendering |
| Persistence | Refresh the page — data, theme, and role are preserved |
| Dark mode | Toggle theme — CSS variable swap, no JS style manipulation |
| Edge cases | Delete all transactions, search gibberish, narrow viewport — all handled gracefully |

---

**Built by Shafa Mahin**
