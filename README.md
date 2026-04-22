# FinTrack — Personal Finance Dashboard

**Developer:** Shafa Mahin
**Stack:** React 18 + Vite + Recharts + Framer Motion + CSS Modules

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

Production build:

```bash
npm run build
npm run preview
```

---

## What This App Does

FinTrack is a fully responsive personal finance dashboard with three pages:

| Page | What It Shows |
|------|--------------|
| **Dashboard** | Summary cards (balance, income, expenses, savings rate), balance trend area chart, spending donut chart, income vs expense bar chart, recent transactions |
| **Transactions** | Full CRUD — add, edit, delete. Debounced search, filter by category/type/date, sort, paginate (10/page). Export to CSV or JSON |
| **Insights** | 8 insight cards, top categories with progress bars, monthly comparison, spending heatmap by day of week |

---

## Key Features to Evaluate

### 1. Responsive Design (Mobile-First)

Resize the browser to see layouts adapt:

| Breakpoint | What Changes |
|-----------|-------------|
| **Phone** (< 768px) | Bottom tab nav, card-based transactions, collapsible filters, full-screen modals, FAB button |
| **Tablet** (768–1023px) | Slim sidebar (64px, expands on hover), table layout, centered modals |
| **Desktop** (>= 1024px) | Full sidebar (240px), 4-column summary cards, side-by-side charts |

### 2. Dark Mode

Click the **Sun/Moon icon** in the header. A single `html.dark` class toggles ~30 CSS variables — the entire UI switches instantly. Persists in localStorage.

### 3. Role-Based UI (Admin / Viewer)

Click the **Admin/Viewer badge** in the header.

| Feature | Admin | Viewer |
|---------|-------|--------|
| Add / Edit / Delete | Yes | Hidden |
| View data & charts | Yes | Yes |
| "View Only" badge | No | Shown |

### 4. State Management

No external library — pure `useContext` + `useReducer`. 8 reducer actions, auto-sync to localStorage, fallback to mock data if corrupted.

### 5. Form Validation

Try the Add Transaction form:
- Empty fields → inline errors on blur + submit
- Amount 0 or > 10,00,000 → blocked
- Future date → blocked
- Switching type auto-updates category dropdown

### 6. Search & Filters

- Debounced search (300ms) across description, category, notes
- Category, type, date range, sort filters
- Result count updates live
- Reset button appears only when filters are active

### 7. Data Export

Export button on Transactions page → CSV or JSON. Exports currently filtered data with dated filename.

### 8. Charts (Recharts)

All in `<ResponsiveContainer>` — no fixed widths. Area chart, donut, grouped bar, and custom heatmap.

### 9. Animations (Framer Motion)

Page transitions (fade + slide), staggered card entrances, hover lift effects, responsive modal animations.

### 10. Edge Cases Handled

| Scenario | Handling |
|----------|---------|
| No transactions | EmptyState (different message for admin vs viewer) |
| No filter/search results | Helpful message + Reset button |
| All income, no expenses | Savings = 100%, empty expense charts |
| All expenses, no income | Red negative balance, savings = N/A |
| Long descriptions | Truncated with ellipsis |
| Large amounts | Indian format: ₹1,23,45,678 |
| Corrupted localStorage | Silent fallback to mock data |
| Delete last item on page | Auto-navigates to previous page |
| 320px screen | No overflow, 2-column cards fit |

---

## Tech Stack & Why

| Choice | Reason |
|--------|--------|
| **React 18 + Vite** | Fast dev server with HMR, modern build tooling |
| **CSS Modules** | Scoped styles, no class collisions, clean separation from logic |
| **CSS Custom Properties** | Design tokens in one place, instant theme switching |
| **Recharts** | Declarative React charting with responsive containers |
| **Framer Motion** | Declarative animations, beginner-friendly API |
| **Lucide React** | Lightweight tree-shakable icons |
| **useReducer + Context** | Native React — no Redux overhead for this scale |
| **localStorage** | Persistence without a backend |
| **Intl.NumberFormat** | Native INR formatting — no moment.js or numeral.js |
| **crypto.randomUUID()** | Built-in UUID generation — no library needed |

