import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage     from './pages/LandingPage';
import AdminDashboard  from './pages/AdminDashboard';
import AdminLogin      from './pages/AdminLogin';
import BookingWeb      from './pages/BookingWeb';
import DriverPortal    from './pages/DriverPortal';

function ProtectedAdmin({ children }) {
  const ok = localStorage.getItem('smile_admin') === 'true';
  return ok ? children : <Navigate to="/admin/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"               element={<LandingPage />} />
        <Route path="/booking"        element={<BookingWeb />} />
        <Route path="/driver"         element={<DriverPortal />} />
        <Route path="/admin/login"    element={<AdminLogin />} />
        <Route path="/admin/*"        element={<ProtectedAdmin><AdminDashboard /></ProtectedAdmin>} />
        <Route path="*"               element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
