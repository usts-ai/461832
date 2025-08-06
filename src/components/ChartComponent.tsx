import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { motion } from 'framer-motion';

// Enregistrement des composants ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartComponentProps {
  type: 'line' | 'bar';
  title: string;
}

const ChartComponent: React.FC<ChartComponentProps> = ({ type, title }) => {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
  
  // Données mockées
  const lineChartData = {
    labels: months,
    datasets: [
      {
        label: 'Transactions',
        data: [1200, 1900, 3000, 5000, 4000, 6000, 8000, 7500, 9000, 11000, 13000, 12500],
        borderColor: '#007BFF',
        backgroundColor: 'rgba(0, 123, 255, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#007BFF',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: 'Utilisateurs',
        data: [800, 1200, 1800, 2500, 3000, 4500, 5200, 6000, 6800, 7500, 8200, 9000],
        borderColor: '#7B1FA2',
        backgroundColor: 'rgba(123, 31, 162, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#7B1FA2',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const barChartData = {
    labels: ['Mobile Money', 'Carte Bancaire', 'Crypto', 'Virement', 'Espèces'],
    datasets: [
      {
        label: 'Volume (millions FCFA)',
        data: [300, 450, 200, 380, 150],
        backgroundColor: [
          'rgba(0, 123, 255, 0.7)',
          'rgba(123, 31, 162, 0.7)',
          'rgba(64, 224, 208, 0.7)',
          'rgba(255, 159, 64, 0.7)',
          'rgba(75, 192, 192, 0.7)',
        ],
        borderColor: [
          '#007BFF',
          '#7B1FA2',
          '#40E0D0',
          '#FF9F40',
          '#4BC0C0',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Options des graphiques
  const lineOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#333',
        bodyColor: '#666',
        borderColor: '#ddd',
        borderWidth: 1,
        padding: 10,
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        callbacks: {
          label: function(context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('fr-FR').format(context.parsed.y);
            }
            return label;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(200, 200, 200, 0.15)',
        },
        ticks: {
          callback: function(value: any) {
            return value >= 1000 ? value / 1000 + 'K' : value;
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(200, 200, 200, 0.15)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-lg text-gray-800">{title}</h3>
        <div className="flex space-x-2">
          {type === 'line' && (
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-1 bg-white">
              <option>Cette année</option>
              <option>Année précédente</option>
              <option>6 derniers mois</option>
            </select>
          )}
          <button className="text-sm text-[#007BFF] hover:text-[#0056b3] font-medium">
            Voir détails
          </button>
        </div>
      </div>
      <div className="h-[300px]">
        {type === 'line' ? (
          <Line data={lineChartData} options={lineOptions} />
        ) : (
          <Bar data={barChartData} options={barOptions} />
        )}
      </div>
    </motion.div>
  );
};

export default ChartComponent;
