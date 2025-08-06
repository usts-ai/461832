import React from 'react';
import { motion } from 'framer-motion';

interface HeaderProps {
  toggleMobileSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleMobileSidebar }) => {
  return (
    <motion.header 
      className="bg-white border-b border-gray-100 py-4 px-6 flex justify-between items-center"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center">
        <button 
          className="mr-4 lg:hidden text-[#7B1FA2]" 
          onClick={toggleMobileSidebar}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-800">Tableau de bord</h1>
          <p className="text-sm text-gray-500">Bienvenue dans votre espace fintech</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <motion.button 
          className="relative bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </motion.button>

        <motion.div 
          className="flex items-center cursor-pointer"
          whileHover={{ scale: 1.03 }}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] mr-2 flex items-center justify-center text-white font-bold">
            AM
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium">Amadou Diallo</p>
            <p className="text-xs text-gray-500">Administrateur</p>
          </div>
          <svg className="w-5 h-5 ml-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
