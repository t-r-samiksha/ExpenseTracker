

import { useState } from 'react';
import '../styles/top3.css';

function Top3({expenditureData,budgetData}) {
  const [mode, setMode] = useState("Budget");

  // const budgetData = [
  //   { icon: "🍔", name: "Food", amount: "$1200", bgColor: '#FFE0E2' },
  //   { icon: "🎁", name: "Gifts", amount: "$950", bgColor: '#FCECF7' },
  //   { icon: "🏠", name: "Rent", amount: "$900", bgColor: '#E0F7FF' }
  // ];

  // const expenditureData = [
  //   { icon: "🛍️", name: "Shopping", amount: "$850", bgColor: '#FCECF7' },
  //   { icon: "✈️", name: "Travel", amount: "$700", bgColor: '#FFE2E0' },
  //   { icon: "🍽️", name: "Dining", amount: "$650", bgColor: '#FFF5D1' }
  // ];

  const picks = mode === "Budget" ? budgetData : expenditureData;

  return (
    <div className="top3container">
      <div className="top3header">
        <p className="expensecardtitle bud">Top 3 Categories</p>
        <select
          className="top3dropdown"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="Budget">Budget</option>
          <option value="Expenditure">Expenditure</option>
        </select>
      </div>

      <div className="actualcontainer">
        {picks.map((item, index) => (
          <div className="onecontainer" key={index}>
            <p className="top3icon" style={{ backgroundColor: item.bgColor, padding: 20, borderRadius: 12 }}>{item.icon}</p>
            <div className="nameandamt">
              <p className="top3name">{item.name}</p>
              <p className="top3budget">{item.amount}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Top3;
