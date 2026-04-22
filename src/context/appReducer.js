import { DEFAULT_FILTERS, STORAGE_KEYS } from "../utils/constants";

function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  } catch (e) {
    console.warn("Failed to save transactions to localStorage:", e);
  }
}

export const initialState = {
  transactions: [],
  role: "admin",
  theme: "light",
  filters: { ...DEFAULT_FILTERS },
  currentPage: 1,
  itemsPerPage: 10,
};

export function appReducer(state, action) {
  switch (action.type) {
    case "LOAD_DATA": {
      return { ...state, transactions: action.payload };
    }

    case "ADD_TRANSACTION": {
      const newTransaction = {
        ...action.payload,
        id: crypto.randomUUID(),
      };
      const updated = [newTransaction, ...state.transactions];
      saveTransactions(updated);
      return { ...state, transactions: updated };
    }

    case "EDIT_TRANSACTION": {
      const updated = state.transactions.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload } : t
      );
      saveTransactions(updated);
      return { ...state, transactions: updated };
    }

    case "DELETE_TRANSACTION": {
      const updated = state.transactions.filter((t) => t.id !== action.payload);
      saveTransactions(updated);
      const totalPages = Math.ceil(updated.length / state.itemsPerPage) || 1;
      const currentPage = state.currentPage > totalPages ? totalPages : state.currentPage;
      return { ...state, transactions: updated, currentPage };
    }

    case "SET_ROLE": {
      try {
        localStorage.setItem(STORAGE_KEYS.ROLE, action.payload);
      } catch (e) { /* ignore */ }
      return { ...state, role: action.payload };
    }

    case "SET_THEME": {
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, action.payload);
      } catch (e) { /* ignore */ }
      if (action.payload === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return { ...state, theme: action.payload };
    }

    case "SET_FILTER": {
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
        currentPage: 1,
      };
    }

    case "RESET_FILTERS": {
      return { ...state, filters: { ...DEFAULT_FILTERS }, currentPage: 1 };
    }

    case "SET_PAGE": {
      return { ...state, currentPage: action.payload };
    }

    default:
      return state;
  }
}
