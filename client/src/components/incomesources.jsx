import { useEffect, useState } from 'react';
import '../styles/incomesources.css'
import { FaTrash } from 'react-icons/fa';

function IncomeSources({incomes , onDeleteincome}) {

  function handledeletesource(index){
    onDeleteincome(index)
  }
  const [total, settotal] = useState(0)

  useEffect(()=>{
    let t = 0
    for(let i of incomes){
      t+=i.amount
    }
    settotal(t)
  },[incomes])

  const colorchart = {
    recurring:'https://cdn-icons-png.flaticon.com/128/4256/4256900.png',
    'one-time':'https://cdn-icons-png.flaticon.com/128/781/781835.png',
    'recurring-monthly': 'https://img.icons8.com/?size=96&id=15659&format=png'
  }

  return (
    <div className="income-sources-list" style={{marginTop: 0}}>
      {incomes.map((item, idx) => (
        <div key={idx} className="income-source">
          <div className="imgandsalandtype">
            <img src={colorchart[item.type]} alt="" className='isimg' />
            <div className="sm">
              <p className="issource">{item.source}</p>
              <p className='istype'>{item.type}</p>
            </div>
          </div>
          <div style={{display: 'flex'}}>
            <p className='ismoney'>+$ {item.amount.toLocaleString()}</p>
            <div onClick={()=>handledeletesource(idx)} className=''><FaTrash color="white" size={20} className='trash-icon'/></div>
           </div>
        </div>
      ))}

      <div className="hr" style={{height: 3,backgroundColor: 'grey',marginTop: 34, marginBottom: 34}}></div>
      
      <div className="income-source">
          <div className="imgandsalandtype">
            <img className='isimg' src="https://cdn-icons-png.flaticon.com/128/2108/2108625.png" alt="" />
            <div className="sm">
              <p className="issource">Total Salary</p>
              <p className='istype'>June 2025</p>
            </div>
          </div>
          <p className='ismoney'>+$ {total}</p>
        </div>
    </div>
  );
}

export default IncomeSources;
