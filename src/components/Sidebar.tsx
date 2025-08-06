import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isMobile: boolean;
  toggleMobileSidebar?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, toggleMobileSidebar }) => {
  const [activeItem, setActiveItem] = useState<string>('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '📊' },
    { id: 'transactions', label: 'Transactions', icon: '💸' },
    { id: 'payments', label: 'Paiements', icon: '💳' },
    { id: 'analytics', label: 'Analyses', icon: '📈' },
    { id: 'settings', label: 'Paramètres', icon: '⚙️' },
    { id: 'support', label: 'Support', icon: '🛟' },
  ];

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    if (isMobile && toggleMobileSidebar) {
      toggleMobileSidebar();
    }
  };

  return (
    <motion.div
      className={`bg-gradient-to-b from-[#007BFF] to-[#7B1FA2] text-white ${
        isMobile ? 'fixed inset-0 z-50' : 'h-screen'
      } flex flex-col shadow-2xl`}
      initial={isMobile ? { x: '-100%' } : {}}
      animate={isMobile ? { x: 0 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="p-6">
        <motion.div 
          className="flex items-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="bg-white rounded-lg p-2 mr-3">
            <span className="text-2xl">🔗</span>
          </div>
          <div>
            <h2 className="font-bold text-xl">FinAfrica</h2>
            <p className="text-xs opacity-70">Blockchain & IA</p>
          </div>
          {isMobile && (
            <button 
              onClick={toggleMobileSidebar}
              className="ml-auto bg-[#40E0D0]/20 p-2 rounded-full"
            >
              ✕
            </button>
          )}
        </motion.div>

        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.id}
              className={`flex items-center w-full p-3 rounded-lg transition-all ${
                activeItem === item.id
                  ? 'bg-white text-[#7B1FA2] font-medium shadow-lg'
                  : 'hover:bg-white/10 text-white'
              }`}
              onClick={() => handleItemClick(item.id)}
              whileHover={{ x: 5 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <span className="mr-3 text-xl">{item.icon}</span>
              {item.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-auto p-6">
        <motion.div 
          className="bg-[#40E0D0]/10 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="font-medium mb-1">Besoin d'aide ?</h3>
          <p className="text-sm opacity-70 mb-3">Notre équipe est disponible 24/7 pour vous aider.</p>
          <button className="bg-white text-[#7B1FA2] text-sm py-2 px-4 rounded-lg font-medium hover:bg-opacity-90 transition-all w-full">
            Contacter le support
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
