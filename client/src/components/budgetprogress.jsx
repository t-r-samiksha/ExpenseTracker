import React, { useState } from "react";
import "../styles/budgetprogress.css";


export default function BudgetSummary({balance}) {
    const [tbudget, settbudget] = useState(Number(balance[0].value.replace(/k/i, '')));
    const [status,setstatus] = useState(true)

    const stats = [...balance];
    stats[0] = { ...stats[0], value: tbudget };

    

    const tb = Number(balance[0].value.replace(/k/i, ''))
    const ts = Number(balance[1].value.replace(/k/i, ''))
    const per = Math.round((ts/tb)*100)
    const safePer = per<=100?per:100



//     [
//   { title: "Total Budget", value: tbudget, change: "+13.4%", color: "green" },
//   { title: "Total Spent", value: "3.2K", change: "+11.4%", color: "green" },
//   { title: "Remaining", value: "1.8K", change: "-14%", color: "red" },
// //   { title: "Status", value: "Within Budget", change: "+10%", color: "green" },
// ]
    
  return (
    <div className="budget-container">
      <p className="expensecardtitle bud">Budget Summary</p>
      <div className="budgetcontent">
      <div className="budget-header">
        <div>
          <p className="budget-subtitle white"> Edit your budget for June 2025</p>
          <input type='text' className="budget-main-value-input" value={tbudget} onChange={(e)=>settbudget(e.target.value)}>
          </input>
          <p className="budget-main-value" style={{display: "inline-block"}}>K</p>
        </div>
        {/* <button className="time-btn">Last 7 Days ⌄</button> */}
      </div>
        <p style={{fontFamily: 'poppins',color: "white",marginTop: 0}}><span>{per}%</span> of ${tb}K used</p>
        <div className="budget-progressbar">
          <div className="bar cyan" style={{ width: `${safePer}%` }}></div>
          <div className="bar yellow" style={{ width: `${100 - safePer}%` }}></div>
        </div>

      <div className="budget-grid">
        {stats.map((item, index) => (
          <div key={index} className="budget-card">
            <p className="budget-label">{item.title}</p>
            <div className="budget-row">
              <span className="budget-value" style={item.fontcolor ? { color: item.fontcolor } : {}}>{item.value}{(item.value === 'Budget exceeded' || item.value === 'Within budget') ? '' : 'K'}</span>
              <span className={`budget-change ${item.color}`}>
                {item.change}
              </span>
            </div>
          </div>
        ))}
        {/* <div className="budget-card">
            <p className="budget-label">{"Status"}</p>
            <div className="budget-row">
              <span className="budget-value" style={{color: status?'#22c55e':'red'}}>{status?'Within budget':'Budget exceeded'}</span>
            </div>
          </div> */}
      </div>
      </div>
    </div>
  );
}
