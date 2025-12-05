import BudgetSummary from "../components/budgetprogress"
import '../styles/budget.css'
import BudgetCardProgress from '../components/budgetcardprogress.jsx'
import Ies from '../components/ies.jsx'
import BudgetLineChart from '../components/budgetline.jsx'
import Top3 from '../components/top3.jsx'
import Addnew from '../components/addnew.jsx'
import { useContext, useState } from "react"
import Addbudgetmodel from "../components/addbudgetmodel.jsx"
import { UserContext } from "../context/usercontext.jsx"
import axios from 'axios'

function Budget(){
    const [showbudgetmodel,setshowbudgetmodel]= useState(false)
    const [editIndex, setEditIndex] = useState(null);
    const {user,setUser} = useContext(UserContext)

    const [budgets, setbudgets] = useState(user.budget);

    function getBudgetsWithExpense() {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const expenseMap = {};

    // Sum up expenses by category for current month
    Object.entries(user.expenses).forEach(([date, entries]) => {
        const entryDate = new Date(date);
        if (entryDate.getMonth() === currentMonth && entryDate.getFullYear() === currentYear) {
            entries.forEach(({ category, amount }) => {
                if (!expenseMap[category]) expenseMap[category] = 0;
                expenseMap[category] += amount;
            });
        }
    });

    // Attach matching expense to each budget item
    return user.budget.map(item => ({
        ...item,
        expense: expenseMap[item.title] || 0
    }));
}

    async function onAddbudget(data) {
        const updated = [...budgets];
        let res;
        try{
            if (editIndex !== null) {
                // const updated = [...budgets];
                updated[editIndex] = { ...updated[editIndex], ...data };
                
                res = await axios.post('http://localhost:8080/editbudget', {
                    budgets: updated,
                    email: user.email
                })
                if (res.status !== 200) throw new Error('Failed to update budget')
                
                
            } else {
                updated.push(data);

                res = await axios.post('http://localhost:8080/addbudget', {
                    newbudget: data,
                    email: user.email
                });

                if (res.status !== 200) throw new Error('Failed to add budget');
            }
            setbudgets(res.data.budget);
            setUser(prev => ({
            ...prev,
            budget: res.data.budget
            }));
            setshowbudgetmodel(false);
            setEditIndex(null);
            }catch (err) {
                console.error(err);
                alert('Error saving budget. Please try again.');
            }
        
    }

    async function handleDeleteBudget(index) {
    try {
        const res = await axios.post(`http://localhost:8080/delete-budget`, 
           { email: user.email, index }
        );

        if (res.status !== 200) throw new Error('User not found');

        setbudgets(res.data.budget)
        alert("Budget item deleted");
        setshowbudgetmodel(false);
        setEditIndex(null);
    } catch (err) {
        console.error(err);
        alert('Error deleting budget');
    }
}

    function budgetForMonth(month = new Date().getMonth(), year = new Date().getFullYear()) {
    const budgetLimits = user.budget; // Array of budget items: [{title, expense, budget}]
    const expenses = user.expenses;

    let categorySpent = {}; // To accumulate monthly expenses per category

    for (const [dateStr, transactions] of Object.entries(expenses)) {
        const d = new Date(dateStr);
        if (d.getMonth() === month && d.getFullYear() === year) {
            for (const txn of transactions) {
                if (!categorySpent[txn.category]) categorySpent[txn.category] = 0;
                categorySpent[txn.category] += txn.amount;
            }
        }
    }

    let totalBudget = 0;
    let totalSpent = 0;

    for (const b of budgetLimits) {
        totalBudget += b.budget;
        totalSpent += categorySpent[b.title] || 0;
    }

    const remaining = totalBudget - totalSpent;

    return {
        budget: totalBudget,
        spent: totalSpent,
        remaining: remaining
    };
}

    // console.log(budgetForMonth())

    function getDashboardData(){
        const {budget,spent,remaining} = budgetForMonth()
         const formatK = (val) => `${(val / 1000).toFixed(1)}`;
         const calcChange = (curr, prev) => {
                if (prev === 0) return "+0%";
                const diff = ((curr - prev) / prev) * 100;
                return `${diff >= 0 ? "+" : "-"}${Math.abs(diff).toFixed(1)}%`;
            };
        const currentBudgetTotal = budget || 0
        const currentSpent = spent || 0
        const currem = remaining || 0

        const {pbud,pspent,premaining} = budgetForMonth(new Date().getMonth(),new Date().getFullYear())
        const prevBudgetTotal = pbud || 0
        const prevSpent = pspent || 0
        const prevrem = premaining || 0

            return [
        {
        title: "Total Budget",
        value: formatK(currentBudgetTotal),
        change: calcChange(currentBudgetTotal, prevBudgetTotal),
        color: currentBudgetTotal >= prevBudgetTotal ? "green" : "red"
        },
        {
        title: "Total Spent",
        value: formatK(currentSpent),
        change: calcChange(currentSpent, prevSpent),
        color: currentSpent >= prevSpent ? "green" : "red"
        },
        {
        title: "Remaining",
        value: formatK(currentBudgetTotal - currentSpent),
        change: calcChange(
            currentBudgetTotal - currentSpent,
            prevBudgetTotal - prevSpent
        ),
        color: (currentBudgetTotal - currentSpent) >= (prevBudgetTotal - prevSpent) ? "green" : "red"
        },
        { title: "Status", value: currentBudgetTotal>currentSpent?"Within Budget":'Budget exceeded', change: "+10%", color: "green",fontcolor: currentBudgetTotal>currentSpent?'#22c55e':'red'}
    ]
    }

    function balanceForMonth(month = new Date().getMonth(), year = new Date().getFullYear()) {
    const incomes = user.income;
    const expenses = user.expenses;

    // Calculate total income (assumes recurring incomes always count)
    let totalIncome = 0;
    for (const s of incomes) {
        if (s.type === 'recurring-monthly' || s.type === 'monthly') {
            totalIncome += s.amount;
        } else if (s.date) {
            const d = new Date(s.date);
            if (d.getMonth() === month && d.getFullYear() === year) {
                totalIncome += s.amount;
            }
        }
    }

    // Calculate total expenses for the given month
    let totalSpent = 0;
    for (const [dateStr, trans] of Object.entries(expenses)) {
        const d = new Date(dateStr);
        if (d.getMonth() === month && d.getFullYear() === year) {
            for (const tnx of trans) {
                totalSpent += tnx.amount;
            }
        }
    }

    return {
        income: totalIncome,
        expenditure: totalSpent,
        savings: totalIncome - totalSpent
    };
}

const {income,expenditure,savings} = balanceForMonth()

// console.log('user',user)

function generateCategoryData(user) {
     if (!user || !user.expenses) {
    alert("User data or expenses missing");
    return {};
  }
  const expenses = user.expenses;
  const budgetMap = {};

  // Create a lookup for category budgets
  user.budget.forEach(b => {
    budgetMap[b.title] = b.budget;
  });

  const monthlyData = {}; // { "Food": [0,0,...], "Travel": [0,0,...] }

  // Loop through all expenses
  for (const [dateStr, transList] of Object.entries(expenses)) {
    const date = new Date(dateStr);
    const month = date.getMonth(); // 0 - Jan, 11 - Dec

    for (const tx of transList) {
      const cat = tx.category;

      if (!monthlyData[cat]) {
        monthlyData[cat] = new Array(12).fill(0);
      }

      monthlyData[cat][month] += tx.amount;
    }
  }

   const totalData = new Array(12).fill(0);
  for (const cat in monthlyData) {
    for (let i = 0; i < 12; i++) {
      totalData[i] += monthlyData[cat][i];
    }
  }

  const result = {};

  for (const [cat, data] of Object.entries(monthlyData)) {
    result[cat] = {
      data,
      budget: budgetMap[cat] || 0
    };
  }

  result["Total"] = {
    data: totalData,
    budget: Object.values(budgetMap).reduce((a, b) => a + b, 0)
  };

  return result;
}


const categoryStyles = {
  Cafes: { icon: '🍵', color: '#9533e5', bgColor: '#F3E7FD' },
  Coffee: { icon: '☕', color: '#eb9d2f', bgColor: '#FFF1DC' },
  Food: { icon: '🍔', color: '#e82a36', bgColor: '#FFE0E2' },
  Flowers: { icon: '💐', color: '#1bd3ca', bgColor: '#E4FAF8' },
  Groceries: { icon: '🛒', color: '#0f7f56', bgColor: '#E6F9F1' },
  Transport: { icon: '🚗', color: '#e17236', bgColor: '#FFF1E9' },
  Books: { icon: '📚', color: '#f74538', bgColor: '#FFE7E5' },
  Utilities: { icon: '💡', color: '#5468d7', bgColor: '#EDF0FC' },
  Entertainment: { icon: '🎮', color: '#5eb115', bgColor: '#F3FBE4' },
  Shopping: { icon: '🛍️', color: '#d647b2', bgColor: '#FCECF7' },
  Rent: { icon: '🏠', color: '#27a4c3', bgColor: '#DFF2F7' },
  Salary: { icon: '💰', color: '#0dc149', bgColor: '#E8FFF3' },
  Travel: { icon: '✈️', color: '#f7463c', bgColor: '#FFE2E0' }
};

const getTopBudgetCategories = () => {
  return [...user.budget]
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 3)
    .map(item => ({
      icon: categoryStyles[item.title]?.icon || "📁",
      name: item.title,
      amount: `$${item.budget}`,
      bgColor: categoryStyles[item.title]?.bgColor || "#eee"
    }));
};


