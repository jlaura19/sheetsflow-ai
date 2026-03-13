import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import { useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Workspace from './pages/Workspace';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import { AuthProvider } from './context/AuthContext';
import { AuthGuard } from './components/layout/AuthGuard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected App Routes */}
          <Route
            path="/*"
            element={
              <AuthGuard>
                <AppLayout />
              </AuthGuard>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

function AppLayout() {
  const location = useLocation();
  const showSidebar = !location.pathname.startsWith('/workspace');

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-slate-900">
      {showSidebar && <Sidebar />}
      <main className="flex-1 flex flex-col overflow-hidden">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workspace/:id" element={<Workspace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
