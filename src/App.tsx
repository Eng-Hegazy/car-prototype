import React, { useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { TelegramBotModal } from './components/TelegramBotModal';
import { RebhProvider, useRebh } from './context/RebhContext';
import { AddCarPage } from './pages/AddCarPage';
import { CarDetailPage } from './pages/CarDetailPage';
import { CarsListPage } from './pages/CarsListPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExpensesSalesPage } from './pages/ExpensesSalesPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { SuppliersPage } from './pages/SuppliersPage';

const RebhRouter: React.FC = () => {
  const { currentPage, fontScale } = useRebh();

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
  }, [fontScale]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'cars':
        return <CarsListPage />;
      case 'car-detail':
        return <CarDetailPage />;
      case 'add-car':
        return <AddCarPage />;
      case 'suppliers':
        return <SuppliersPage />;
      case 'expenses-sales':
        return <ExpensesSalesPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <AppShell>
      {renderPage()}
      <TelegramBotModal />
    </AppShell>
  );
};

export function App() {
  return (
    <RebhProvider>
      <RebhRouter />
    </RebhProvider>
  );
}

export default App;
