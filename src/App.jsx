import { useState } from "react";
import { DataProvider } from "./context/DataContext";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Inputs from "./pages/Inputs";
import FinancialSnapshot from "./pages/FinancialSnapshot";
import IncomeTimeline from "./pages/IncomeTimeline";
import RothPlanner from "./pages/RothPlanner";
import Decisions from "./pages/Decisions";
import AdvisorPrep from "./pages/AdvisorPrep";

const PAGES = {
  dashboard: Dashboard,
  inputs: Inputs,
  snapshot: FinancialSnapshot,
  timeline: IncomeTimeline,
  roth: RothPlanner,
  decisions: Decisions,
  advisor: AdvisorPrep,
};

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const PageComponent = PAGES[activePage];

  return (
    <DataProvider>
      <Layout activePage={activePage} onNavigate={setActivePage}>
        <PageComponent />
      </Layout>
    </DataProvider>
  );
}
