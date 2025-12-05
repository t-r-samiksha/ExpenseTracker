import React, { useContext, useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import '../styles/calendercomp.css';
import Calcomp from '../components/calcomp.jsx'
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';
import { UserContext } from '../context/usercontext.jsx';
// import { useState } from 'react';

function MyCalendar() {
  const [value, setValue] = useState(new Date());
  const {user} = useContext(UserContext)

  const expenseData = user.expenses

const nowdata = expenseData[value.toLocaleDateString('en-CA')] || [];
const [avg,setavg] = useState(nowdata>0?nowdata.reduce((sum,d)=>sum+d.amount,0):0)
const [he,sethe] = useState(nowdata>0?Math.max(...(nowdata.map((d)=>d.amount))):0)


useEffect(()=>{
setavg(nowdata.length>0?nowdata.reduce((sum,d)=>sum+d.amount,0):0)
sethe(nowdata.length>0?Math.max(...(nowdata.map((d)=>d.amount))):0)
},[value,nowdata])


    const data={
    labels: nowdata.map((d)=>d.category),
    datasets: [{
      label: 'Expense',
      data: nowdata.map((d)=>d.amount),
      backgroundColor: '#4a6cf7', 
      borderRadius: 5,
      barThickness: 30, 
    }]
  }
  const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: '#fff',
      titleColor: '#333',
      bodyColor: '#333',
      borderColor: '#4a6cf7',
      borderWidth: 1,
      padding: 10
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: '#333',
        font: {
          family: 'Poppins',
          size: 14,
        }
      }
    },
    y: {
      grid: {
        color: '#e0e0e0'
      },
      ticks: {
        color: '#333',
        font: {
          family: 'Poppins',
          size: 14
        },
        beginAtZero: true
      }
    }
  }
};

  return (
    <div className="c">
    <div className="calendar-wrapper">
        <p className='calandartitle'>Calendar</p>

      <Calendar
        onChange={setValue}
        value={value}
      />
      
      {        
        nowdata.length>0?
        <div>
          <Calcomp title='Average expense / day' data={avg}/>
          <Calcomp title='Highest expense' data={he}/>  
          <div className="calstats">
            <Bar data={data} options={options}/>
          </div>
        </div>
          :
          <p style={{textAlign: 'center',color: 'white',fontFamily: 'poppins',marginTop: 34,fontSize: 22}}>No result</p>
        
      }
    </div>
    </div>
  );
}
export default MyCalendar