import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Transaction {
  id: string;
  name: string;
  date: string;
  amount: string;
  status: 'success' | 'pending' | 'failed';
  type: 'deposit' | 'withdrawal' | 'transfer';
  image: string;
}

const RecentTransactions: React.FC = () => {
  const [transactions] = useState<Transaction[]>([
    { 
      id: 'tx123', 
      name: 'Mamadou Touré', 
      date: '15 août 2025, 14:25', 
      amount: '+1,200,000 FCFA', 
      status: 'success', 
      type: 'deposit',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop'
    },
    { 
      id: 'tx124', 
      name: 'Fatou Diallo', 
      date: '14 août 2025, 10:12', 
      amount: '-250,000 FCFA', 
      status: 'success', 
      type: 'transfer',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop'
    },
    { 
      id: 'tx125', 
      name: 'Ibrahim Koné', 
      date: '13 août 2025, 18:39', 
      amount: '+780,000 FCFA', 
      status: 'pending', 
      type: 'deposit',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
    },
    { 
      id: 'tx126', 
      name: 'Aminata Sow', 
      date: '12 août 2025, 09:45', 
      amount: '-500,000 FCFA', 
      status: 'failed', 
      type: 'withdrawal',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=100&auto=format&fit=crop'
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return '⬇️';
      case 'withdrawal':
        return '⬆️';
      case 'transfer':
        return '↔️';
      default:
        return '💱';
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-lg text-gray-800">Transactions récentes</h3>
        <button className="text-sm text-[#007BFF] hover:text-[#0056b3] font-medium">
          Voir toutes
        </button>
      </div>

      <motion.div 
        className="space-y-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {transactions.map((transaction) => (
          <motion.div
            key={transaction.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
            variants={item}
            whileHover={{ x: 5 }}
          >
            <div className="flex items-center">
              <div className="relative">
                <img
                  src={transaction.image}
                  alt={transaction.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white"
                />
                <span className="absolute bottom-0 right-0 w-5 h-5 flex items-center justify-center rounded-full bg-white text-xs">
                  {getTransactionTypeIcon(transaction.type)}
                </span>
              </div>
              <div className="ml-3">
                <h4 className="font-medium text-sm">{transaction.name}</h4>
                <p className="text-xs text-gray-500">{transaction.date}</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className={`font-bold text-sm ${transaction.type === 'deposit' ? 'text-green-600' : 'text-gray-700'}`}>
                {transaction.amount}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full mt-1 ${getStatusColor(transaction.status)}`}>
                {transaction.status === 'success' ? 'Réussie' : 
                transaction.status === 'pending' ? 'En attente' : 'Échouée'}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default RecentTransactions;
