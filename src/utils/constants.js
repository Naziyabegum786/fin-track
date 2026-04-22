export const ITEMS_PER_PAGE = 10;

export const SORT_OPTIONS = [
  { value: "date", label: "Date" },
  { value: "amount", label: "Amount" },
  { value: "description", label: "Description" },
];

export const DEFAULT_FILTERS = {
  search: "",
  category: "all",
  type: "all",
  dateRange: { start: null, end: null },
  sortBy: "date",
  sortOrder: "desc",
};

export const STORAGE_KEYS = {
  TRANSACTIONS: "fintrack_transactions",
  THEME: "fintrack_theme",
  ROLE: "fintrack_role",
};
