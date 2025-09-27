import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext.jsx';

import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MobileRechargePage from './pages/MobileRechargePage.jsx';
import DthRechargePage from './pages/DthRechargePage.jsx';
import OrderHistoryPage from './pages/OrderHistoryPage.jsx';
import WalletHistoryPage from './pages/WalletHistoryPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import RechargeRequestsPage from './pages/RechargeRequestsPage.jsx';
import ManageUsersPage from './pages/ManageUsersPage.jsx';
import AddBalancePage from './pages/AddBalancePage.jsx';
import UserHistoryPage from './pages/UserHistoryPage.jsx';
import ApproveMoneyRequestsPage from './pages/ApproveMoneyRequestsPage.jsx';
import AdminSettingsPage from './pages/AdminSettingsPage.jsx';
import Header from './components/Header.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProtectedRoute = ({ children }) => {
    const { user } = useContext(AuthContext);
    if (!user || user.isAdmin) return <Navigate to="/login" />;
    return children;
};

const AdminRoute = ({ children }) => {
    const { user } = useContext(AuthContext);
    if (!user || !user.isAdmin) return <Navigate to="/login" />;
    return children;
};

function App() {
  const { user } = useContext(AuthContext);

  const getHomeElement = () => {
      if (!user) return <HomePage />;
      if (user.isAdmin) return <Navigate to="/admin" />;
      return <Navigate to="/dashboard" />;
  };

  return (
    <>
      <Header />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <main className="container">
        <Routes>
          <Route path="/" element={getHomeElement()} />
          <Route path="/login" element={!user ? <LoginPage /> : <Navigate to={user.isAdmin ? "/admin" : "/dashboard"} />} />
          <Route path="/signup" element={!user ? <SignupPage /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/recharge/mobile" element={<ProtectedRoute><MobileRechargePage /></ProtectedRoute>} />
          <Route path="/recharge/dth" element={<ProtectedRoute><DthRechargePage /></ProtectedRoute>} />
          <Route path="/history/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
          <Route path="/history/wallet" element={<ProtectedRoute><WalletHistoryPage /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>} />
          <Route path="/admin/requests" element={<AdminRoute><RechargeRequestsPage /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><ManageUsersPage /></AdminRoute>} />
          <Route path="/admin/add-balance" element={<AdminRoute><AddBalancePage /></AdminRoute>} />
          <Route path="/admin/user-history/:userId" element={<AdminRoute><UserHistoryPage /></AdminRoute>} />
          <Route path="/admin/money-requests" element={<AdminRoute><ApproveMoneyRequestsPage /></AdminRoute>} />
          <Route path="/admin/settings" element={<AdminRoute><AdminSettingsPage /></AdminRoute>} />
        </Routes>
      </main>
    </>
  );
}

export default App;