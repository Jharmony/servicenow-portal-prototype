import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardPage } from './components/DashboardPage';
import { scenarioOptions, accountOptions, buildPortalViewModel } from './data/mockPortalData';

export default function App() {
  const [accountId, setAccountId] = useState(accountOptions[0].id);
  const [scenario, setScenario] = useState('active');

  const viewModel = useMemo(
    () => buildPortalViewModel({ accountId, scenario }),
    [accountId, scenario]
  );

  return (
    <div className="app-shell">
      <Header />
      <div className="app-body">
        <Sidebar />
        <DashboardPage
          viewModel={viewModel}
          accountId={accountId}
          scenario={scenario}
          accounts={accountOptions}
          scenarios={scenarioOptions}
          onAccountChange={setAccountId}
          onScenarioChange={setScenario}
        />
      </div>
    </div>
  );
}
