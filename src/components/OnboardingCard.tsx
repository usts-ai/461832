import React from 'react';
import { motion } from 'framer-motion';

const OnboardingCard: React.FC = () => {
  const steps = [
    { 
      id: 'step1', 
      title: 'Vérification d\'identité', 
      description: 'Processus intelligent de KYC avec reconnaissance faciale biométrique',
      icon: '🪪',
      completed: true
    },
    { 
      id: 'step2', 
      title: 'Analyse de risque', 
      description: 'Évaluation par IA de votre profil de risque financier',
      icon: '📊',
      completed: true
    },
    { 
      id: 'step3', 
      title: 'Configuration du compte', 
      description: 'Personnalisation des préférences de sécurité et de paiement',
      icon: '⚙️',
      completed: false
    },
  ];

  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-bold text-lg text-gray-800">Onboarding Intelligent</h3>
          <p className="text-sm text-gray-500">Processus simplifié et sécurisé</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
          2/3 Complété
        </div>
      </div>

      <div className="space-y-5">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex items-start"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + (index * 0.1) }}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 shrink-0 ${
              step.completed 
                ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white' 
                : 'bg-gray-100 text-gray-400'
            }`}>
              {step.completed ? '✓' : step.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center">
                <h4 className="font-medium text-base text-gray-800">{step.title}</h4>
                {step.completed && (
                  <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                    Complété
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="ml-5 my-2 w-0.5 h-6 bg-gray-200"></div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button 
        className="mt-6 w-full bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white py-3 rounded-xl font-medium hover:shadow-lg transition-shadow"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        Continuer l'onboarding
      </motion.button>
    </motion.div>
  );
};

export default OnboardingCard;
