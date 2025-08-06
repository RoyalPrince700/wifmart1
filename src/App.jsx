import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from "../provider/AuthContext";
import { AuthProvider } from "../provider/AuthContext";
import ScrollToTop from './components/ScrollToTop';
import { supabase } from '../supabase/supabaseClient';

import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import { Signup } from './pages/Signup';
import { Login } from './pages/Login';;
import { EmailConfirmation } from './pages/EmailConfirmation';
import LoadingSpinner from './components/LoadingSpinner';
import DashboardRedirect from './pages/DashboardRedirect';
import { HowItWorks } from './pages/HowItWorks';

// NEW: Import the text preview page
import AboutUs from './pages/About';
import ContactUs from './pages/ContactUs';
import TermsPolicy from './pages/TermsPolicy';
import AdminDashboard from './pages/AdminDashboard';

// 🔐 Protected route component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

// 🌐 Public-only route component
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return <LoadingSpinner fullScreen />;
  }
  if (user) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
          <Route path="/confirm" element={<EmailConfirmation />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/terms-policy" element={<TermsPolicy />} />
          <Route path="/admin" element={<AdminDashboard />} />


          
          {/* Protected routes */}
          <Route path="/dashboard" element={<DashboardRedirect />} />
          
        

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;