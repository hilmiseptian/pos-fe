import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import '../index.css';

// ── Auth ───────────────────────────────────────────────────────────────────────
import { AuthProvider } from '@/modules/auth/context';
import { SettingsProvider } from '@/modules/settings/context';
import Login from '@/modules/auth/pages/Login';
import Register from '@/modules/auth/pages/Register';
import Logout from '@/modules/auth/pages/Logout';
import VerifyEmail from '@/modules/auth/pages/VerifyEmail';

// ── Layout ─────────────────────────────────────────────────────────────────────
import BaseLayout from '@/shared/layouts/BaseLayout';

// ── Items ──────────────────────────────────────────────────────────────────────
import ItemList from '@/modules/items/pages/ItemList';
import ItemCreate from '@/modules/items/pages/ItemCreate';
import ItemEdit from '@/modules/items/pages/ItemEdit';
import ItemView from '@/modules/items/pages/ItemView';

// ── Orders / POS ───────────────────────────────────────────────────────────────
import OrderList from '@/modules/orders/pages/OrderList';
import OrderCreate from '@/modules/orders/pages/OrderCreate';
import OrderView from '@/modules/orders/pages/OrderView';

// ── Settings ───────────────────────────────────────────────────────────────────
import Settings from '@/modules/settings/pages/Settings';

import DashboardPage from '@/modules/dashboard/pages/DashboardPage';
import ReportList from '@/modules/reports/pages/components/ReportList';
import SalesSummary from '@/modules/reports/pages/SalesSummary';
import SalesByProduct from '@/modules/reports/pages/SalesByProduct';
import SalesByPayment from '@/modules/reports/pages/SalesByPayment';
import SalesByBranch from '@/modules/reports/pages/SalesByBranch';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SettingsProvider>
          <Routes>
            {/* ── Public ───────────────────────────────────────────────────── */}
            <Route index path="/" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="verify-email" element={<VerifyEmail />} />

            {/* ── POS (no BaseLayout) ──────────────────────────────────────── */}
            <Route path="pos/:id" element={<OrderCreate />} />
            <Route path="pos/:id/view" element={<OrderView />} />

            {/* ── App (with BaseLayout) ────────────────────────────────────── */}
            <Route path="/" element={<BaseLayout />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="roles/*" element={<Navigate to="/dashboard" replace />} />
              <Route path="users/*" element={<Navigate to="/dashboard" replace />} />

              <Route path="items">
                <Route index element={<ItemList />} />
                <Route path="create" element={<ItemCreate />} />
                <Route path=":id/edit" element={<ItemEdit />} />
                <Route path=":id" element={<ItemView />} />
              </Route>

              <Route path="reports">
                <Route index element={<ReportList />} />
                <Route path="sales-summary" element={<SalesSummary />} />
                <Route path="sales-by-product" element={<SalesByProduct />} />
                <Route path="sales-by-payment" element={<SalesByPayment />} />
                <Route path="sales-by-branch" element={<SalesByBranch />} />
              </Route>

              <Route path="pos" element={<OrderList />} />
              <Route path="settings" element={<Settings />} />
              <Route path="logout" element={<Logout />} />
            </Route>
          </Routes>
        </SettingsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
