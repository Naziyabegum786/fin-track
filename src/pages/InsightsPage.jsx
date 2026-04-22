import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowBigUp,
  BarChart3,
  Percent,
  Calendar,
  Activity,
} from "lucide-react";
import { useInsights } from "../hooks/useInsights";
import { formatCurrency, formatPercent } from "../utils/formatters";
import PageWrapper from "../components/layout/PageWrapper";
import InsightCard from "../components/insights/InsightCard";
import TopCategories from "../components/insights/TopCategories";
import MonthlyComparison from "../components/insights/MonthlyComparison";
import SpendingHeatmap from "../components/insights/SpendingHeatmap";
import styles from "./InsightsPage.module.css";

export default function InsightsPage() {
  const {
    highestCategory,
    lowestCategory,
    avgTransaction,
    biggestTransaction,
    monthlyArray,
    incomeExpenseRatio,
    mostActiveDay,
    weekdaySpend,
    weekendSpend,
    totalIncome,
    totalExpense,
  } = useInsights();

  // Monthly trend comparison
  const lastTwo = monthlyArray.slice(-2);
  let trendText = "Not enough data";
  if (lastTwo.length === 2) {
    const diff = lastTwo[1].expense - lastTwo[0].expense;
    trendText = diff > 0
      ? `Spending up ${formatCurrency(diff)} from ${lastTwo[0].label}`
      : `Spending down ${formatCurrency(Math.abs(diff))} from ${lastTwo[0].label}`;
  }

  return (
    <PageWrapper title="Insights">
      <div className={styles.grid}>
        <InsightCard
          icon={TrendingUp}
          label="Highest Spending Category"
          value={highestCategory?.label || "N/A"}
          subtext={highestCategory ? formatCurrency(highestCategory.total) : undefined}
          color="#EF4444"
        />
        <InsightCard
          icon={TrendingDown}
          label="Lowest Spending Category"
          value={lowestCategory?.label || "N/A"}
          subtext={lowestCategory ? formatCurrency(lowestCategory.total) : undefined}
          color="#22C55E"
        />
        <InsightCard
          icon={DollarSign}
          label="Average Transaction"
          value={formatCurrency(avgTransaction)}
          color="#6366F1"
        />
        <InsightCard
          icon={ArrowBigUp}
          label="Biggest Transaction"
          value={biggestTransaction ? formatCurrency(biggestTransaction.amount) : "N/A"}
          subtext={biggestTransaction?.description}
          color="#F59E0B"
        />
        <InsightCard
          icon={BarChart3}
          label="Monthly Trend"
          value={trendText}
          color="#3B82F6"
        />
        <InsightCard
          icon={Percent}
          label="Income / Expense Ratio"
          value={incomeExpenseRatio !== null ? `${incomeExpenseRatio.toFixed(2)}x` : "N/A"}
          subtext={`${formatCurrency(totalIncome)} in / ${formatCurrency(totalExpense)} out`}
          color="#14B8A6"
        />
        <InsightCard
          icon={Calendar}
          label="Most Active Day"
          value={mostActiveDay}
          color="#8B5CF6"
        />
        <InsightCard
          icon={Activity}
          label="Spending Pattern"
          value={weekdaySpend > weekendSpend ? "Higher on weekdays" : "Higher on weekends"}
          subtext={`Weekday: ${formatCurrency(weekdaySpend)} / Weekend: ${formatCurrency(weekendSpend)}`}
          color="#EC4899"
        />
      </div>

      <div className={styles.sections}>
        <TopCategories />
        <SpendingHeatmap />
      </div>

      <div className={styles.comparison}>
        <MonthlyComparison />
      </div>
    </PageWrapper>
  );
}
