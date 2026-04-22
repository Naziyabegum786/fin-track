import { useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";

export function useTransactions() {
  const { state, dispatch } = useAppContext();
  const { transactions, filters, currentPage, itemsPerPage } = state;

  const filtered = useMemo(() => {
    let result = [...transactions];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((t) => {
        const cat = CATEGORIES.find((c) => c.id === t.category);
        return (
          t.description.toLowerCase().includes(q) ||
          (cat && cat.label.toLowerCase().includes(q)) ||
          (t.note && t.note.toLowerCase().includes(q))
        );
      });
    }

    // Category filter
    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }

    // Type filter
    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    // Date range
    if (filters.dateRange.start) {
      result = result.filter((t) => t.date >= filters.dateRange.start);
    }
    if (filters.dateRange.end) {
      result = result.filter((t) => t.date <= filters.dateRange.end);
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      switch (filters.sortBy) {
        case "date":
          cmp = a.date.localeCompare(b.date);
          break;
        case "amount":
          cmp = a.amount - b.amount;
          break;
        case "description":
          cmp = a.description.localeCompare(b.description);
          break;
        default:
          cmp = a.date.localeCompare(b.date);
      }
      return filters.sortOrder === "desc" ? -cmp : cmp;
    });

    return result;
  }, [transactions, filters]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expense;
    const savingsRate = income > 0 ? ((income - expense) / income) * 100 : null;
    return { income, expense, balance, savingsRate };
  }, [transactions]);

  const addTransaction = (data) => dispatch({ type: "ADD_TRANSACTION", payload: data });
  const editTransaction = (data) => dispatch({ type: "EDIT_TRANSACTION", payload: data });
  const deleteTransaction = (id) => dispatch({ type: "DELETE_TRANSACTION", payload: id });

  return {
    transactions,
    filtered,
    paginated,
    totals,
    totalPages,
    currentPage,
    addTransaction,
    editTransaction,
    deleteTransaction,
  };
}