---

## Project Structure

```
src/
├── main.jsx                     Entry point
├── App.jsx                      Root — page routing via useState
├── index.css                    Global CSS imports
│
├── styles/                      Design system
│   ├── variables.css            All tokens (light + dark theme)
│   ├── reset.css                CSS reset
│   ├── typography.css           Google Fonts
│   └── animations.css           @keyframes
│
├── context/                     State management
│   ├── AppContext.jsx            Provider + useAppContext hook
│   └── appReducer.js            8 actions + localStorage sync
│
├── data/
│   └── mockData.js              12 categories + 60 transactions (Oct '25 – Mar '26)
│
├── hooks/
│   ├── useTransactions.js       Filtered, sorted, paginated data + totals
│   ├── useInsights.js           Derived analytics
│   ├── useMediaQuery.js         "mobile" | "tablet" | "desktop"
│   └── useLocalStorage.js       Generic localStorage hook
│
├── utils/
│   ├── formatters.js            Currency, date, percentage formatting
│   ├── constants.js             Defaults, keys, options
│   └── exportData.js            CSV + JSON export
│
├── components/
│   ├── layout/                  AppLayout, Sidebar, Header, Footer, MobileBottomNav, PageWrapper
│   ├── dashboard/               SummaryCards, BalanceTrendChart, SpendingDonut, IncomeVsExpenseBar, RecentTransactions
│   ├── transactions/            TransactionList, TransactionRow, TransactionCard, TransactionForm, TransactionFilters, TransactionSearch, DeleteConfirm
│   ├── insights/                InsightCard, TopCategories, MonthlyComparison, SpendingHeatmap
│   └── shared/                  Modal, Badge, EmptyState, ThemeToggle, RoleSwitcher, ExportButton, ConfirmDialog, Pagination, SkeletonLoader, ErrorBoundary
│
└── pages/
    ├── DashboardPage.jsx
    ├── TransactionsPage.jsx
    └── InsightsPage.jsx
```

---

## How to Explore the Code

1. **`src/App.jsx`** — Page routing (state-based, no react-router)
2. **`src/context/appReducer.js`** — All state actions in one file
3. **`src/hooks/useTransactions.js`** — Filtering, sorting, pagination logic
4. **`src/hooks/useInsights.js`** — How analytics are derived from raw data
5. **`src/styles/variables.css`** — The entire design system

Every component follows the same pattern:
- `ComponentName.jsx` — Logic + JSX
- `ComponentName.module.css` — Scoped styles with mobile → tablet → desktop breakpoints

---

## Evaluation Checklist

| Criteria | Where to Verify |
|----------|----------------|
| Responsive design | Resize from 320px to 1920px — adapts at 768px and 1024px |
| Component architecture | `src/components/` — layout, dashboard, transactions, insights, shared |
| State management | `src/context/` — useReducer with 8 actions |
| Code readability | Any component — small focused files, clear naming |
| Styling approach | Any `.module.css` — CSS Modules + design tokens |
| Data handling | `useTransactions.js` — memoized filtering and pagination |
| Form validation | Add/Edit form — inline validation on blur and submit |
| Error handling | ErrorBoundary, localStorage try-catch, empty states |
| Accessibility | Semantic HTML, aria-labels, keyboard nav (Tab, Enter, Escape) |
| Performance | useMemo for filtering, React.memo on list items, debounced search |
| Persistence | Refresh page — data, theme, role preserved |
| Dark mode | Toggle theme — CSS variable swap, no JS styling |
| Edge cases | Delete all data, search nonsense, narrow viewport — all handled |

---

**Designed & Developed by Shafa Mahin**
