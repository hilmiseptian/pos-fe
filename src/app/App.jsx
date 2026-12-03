import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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

// ── Roles ──────────────────────────────────────────────────────────────────────
import RoleList from '@/modules/roles/pages/RoleList';
import RoleCreate from '@/modules/roles/pages/RoleCreate';
import RoleEdit from '@/modules/roles/pages/RoleEdit';
import RoleView from '@/modules/roles/pages/RoleView';

// ── Users ──────────────────────────────────────────────────────────────────────
import UserList from '@/modules/users/pages/UserList';
import UserCreate from '@/modules/users/pages/UserCreate';
import UserEdit from '@/modules/users/pages/UserEdit';
import UserView from '@/modules/users/pages/UserView';

// ── Items ──────────────────────────────────────────────────────────────────────
import ItemList from '@/modules/items/pages/ItemList';
import ItemCreate from '@/modules/items/pages/ItemCreate';
import ItemEdit from '@/modules/items/pages/ItemEdit';
import ItemView from '@/modules/items/pages/ItemView';

// ── Companies ──────────────────────────────────────────────────────────────────
import CompanyList from '@/modules/companies/pages/CompanyList';
import CompanyCreate from '@/modules/companies/pages/CompanyCreate';
import CompanyEdit from '@/modules/companies/pages/CompanyEdit';
import CompanyView from '@/modules/companies/pages/CompanyView';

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
              <Route path="roles">
                <Route index element={<RoleList />} />
                <Route path="create" element={<RoleCreate />} />
                <Route path=":id/edit" element={<RoleEdit />} />
                <Route path=":id" element={<RoleView />} />
              </Route>

              <Route path="users">
                <Route index element={<UserList />} />
                <Route path="create" element={<UserCreate />} />
                <Route path=":id/edit" element={<UserEdit />} />
                <Route path=":id" element={<UserView />} />
              </Route>

              <Route path="items">
                <Route index element={<ItemList />} />
                <Route path="create" element={<ItemCreate />} />
                <Route path=":id/edit" element={<ItemEdit />} />
                <Route path=":id" element={<ItemView />} />
              </Route>

              <Route path="companies">
                <Route index element={<CompanyList />} />
                <Route path="create" element={<CompanyCreate />} />
                <Route path=":id/edit" element={<CompanyEdit />} />
                <Route path=":id" element={<CompanyView />} />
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
