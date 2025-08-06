// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabase/supabaseClient";
import { useAuth } from "../../provider/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import LOGO from "../assets/wifmartlogo.png";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Prevent background scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
  }, [mobileMenuOpen]);

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check admin status
  useEffect(() => {
    const checkAdminStatus = async () => {
      if (user) {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('is_admin')
            .eq('id', user.id)
            .single();
            
          if (error) throw error;
          
          if (data.is_admin) {
            setIsAdmin(true);
          }
        } catch (err) {
          console.error('Failed to verify admin status:', err);
        }
      }
    };

    checkAdminStatus();
  }, [user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setMobileMenuOpen(false);
    setIsAdmin(false);
    navigate("/login");
  };

  // Framer variants for mobile menu
  const menuVariants = {
    hidden: { y: "-100%" },
    visible: { y: 0 },
    exit:   { y: "100%" }
  };

  return (
    <>
      <header className={`sticky top-0 z-50 border-b border-gray-100 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-md py-2' : 'bg-transparent py-4'
      } backdrop-blur-sm`}>
        {/* Mobile & Tablet Header */}
        <div className="lg:hidden flex items-center justify-between py-2 px-4">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-emerald-600 focus:outline-none"
          >
            <FiMenu className="w-6 h-6" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <img src={LOGO} alt="Wifmart" className="h-8" />
            <span className="text-xl font-bold text-emerald-700">Wifmart</span>
          </Link>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block py-2">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-10">
                <Link to="/" className="flex items-center gap-2">
                  <img src={LOGO} alt="Wifmart" className="h-8" />
                  <span className="text-xl font-bold text-emerald-700">Wifmart</span>
                </Link>
                <nav className="flex gap-6 text-gray-600 items-center">
                  <Link to="/" className="hover:text-emerald-600 transition-colors">
                    Home
                  </Link>
                  <Link to="/providers" className="hover:text-emerald-600 transition-colors">
                    Providers
                  </Link>
                  <Link to="/services" className="hover:text-emerald-600 transition-colors">
                    Services
                  </Link>
                  
                  {/* Admin Dashboard Link - Desktop Only */}
                  {isAuthenticated && isAdmin && (
                    <Link 
                      to="/admin" 
                      className="hover:text-emerald-600 transition-colors flex items-center gap-1"
                    >
                      <span>Admin</span>
                      <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
                    </Link>
                  )}
                </nav>
              </div>
              <div className="flex gap-3">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/dashboard"
                      className="px-4 py-1.5 rounded-lg border border-emerald-600 text-emerald-600 font-medium hover:bg-emerald-50 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="bg-emerald-600 px-4 py-1.5 rounded-lg text-white font-medium hover:bg-emerald-700 transition-colors"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="px-4 py-1.5 rounded-lg border border-emerald-600 text-emerald-600 font-medium hover:bg-emerald-50 transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      className="bg-emerald-600 px-4 py-1.5 rounded-lg text-white font-medium hover:bg-emerald-700 transition-colors"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile/Tablet Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[999] bg-white flex flex-col overflow-auto"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center p-4 border-b shadow-md bg-white">
              <Link
                to="/"
                className="flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <img src={LOGO} alt="Wifmart" className="h-8" />
                <span className="text-xl font-bold text-emerald-700">Wifmart</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-emerald-600 focus:outline-none"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Content */}
            <nav className="flex flex-col gap-3 px-6 py-6 text-gray-700">
              <Link
                to="/"
                className="hover:text-emerald-600 py-3 border-b border-gray-100 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/providers"
                className="hover:text-emerald-600 py-3 border-b border-gray-100 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Providers
              </Link>
              <Link
                to="/services"
                className="hover:text-emerald-600 py-3 border-b border-gray-100 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="hover:text-emerald-600 py-3 border-b border-gray-100 text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="mt-4 text-left text-red-500 hover:text-red-600 font-medium py-2 text-lg"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3 mt-4">
                  <Link
                    to="/login"
                    className="px-4 py-2.5 rounded-lg border border-emerald-600 text-emerald-600 font-medium hover:bg-emerald-50 text-center text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-emerald-600 px-4 py-2.5 rounded-lg text-white font-medium hover:bg-emerald-700 text-center text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;