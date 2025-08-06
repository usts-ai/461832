import React from 'react';
import { motion } from 'framer-motion';

const TechCards: React.FC = () => {
  const techCards = [
    {
      id: 'blockchain',
      title: 'Blockchain',
      description: 'Technologie de registre distribué sécurisant toutes les transactions financières sur notre plateforme.',
      icon: '🔗',
      color: 'from-[#007BFF] to-[#40E0D0]',
      features: ['Transparence', 'Immuabilité', 'Sécurité'],
      image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=300&auto=format&fit=crop'
    },
    {
      id: 'ai',
      title: 'Intelligence Artificielle',
      description: 'Algorithmes prédictifs pour l\'évaluation des risques et la détection de fraudes en temps réel.',
      icon: '🧠',
      color: 'from-[#7B1FA2] to-[#40E0D0]',
      features: ['Prédiction', 'Analyse', 'Optimisation'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=300&auto=format&fit=crop'
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {techCards.map((card, index) => (
        <motion.div
          key={card.id}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
          variants={item}
          whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative h-40">
            <div className="absolute inset-0">
              <img 
                src={card.image} 
                alt={card.title}
                className="w-full h-full object-cover" 
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${card.color} opacity-80`}></div>
            </div>
            <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white flex items-center justify-center text-2xl">
              {card.icon}
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-xl font-bold text-white">{card.title}</h3>
            </div>
          </div>
          
          <div className="p-5">
            <p className="text-gray-600 mb-4">{card.description}</p>
            
            <div className="flex flex-wrap gap-2">
              {card.features.map((feature, idx) => (
                <span 
                  key={idx} 
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    index === 0 ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  {feature}
                </span>
              ))}
            </div>
            
            <div className="mt-4 flex justify-between">
              <button className="text-sm font-medium text-[#007BFF] hover:text-[#0056b3] flex items-center">
                En savoir plus
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TechCards;
