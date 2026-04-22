import { memo } from "react";
import { motion } from "framer-motion";
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency, formatPercent } from "../../utils/formatters";
import styles from "./SummaryCards.module.css";

const cards = [
  { key: "balance", label: "Total Balance", icon: Wallet, color: "var(--color-accent)" },
  { key: "income", label: "Total Income", icon: TrendingUp, color: "var(--color-income)" },
  { key: "expense", label: "Total Expenses", icon: TrendingDown, color: "var(--color-expense)" },
  { key: "savings", label: "Savings Rate", icon: PiggyBank, color: "var(--color-warning)" },
];

function SummaryCards() {
  const { totals } = useTransactions();

  function getValue(key) {
    switch (key) {
      case "balance": return formatCurrency(totals.balance);
      case "income": return formatCurrency(totals.income);
      case "expense": return formatCurrency(totals.expense);
      case "savings": return formatPercent(totals.savingsRate);
      default: return "—";
    }
  }

  return (
    <div className={styles.grid}>
      {cards.map((card, i) => (
        <motion.div
          key={card.key}
          className={styles.card}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.08 }}
        >
          <div className={styles.iconWrapper} style={{ background: `${card.color}15`, color: card.color }}>
            <card.icon size={20} />
          </div>
          <span className={styles.label}>{card.label}</span>
          <span className={`${styles.value} ${card.key === "balance" && totals.balance < 0 ? styles.negative : ""}`}>
            {getValue(card.key)}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default memo(SummaryCards);
