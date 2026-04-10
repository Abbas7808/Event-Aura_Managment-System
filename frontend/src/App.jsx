import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Halls from './pages/Halls';
import Bookings from './pages/Bookings';
import Payments from './pages/Payments';
import Customers from './pages/Customers';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Website from './pages/Website';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Website */}
        <Route path="/website" element={<Website />} />

        {/* Admin Management System */}
        <Route path="/" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
        <Route path="/halls" element={<DashboardLayout><Halls /></DashboardLayout>} />
        <Route path="/bookings" element={<DashboardLayout><Bookings /></DashboardLayout>} />
        <Route path="/customers" element={<DashboardLayout><Customers /></DashboardLayout>} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/reports" element={<DashboardLayout><Reports /></DashboardLayout>} />
        <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
