import '../styles/ratio.css'
function Ratio({ expenses, income,spendingRatio }) {
  return (
    <div className="ratiocontainer">
      <div className="header">
        <p className="expensecardtitle bud">Expenses & Income</p>
      </div>
      <div className="card">
        <div className="statdata">
            <p className="statlabel">Burn Rate</p>
             <p className="statvalue"><em>$ {spendingRatio}<span style={{fontSize: 13}}>/day</span></em></p>
        </div>
      <div className="percentages">
        <div className="left">
          <p className="percent">{expenses}%</p>
          <p className="rlabel">Expenses</p>
        </div>
        <div className="right">
          <p className="percent">{income}%</p>
          <p className="rlabel">Remaining</p>
        </div>
      </div>
      <div className="bars">
        <div
          className="bar expenses"
          style={{ width: `${expenses}%` }}
        ></div>
        <div
          className="bar income"
          style={{ width: `${income}%` }}
        ></div>
      </div>
      </div>
    </div>
  );
}

export default Ratio;
