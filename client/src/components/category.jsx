import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';
import '../styles/category.css'

ChartJS.register(ArcElement, Tooltip);

const SpendingByCategory = ({ data }) => {
  const colors = ['#5f35f5', '#7c58fb', '#9980f3', '#2f2b7a','#100a7a']; 

  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
        backgroundColor: colors,
        borderWidth: 0,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="spending-container">
      <p className="expensecardtitle">Spending by Category</p>
      <div className="chart-legend-wrapper">
        <div className="pie-wrapper">
          <Pie data={chartData} options={options} />
        </div>
        <div className="custom-legend">
          {Object.keys(data).map((key, idx) => (
            <div className="legend-item" key={key}>
              <span className="dot" style={{ backgroundColor: colors[idx] }}></span>
              {key}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpendingByCategory;
