import React from 'react';
import { motion } from 'framer-motion';
import {
  FiCode,
  FiPenTool,
  FiBarChart2,
  FiCamera,
  FiBookOpen,
  FiMic,
  FiShoppingBag,
  FiHeart
} from 'react-icons/fi';
import { FaUserTie, FaCut, FaPaintBrush } from 'react-icons/fa';

const CategorySection = () => {
  const softSkills = [
    { id: 1, name: "Digital Marketing", icon: <FiBarChart2 />, description: "Grow your audience and increase conversions", count: 312 },
    { id: 2, name: "Content Writing", icon: <FiBookOpen />, description: "Engaging content that tells your story", count: 276 },
    { id: 3, name: "Voice Over", icon: <FiMic />, description: "Professional voice talent for your projects", count: 84 },
    { id: 4, name: "Health & Wellness", icon: <FiHeart />, description: "Experts to support your wellbeing journey", count: 203 },
  ];

  const hardSkills = [
    { id: 5, name: "Web Development", icon: <FiCode />, description: "Build your online presence with expert developers", count: 245 },
    { id: 6, name: "Graphic Design", icon: <FiPenTool />, description: "Stunning visuals for your brand identity", count: 189 },
    { id: 7, name: "Fashion Designer", icon: <FaUserTie />, description: "Tailored fashion for every style and event", count: 141 },
    { id: 8, name: "Makeup Artist", icon: <FaPaintBrush />, description: "Look stunning for every occasion", count: 112 },
    { id: 9, name: "Nail Technician", icon: <FaCut />, description: "Professional manicure and nail art services", count: 98 },
    { id: 10, name: "Photography", icon: <FiCamera />, description: "Professional imagery for all occasions", count: 127 },
    { id: 11, name: "E-commerce", icon: <FiShoppingBag />, description: "Build and optimize your online store", count: 156 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  const renderCards = (items) =>
    items.map(item => (
      <motion.div
        key={item.id}
        variants={itemVariants}
        whileHover={{ y: -6, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
        className="bg-white/70 backdrop-blur-sm border border-green-200 rounded-2xl p-4 min-w-[80%] sm:min-w-full shadow-sm hover:shadow-lg transition duration-300 flex-shrink-0"
      >
        <div className="flex items-center mb-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-600 transition">
            {item.icon}
          </div>
          <h3 className="text-lg font-semibold text-gray-800 ml-3">{item.name}</h3>
        </div>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
        <div className="flex justify-between items-center text-sm text-green-600 font-medium">
          <span>{item.count} Providers</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </motion.div>
    ));

  return (
    <section className="py-16 bg-gradient-to-b from-white via-emerald-50 to-emerald-100 relative">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-center text-3xl sm:text-4xl font-bold text-gray-800 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >Explore Service Categories</motion.h2>
        <motion.p
          className="text-center text-base sm:text-lg text-gray-600 mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >From soft skills to hands-on hard skills—find the best talent you need.</motion.p>

        {/* Soft Skills */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">🧠 Soft Skills</h3>
          <motion.div
            className="flex space-x-4 overflow-x-auto px-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:px-0"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {renderCards(softSkills)}
          </motion.div>
        </div>

        {/* Hard Skills */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">🛠️ Hard Skills</h3>
          <motion.div
            className="flex space-x-4 overflow-x-auto px-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:px-0"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {renderCards(hardSkills)}
          </motion.div>
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <button className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition">
            View All Categories
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection;
