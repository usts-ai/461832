import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import ChartComponent from '../components/ChartComponent';
import RecentTransactions from '../components/RecentTransactions';
import TechCards from '../components/TechCards';
import OnboardingCard from '../components/OnboardingCard';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:w-72">
        <Sidebar isMobile={false} />
      </div>

      {/* Mobile Sidebar */}
      {isMobileSidebarOpen && (
        <div className="lg:hidden">
          <Sidebar isMobile={true} toggleMobileSidebar={toggleMobileSidebar} />
        </div>
      )}

      {/* Mobile overlay */}
      {isMobileSidebarOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleMobileSidebar}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <Header toggleMobileSidebar={toggleMobileSidebar} />

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="container mx-auto">
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <StatsCard
                title="Transactions totales"
                value="15,842"
                change="+12% depuis le mois dernier"
                isPositive={true}
                icon="💸"
                delay={0.1}
              />
              <StatsCard
                title="Utilisateurs actifs"
                value="8,249"
                change="+27% depuis le mois dernier"
                isPositive={true}
                icon="👥"
                delay={0.2}
              />
              <StatsCard
                title="Volume de paiements"
                value="1,25M FCFA"
                change="+5% depuis le mois dernier"
                isPositive={true}
                icon="💰"
                delay={0.3}
              />
              <StatsCard
                title="Taux de succès"
                value="97.8%"
                change="-0.2% depuis le mois dernier"
                isPositive={false}
                icon="📊"
                delay={0.4}
              />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <ChartComponent type="line" title="Croissance des transactions" />
              </div>
              <div>
                <OnboardingCard />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div>
                <RecentTransactions />
              </div>
              <div className="lg:col-span-2">
                <ChartComponent type="bar" title="Modes de paiement" />
              </div>
            </div>

            <motion.div 
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-xl font-bold mb-4 text-gray-800">Notre technologie</h2>
              <TechCards />
            </motion.div>

            <motion.div 
              className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] rounded-2xl shadow-lg mb-8 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="md:flex items-center">
                <div className="p-6 md:p-8 md:w-2/3">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Rejoignez la révolution financière africaine</h3>
                  <p className="text-white/80 mb-6">Notre solution combine blockchain et IA pour une expérience financière sécurisée, transparente et inclusive.</p>
                  <div className="flex flex-wrap gap-4">
                    <button className="bg-white text-[#7B1FA2] px-6 py-3 rounded-xl font-medium hover:bg-opacity-90 transition-all shadow-md">
                      Démarrer maintenant
                    </button>
                    <button className="bg-transparent border border-white text-white px-6 py-3 rounded-xl font-medium hover:bg-white/10 transition-all">
                      Nous contacter
                    </button>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/3">
                  <img 
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop" 
                    alt="Finance technology"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
