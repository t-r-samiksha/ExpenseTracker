

import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';
import '../styles/ies.css';

ChartJS.register(ArcElement, Tooltip);

const Ies = ({income,expenditure,savings}) => {
  const data = {
    labels: ['Income', 'Expenditure', 'Savings'],
    datasets: [
      {
        data: [income, expenditure, savings],
        backgroundColor: ['#9533e5', '#5468d7', '#27a4c3'],
        borderWidth: 0,
        cutout: '70%',
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="topcotainer">
      <p className="expensecardtitle bud">Total Analysis</p>
      <div className="ieschart-container">
      <div className="iesdonut-wrapper">
        <div className="iesdonut-center">Analysis</div>
        <Doughnut data={data} options={options} />
      </div>

      <div className="ieslegend">
        {data.labels.map((label, index) => {
          const value = data.datasets[0].data[index];
          const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
          const percent = Math.round((value / total) * 100);

          return (
            <div className="ieslegend-item" key={label}>
              <div className="ieslegend-label">
                <span
                  className="ieslegend-dot"
                  style={{ backgroundColor: data.datasets[0].backgroundColor[index] }}
                ></span>
                {label}
              </div>
              <span className="ieslegend-percent">{percent}%</span>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
};

export default Ies;
