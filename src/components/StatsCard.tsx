import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: string;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, isPositive, icon, delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-md p-5 flex items-start"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
    >
      <div className="flex-1">
        <p className="text-gray-500 text-sm mb-1">{title}</p>
        <h3 className="text-2xl font-bold mb-2">{value}</h3>
        <div className={`inline-flex items-center rounded-full px-2 py-1 text-xs ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          <span className="mr-1">{isPositive ? '▲' : '▼'}</span>
          {change}
        </div>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-tr ${
        isPositive ? 'from-[#007BFF] to-[#40E0D0]' : 'from-[#7B1FA2] to-[#40E0D0]'
      } text-white`}>
        <span className="text-xl">{icon}</span>
      </div>
    </motion.div>
  );
};

export default StatsCard;
