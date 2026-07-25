import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Fines from './pages/Fines';
import Payments from './pages/Payments';
import Categories from './pages/Categories';
import Districts from './pages/Districts';
import RegisterOfficer from './pages/RegisterOfficer';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/fines" element={<Fines />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/districts" element={<Districts />} />
            <Route path="/officers/new" element={<RegisterOfficer />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
