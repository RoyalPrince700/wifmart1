// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiUser, FiBriefcase, FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-teal-50">
      {/* Decorative floating elements */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-slate-200/20 blur-3xl -z-0"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-teal-200/20 blur-3xl -z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-slate-300/20 blur-3xl -z-0"></div>
      
      <div className="container mx-auto px-4 py-4 md:py-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          {/* Left Column - Text Content */}
          <motion.div 
            className="md:w-1/2 md:pr-10 text-center md:text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Connect with <span className="text-teal-600">Skilled</span> Service Providers
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-slate-700 mb-8 max-w-lg mx-auto md:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Wifmart is the marketplace where talented professionals meet clients. Showcase your skills or find the perfect service provider for your needs.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link 
                to="/signup" 
                className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <FiUser className="text-lg" />
                <span>Join as Provider</span>
              </Link>
              <Link 
                to="/providers" 
                className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-medium px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <FiSearch className="text-lg text-teal-600" />
                <span>Find Providers</span>
              </Link>
            </motion.div>
            
            {/* Stats */}
            <motion.div 
              className="flex flex-wrap justify-center md:justify-start gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <div className="flex items-center gap-2">
                <div className="text-teal-600 font-bold text-2xl">500+</div>
                <div className="text-slate-700">Service Providers</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-teal-600 font-bold text-2xl">50+</div>
                <div className="text-slate-700">Categories</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-teal-600 font-bold text-2xl">24h</div>
                <div className="text-slate-700">Response Time</div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Column - Visual Content */}
          <motion.div 
            className="md:w-1/2 mt-16 md:mt-0 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {/* Floating card grid */}
            <div className="relative">
              {/* Main card */}
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md mx-auto transform rotate-3 border border-slate-200">
                <div className="flex items-center mb-6">
                  <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center">
                    <FiBriefcase className="text-teal-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold text-slate-900">Digital Marketing</h3>
                    <p className="text-slate-600">Sarah Johnson</p>
                  </div>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm">SEO</span>
                  <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm">Social Media</span>
                  <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm">PPC</span>
                </div>
                
                <p className="text-slate-700 mb-6">
                  I help businesses grow their online presence through strategic marketing campaigns.
                </p>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1 text-teal-600">
                    <FiCheckCircle className="text-teal-500" />
                    <span>25+ Projects</span>
                  </div>
                  <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
              
              {/* Floating card 1 */}
              <motion.div 
                className="absolute -top-8 -right-8 bg-white rounded-2xl shadow-lg p-4 w-40 border border-slate-200"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center">
                  <div className="bg-slate-100 w-8 h-8 rounded-full flex items-center justify-center">
                    <FiUser className="text-teal-600 text-sm" />
                  </div>
                  <div className="ml-2">
                    <h4 className="font-medium text-slate-900 text-sm">Alex Morgan</h4>
                    <p className="text-slate-600 text-xs">Web Developer</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Floating card 2 */}
              <motion.div 
                className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-lg p-4 w-40 border border-slate-200"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center">
                  <div className="bg-slate-100 w-8 h-8 rounded-full flex items-center justify-center">
                    <FiUser className="text-teal-600 text-sm" />
                  </div>
                  <div className="ml-2">
                    <h4 className="font-medium text-slate-900 text-sm">Maria Garcia</h4>
                    <p className="text-slate-600 text-xs">Graphic Designer</p>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Search bar animation */}
            <motion.div 
              className="absolute -bottom-10 left-0 right-0 mx-auto bg-white rounded-xl shadow-lg p-4 w-4/5 max-w-md flex items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <FiSearch className="text-teal-600 ml-2 mr-3" />
              <input 
                type="text" 
                placeholder="Search skills, services, or providers..."
                className="w-full outline-none placeholder-slate-400 text-slate-700"
              />
              <button className="bg-teal-600 text-white px-4 py-2 rounded-lg ml-2 hover:bg-teal-700 transition-colors">
                Search
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="fill-current text-white" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
