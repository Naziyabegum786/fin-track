import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import AppLayout from "./components/layout/AppLayout";
import ErrorBoundary from "./components/shared/ErrorBoundary";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage from "./pages/InsightsPage";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <ErrorBoundary>
      <AppProvider>
        <AppLayout activePage={activePage} setActivePage={setActivePage}>
          {activePage === "dashboard" && <DashboardPage setActivePage={setActivePage} />}
          {activePage === "transactions" && <TransactionsPage />}
          {activePage === "insights" && <InsightsPage />}
        </AppLayout>
      </AppProvider>
    </ErrorBoundary>
  );
}
