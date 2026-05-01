import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavBar         from './components/NavBar';
import LoginPage      from './pages/LoginPage';
import AddLogPage     from './pages/AddLogPage';
import LogsReviewPage from './pages/LogsReviewPage';
import AnalyticsPage  from './pages/AnalyticsPage';
import ProfilePage    from './pages/ProfilePage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<NavBar />}>
              <Route path="/"          element={<Navigate to="/add" replace />} />
              <Route path="/add"       element={<AddLogPage />} />
              <Route path="/logs"      element={<LogsReviewPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/profile"   element={<ProfilePage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
