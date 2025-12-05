// import React, { useState } from 'react';
// import {
//   Line
// } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   LineElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend
// } from 'chart.js';
import '../styles/budgetline.css'

// ChartJS.register(
//   LineElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const chartDataByCategory = {
//   Total: [500, 600, 650, 700, 680, 720, 750, 770, 800, 820, 850, 870],
//   Food: [200, 220, 230, 240, 250, 260, 270, 275, 280, 290, 300, 310],
//   Transport: [100, 90, 110, 95, 120, 130, 125, 140, 135, 145, 150, 160],
// };

// const BudgetLineChart = () => {
//   const [selectedCategory, setSelectedCategory] = useState('Total');
//   const months = [
//     'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
//     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
//   ];

//   const BUDGET_LINE = 700; // change as needed

//   const data = {
//     labels: months,
//     datasets: [
//       {
//         label: `${selectedCategory} Budget`,
//         data: chartDataByCategory[selectedCategory],
//         fill: false,
//         borderColor: '#4f46e5',
//         tension: 0.3,
//       },
//       {
//         label: 'Budget Goal',
//         data: Array(12).fill(BUDGET_LINE),
//         borderDash: [5, 5],
//         borderColor: '#94a3b8',
//         pointRadius: 0,
//         borderWidth: 2,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//       },
//     },
//   };

//   return (
//     <div className="budget-chart-container">
//       <div className="chart-header">
//         <h2>Monthly Budget Analysis</h2>
//         <select
//           value={selectedCategory}
//           onChange={(e) => setSelectedCategory(e.target.value)}
//         >
//           {Object.keys(chartDataByCategory).map((category) => (
//             <option key={category} value={category}>{category}</option>
//           ))}
//         </select>
//       </div>

//       <Line data={data} options={options} />
//     </div>
//   );
// };

// export default BudgetLineChart;

import React, { useState } from 'react';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler
);

// const categoryData = {
//   Total: {
//     data: [800, 950, 1100, 1000, 1200, 1300, 1100, 1150, 1250, 1400, 1350, 1450],
//     budget: 1200,
//   },
//   Food: {
//     data: [200, 250, 220, 230, 240, 260, 270, 250, 240, 260, 280, 300],
//     budget: 250,
//   },
//   Travel: {
//     data: [100, 90, 110, 95, 105, 120, 130, 110, 100, 125, 115, 140],
//     budget: 110,
//   },
// };

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const BudgetLineChart = ({categoryData}) => {
  const [selectedCategory, setSelectedCategory] = useState('Total');

  const current = categoryData[selectedCategory];

  const data = {
    labels: months,
    datasets: [
      {
        label: 'Monthly Spending',
        data: current.data,
        fill: true,
        borderColor: '#342dc3',
        backgroundColor: '#352dc337',
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
      },
      {
        label: 'Budget',
        data: new Array(12).fill(current.budget),
        borderColor: '#000000',
        borderWidth: 2,
        borderDash: [8, 6],
        pointRadius: 0,
        pointHoverRadius: 0,
      }
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        ticks: {
          callback: (value) => `$${value}`,
          color: '#64748b'
        },
        grid: {
          color: '#fff',
        }
      },
      x: {
        ticks: {
          color: '#94a3b8'
        },
        grid: {
          display: false,
        }
      },
    },
    plugins: {
      tooltip: {
        backgroundColor: '#111827',
        titleColor: '#fff',
        bodyColor: '#e5e7eb',
      },
      legend: {
        labels: {
          color: '#334155'
        }
      }
    }
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          {Object.keys(categoryData).map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <Line data={data} options={options} />
    </div>
  );
};

export default BudgetLineChart;

