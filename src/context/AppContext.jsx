import { createContext, useContext, useReducer, useEffect } from "react";
import { appReducer, initialState } from "./appReducer";
import { MOCK_TRANSACTIONS } from "../data/mockData";
import { STORAGE_KEYS } from "../utils/constants";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Load transactions
    let transactions;
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (stored) {
        transactions = JSON.parse(stored);
        if (!Array.isArray(transactions)) throw new Error("Invalid data");
      }
    } catch (e) {
      transactions = null;
    }
    dispatch({ type: "LOAD_DATA", payload: transactions || MOCK_TRANSACTIONS });

    // Load theme
    try {
      const theme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
      dispatch({ type: "SET_THEME", payload: theme });
    } catch (e) { /* ignore */ }

    // Load role
    try {
      const role = localStorage.getItem(STORAGE_KEYS.ROLE) || "admin";
      dispatch({ type: "SET_ROLE", payload: role });
    } catch (e) { /* ignore */ }
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
