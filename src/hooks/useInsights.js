import { useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";
import { getMonthKey, getMonthYear } from "../utils/formatters";

export function useInsights() {
  const { state } = useAppContext();
  const { transactions } = state;

  return useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const incomes = transactions.filter((t) => t.type === "income");

    // Category spending
    const categorySpending = {};
    expenses.forEach((t) => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });

    const sortedCategories = Object.entries(categorySpending)
      .map(([id, total]) => {
        const cat = CATEGORIES.find((c) => c.id === id);
        return { id, label: cat?.label || id, color: cat?.color || "#6B7280", total };
      })
      .sort((a, b) => b.total - a.total);

    const highestCategory = sortedCategories[0] || null;
    const lowestCategory = sortedCategories[sortedCategories.length - 1] || null;

    // Average transaction
    const avgTransaction = transactions.length > 0
      ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length
      : 0;

    // Biggest single transaction
    const biggestTransaction = transactions.length > 0
      ? transactions.reduce((max, t) => (t.amount > max.amount ? t : max), transactions[0])
      : null;

    // Monthly data
    const monthlyData = {};
    transactions.forEach((t) => {
      const key = getMonthKey(t.date);
      if (!monthlyData[key]) {
        monthlyData[key] = { month: key, label: getMonthYear(t.date), income: 0, expense: 0 };
      }
      if (t.type === "income") {
        monthlyData[key].income += t.amount;
      } else {
        monthlyData[key].expense += t.amount;
      }
    });
    const monthlyArray = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));

    // Income/Expense ratio
    const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    const incomeExpenseRatio = totalExpense > 0 ? totalIncome / totalExpense : null;

    // Most active day of week
    const dayCount = [0, 0, 0, 0, 0, 0, 0];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    transactions.forEach((t) => {
      const day = new Date(t.date).getDay();
      dayCount[day]++;
    });
    const mostActiveDay = dayNames[dayCount.indexOf(Math.max(...dayCount))];

    // Spending pattern (weekday vs weekend)
    let weekdaySpend = 0;
    let weekendSpend = 0;
    expenses.forEach((t) => {
      const day = new Date(t.date).getDay();
      if (day === 0 || day === 6) {
        weekendSpend += t.amount;
      } else {
        weekdaySpend += t.amount;
      }
    });

    // Balance trend (cumulative)
    const sortedAll = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
    let cumulative = 0;
    const balanceTrend = [];
    const seenMonths = new Set();
    sortedAll.forEach((t) => {
      cumulative += t.type === "income" ? t.amount : -t.amount;
      const key = getMonthKey(t.date);
      if (!seenMonths.has(key)) {
        seenMonths.add(key);
      }
      // Update the latest entry for this month
      const existing = balanceTrend.find((b) => b.month === key);
      if (existing) {
        existing.balance = cumulative;
      } else {
        balanceTrend.push({ month: key, label: getMonthYear(t.date), balance: cumulative });
      }
    });

    // Spending by category for donut chart (top 6 + other)
    const donutData = sortedCategories.slice(0, 6).map((c) => ({
      name: c.label,
      value: c.total,
      color: c.color,
    }));
    if (sortedCategories.length > 6) {
      const otherTotal = sortedCategories.slice(6).reduce((sum, c) => sum + c.total, 0);
      donutData.push({ name: "Other", value: otherTotal, color: "#6B7280" });
    }

    return {
      highestCategory,
      lowestCategory,
      avgTransaction,
      biggestTransaction,
      monthlyArray,
      incomeExpenseRatio,
      mostActiveDay,
      weekdaySpend,
      weekendSpend,
      balanceTrend,
      donutData,
      sortedCategories,
      totalIncome,
      totalExpense,
    };
  }, [transactions]);
}
