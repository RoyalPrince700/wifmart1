// src/components/HowItWorks.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiUserPlus, 
  FiUser, 
  FiImage, 
  FiBriefcase,
  FiArrowRight
} from 'react-icons/fi';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: <FiUserPlus className="w-6 h-6" />,
      title: "Sign Up",
      description: "Create your account in seconds with just your email",
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      id: 2,
      icon: <FiUser className="w-6 h-6" />,
      title: "Create Your Profile",
      description: "Showcase your skills, experience, and expertise",
      color: "bg-teal-100 text-teal-600"
    },
    {
      id: 3,
      icon: <FiImage className="w-6 h-6" />,
      title: "Showcase Your Work",
      description: "Upload portfolio samples to highlight your best projects",
      color: "bg-cyan-100 text-cyan-600"
    },
    {
      id: 4,
      icon: <FiBriefcase className="w-6 h-6" />,
      title: "Get Hired",
      description: "Connect with clients looking for your specific skills",
      color: "bg-sky-100 text-sky-600"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-emerald-50 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            How Wifmart Works
          </motion.h2>
          <motion.p 
            className="text-lg text-emerald-700 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Join thousands of professionals building their business on our platform
          </motion.p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute hidden md:block top-16 left-0 right-0 h-1 bg-emerald-100 z-0"></div>
          <div className="absolute hidden md:block top-16 left-0 h-1 bg-emerald-500 z-10 w-full">
            <motion.div 
              className="h-full bg-emerald-500"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              viewport={{ once: true }}
            />
          </div>
          
          {/* Steps Container */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 relative z-20">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                {/* Step Indicator */}
                <div className="flex flex-col items-center mb-8">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${step.color}`}>
                    {step.icon}
                  </div>
                  <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                    {step.id}
                  </div>
                </div>
                
                {/* Step Content */}
                <div className="w-full">
                  <h3 className="text-2xl font-bold text-emerald-900 mb-3">{step.title}</h3>
                  <p className="text-emerald-700 mb-6">{step.description}</p>
                </div>
                
                {/* Arrow (mobile only) */}
                {index < steps.length - 1 && (
                  <div className="md:hidden my-6 text-emerald-400">
                    <FiArrowRight className="w-8 h-8 rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <button className="px-8 py-4 bg-emerald-600 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:bg-emerald-700 transition-all duration-300 transform hover:-translate-y-0.5">
            Get Started Today
          </button>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent z-10"></div>
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-emerald-100/20 blur-3xl"></div>
      <div className="absolute bottom-40 right-10 w-80 h-80 rounded-full bg-teal-100/20 blur-3xl"></div>
    </section>
  );
};

export default HowItWorks;