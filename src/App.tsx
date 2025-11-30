import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Skills from './pages/Skills';
import Users from './pages/Users';
import Progress from './pages/Progress';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Main />
      </Router>
    </AuthProvider>
  );
};

const Main: React.FC = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    return null; // Or a loading spinner
  }
  const { user } = authContext;

  return (
    <Routes>
      <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
      <Route path="/signup" element={!user ? <SignupPage /> : <Navigate to="/" />} />
      <Route path="/*" element={user ? <ProtectedRoutes /> : <Navigate to="/login" />} />
    </Routes>
  );
};

const ProtectedRoutes: React.FC = () => (
  <div className="flex min-h-screen bg-[#F7F8FA]">
    <Sidebar />
    <main className="flex-1 p-8">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/users" element={<Users />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </main>
  </div>
);

export default App;