const getTopExpenditureCategories = () => {
  const expenseMap = {};
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  Object.entries(user.expenses).forEach(([date, entries]) => {
    const entryDate = new Date(date);
    if (
      entryDate.getMonth() === currentMonth &&
      entryDate.getFullYear() === currentYear
    ) {
      entries.forEach(({ category, amount }) => {
        if (!expenseMap[category]) expenseMap[category] = 0;
        expenseMap[category] += amount;
      });
    }
  });

  return Object.entries(expenseMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([category, amount]) => ({
      icon: categoryStyles[category]?.icon || "📁",
      name: category,
      amount: `$${amount}`,
      bgColor: categoryStyles[category]?.bgColor || "#eee"
    }));
};

const budgetData = getTopBudgetCategories();
const expenditureData = getTopExpenditureCategories();

    return(
        <>
            <div className="budgetcontainer">
            {showbudgetmodel && (
                <Addbudgetmodel
                    onAddbudget={onAddbudget}
                    onClose={() => {
                    setshowbudgetmodel(false);
                    setEditIndex(null);
                    }}
                    editing={editIndex !== null}
                    editData={budgets[editIndex]}
                    onDelete={()=>handleDeleteBudget(editIndex)}
                />
            )}

            <p className="title exp">Budget</p>
            <p className="welcomecard">Every rupee counts — make yours count twice.</p>
            <div className="aandprog">
                 <BudgetSummary balance={getDashboardData()} />{/*balance={generateBudgetSummary(user,new Date().getMonth(),new Date().getFullYear)} */}
                <Ies income={income} expenditure={expenditure} savings={savings} />
                <Top3 budgetData={budgetData} expenditureData={expenditureData}/>
            </div>
            
            <div className="lineandprog">
                <div className="downcontainer">
                    <div className="budgetprogresscontaienr">
                        <div className="goalheader">
                            <p className="expensecardtitle budget">Budget progress</p>
                            <div onClick={()=>setshowbudgetmodel(true)} ><Addnew /></div>
                            
                        </div>
                        {getBudgetsWithExpense().map((item, index) => (
                            <BudgetCardProgress
                                key={index}
                                title={item.title}
                                budget={item.budget}
                                expense={item.expense}
                                onEdit={() => {
                                setEditIndex(index);
                                setshowbudgetmodel(true);
                                }}
                            />
                        ))}

                        </div>
                    <div className="budgetlinechart">
                        <p className="expensecardtitle budget">Budget Chart</p>
                        <BudgetLineChart categoryData={generateCategoryData(user)}/>
                    </div>
                </div>
                
            </div>
        </div>
        </>
    )
}
export default Budget