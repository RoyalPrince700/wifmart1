// src/pages/auth/SignUp.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiArrowRight, FiCheck } from 'react-icons/fi';
import { supabase } from '../../supabase/supabaseClient';

export const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    terms: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(0); // For animation sequence
  const navigate = useNavigate();

  // Animation sequence on page load
  useEffect(() => {
    const timer = setTimeout(() => setStep(1), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
          }
        }
      });

      if (error) throw error;

      // Redirect to verification page
      navigate('/verify-email', { state: { email: formData.email } });
    } catch (err) {
      setError(err.message || 'An error occurred during sign up');
    } finally {
      setLoading(false);
    }
  };

  // Decorative floating shapes
  const FloatingShape = ({ top, left, size, color, delay }) => (
    <motion.div
      className="absolute rounded-full opacity-20"
      style={{
        top: `${top}%`,
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        background: color
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.2 }}
      transition={{ 
        delay: delay, 
        duration: 0.8, 
        ease: "easeOut" 
      }}
    />
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-emerald-50 to-teal-50 overflow-hidden">
      {/* Decorative floating shapes */}
      <FloatingShape top={10} left={15} size={80} color="#10b981" delay={0.1} />
      <FloatingShape top={25} left={75} size={120} color="#059669" delay={0.3} />
      <FloatingShape top={70} left={10} size={100} color="#047857" delay={0.5} />
      <FloatingShape top={60} left={85} size={70} color="#065f46" delay={0.7} />
      
      {/* Left side - Visual Content */}
      <motion.div 
        className="hidden md:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Animated text and graphics */}
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-5xl font-bold text-emerald-900 leading-tight">
              Join the Marketplace <br />for <span className="text-emerald-600">Skilled</span> Professionals
            </h1>
            <p className="text-emerald-800 mt-4 text-xl max-w-lg">
              Connect with clients, showcase your skills, and grow your business on Wifmart.
            </p>
          </motion.div>
        </div>
        
        {/* Animated service cards */}
        <div className="flex justify-between mt-auto z-10">
          {['Design', 'Development', 'Marketing', 'Writing'].map((service, i) => (
            <motion.div
              key={service}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg w-24 text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + (i * 0.1), duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                <div className="bg-emerald-500 w-6 h-6 rounded-full"></div>
              </div>
              <span className="text-emerald-900 font-medium">{service}</span>
            </motion.div>
          ))}
        </div>
        
        {/* Abstract floating elements */}
        <motion.div 
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-emerald-200/30 blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 15, 0]
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
      
      {/* Right side - Sign Up Form */}
      <motion.div 
        className="w-full md:w-1/2 flex items-center justify-center p-6 min-h-screen"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <div className="w-full max-w-md">
          {/* Mobile header */}
          <div className="md:hidden mb-10 text-center">
            <motion.h1 
              className="text-4xl font-bold text-emerald-900"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Join Wifmart
            </motion.h1>
            <motion.p 
              className="text-emerald-700 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Create your account in seconds
            </motion.p>
          </div>
          
          <motion.div 
            className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden p-8 md:p-10"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex justify-center mb-8 md:hidden">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-emerald-300 flex items-center justify-center">
                    <FiUser className="text-emerald-700 text-xl" />
                  </div>
                </div>
                <motion.div 
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 }}
                >
                  <FiCheck className="text-white" />
                </motion.div>
              </div>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-5">
                {/* Name Field */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                >
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiUser className="h-5 w-5 text-emerald-600" />
                    </div>
                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full pl-10 pr-4 py-3 bg-white border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300 placeholder-emerald-400"
                    />
                  </div>
                </motion.div>
                
                {/* Email Field */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 }}
                >
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiMail className="h-5 w-5 text-emerald-600" />
                    </div>
                    <input
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="w-full pl-10 pr-4 py-3 bg-white border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300 placeholder-emerald-400"
                    />
                  </div>
                </motion.div>
                
                {/* Password Field */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiLock className="h-5 w-5 text-emerald-600" />
                    </div>
                    <input
                      name="password"
                      type="password"
                      required
                      minLength={6}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Password"
                      className="w-full pl-10 pr-4 py-3 bg-white border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300 placeholder-emerald-400"
                    />
                  </div>
                </motion.div>
                
                {/* Terms Checkbox */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  className="flex items-start pt-2"
                >
                  <div className="flex items-center h-5">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      required
                      checked={formData.terms}
                      onChange={handleChange}
                      className="h-4 w-4 text-emerald-600 border-emerald-300 rounded focus:ring-emerald-500"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="terms" className="text-emerald-700">
                      I agree to the <a href="#" className="font-medium text-emerald-600 hover:text-emerald-800">Terms</a> and <a href="#" className="font-medium text-emerald-600 hover:text-emerald-800">Privacy Policy</a>
                    </label>
                  </div>
                </motion.div>
                
                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-red-500 bg-red-50 p-3 rounded-lg text-sm"
                  >
                    {error}
                  </motion.div>
                )}
                
                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                >
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-teal-700 transform hover:-translate-y-0.5 transition-all duration-300 ${
                      loading ? 'opacity-80 cursor-not-allowed' : ''
                    }`}
                  >
                    {loading ? (
                      <span>Creating Account...</span>
                    ) : (
                      <>
                        <span>Sign Up</span>
                        <FiArrowRight className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </motion.div>
                
                {/* Sign In Link */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="text-center pt-2"
                >
                  <p className="text-emerald-700">
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      className="font-medium text-emerald-600 hover:text-emerald-800 transition-colors"
                    >
                      Sign In
                    </Link>
                  </p>
                </motion.div>
              </div>
            </form>
          </motion.div>
          
          {/* Mobile decorative footer */}
          <div className="md:hidden mt-8 flex justify-center">
            <div className="flex space-x-4">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 rounded-full bg-emerald-300"
                  animate={{ 
                    y: [0, -10, 0],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;