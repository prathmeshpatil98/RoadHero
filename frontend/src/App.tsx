import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { LiveOpsPage } from './features/live-ops/LiveOpsPage';
import { RequestsPage } from './features/requests/RequestsPage';
import { MechanicsPage } from './features/mechanics/MechanicsPage';
import { CustomersPage } from './features/customers/CustomersPage';
import { PaymentsPage } from './features/payments/PaymentsPage';
import { ReviewsPage } from './features/reviews/ReviewsPage';
import { AnalyticsPage } from './features/analytics/AnalyticsPage';
import { AIInsightsPage } from './features/ai-insights/AIInsightsPage';
import { ReportsPage } from './features/reports/ReportsPage';
import { SettingsPage } from './features/settings/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="live-ops" element={<LiveOpsPage />} />
          <Route path="requests" element={<RequestsPage />} />
          <Route path="mechanics" element={<MechanicsPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="ai-insights" element={<AIInsightsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
