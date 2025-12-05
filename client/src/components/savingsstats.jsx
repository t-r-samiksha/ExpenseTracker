import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from 'chart.js';
import '../styles/saving.css'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const SavingsChart = ({savings}) => {
  const data = {
    labels:[
    'Jan', 'Feb', 'Mar', 'Apr',
    'May', 'Jun', 'Jul', 'Aug',
    'Sep', 'Oct', 'Nov', 'Dec'
  ],
    datasets: [
      {
        label: 'Savings',
        data: savings,
        fill: true,
        borderColor: '#2c2c54', // Blue shade
        backgroundColor: '#6b63ff23', // Soft purple hover
        tension: 0.4,
        pointBackgroundColor: '#ffffff',
        pointBorderColor: 'rgba(102, 126, 234, 1)',
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#2c2f48',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 10,
        borderColor: '#666',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#999'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#999'
        }
      }
    }
  };

  return (
    <div className='savingcontainer' style={{ width: '480px'}}>
      <p className='expensecardtitle'>Savings</p>
      <div className="applycontainer">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default SavingsChart;
