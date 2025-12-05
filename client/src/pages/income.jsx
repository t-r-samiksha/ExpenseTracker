// import '../styles/income.css'
// import SavingsChart from '../components/savingsstats'
// import Ratio from '../components/ratio'
// import Atmcard from '../components/atmcard.jsx'
// import Addnew from '../components/addnew.jsx'
// import IncomeSources from '../components/incomesources.jsx'
// import Addincomemodel from '../components/addincomemodel.jsx'
// import { useState , useContext,useEffect} from 'react'
// import { UserContext } from '../context/usercontext.jsx'

// function Income(){
//     const [showincomemodel,setshowincomemodel]= useState(false)
//     const {user} = useContext(UserContext)

//     const [incomes,setincomes] = useState(user.income)

//   function onAddincome(data){
//     setincomes([...incomes,data])
//     setshowincomemodel(false)
//   }

// //    function onDeleteincome(indexToDelete) {
// //     const updated = incomes.filter((_, idx) => idx !== indexToDelete);
// //     setincomes(updated);
// //     alert("Deleted")
// //   }

//     function balanceForMonth(month = new Date().getMonth(), year = new Date().getFullYear()) {
//     const incomes = user.income;
//     const expenses = user.expenses;

//     // Calculate total income (assumes recurring incomes always count)
//     let totalIncome = 0;
//     for (const s of incomes) {
//         if (s.type === 'recurring-monthly' || s.type === 'monthly') {
//             totalIncome += s.amount;
//         } else if (s.date) {
//             const d = new Date(s.date);
//             if (d.getMonth() === month && d.getFullYear() === year) {
//                 totalIncome += s.amount;
//             }
//         }
//     }

//     // Calculate total expenses for the given month
//     let totalSpent = 0;
//     for (const [dateStr, trans] of Object.entries(expenses)) {
//         const d = new Date(dateStr);
//         if (d.getMonth() === month && d.getFullYear() === year) {
//             for (const tnx of trans) {
//                 totalSpent += tnx.amount;
//             }
//         }
//     }

//     async function onDeleteincome(indexToDelete) {
//     try {
//         const res = await fetch(`http://localhost:8080/context/user/income/${user.email}/${indexToDelete}`, {
//             method: 'DELETE',
//         });

//         if (res.ok) {
//             const data = await res.json();
//             setincomes(data.income); // Update frontend from DB
//             alert("Deleted from DB");
//         } else {
//             alert("Failed to delete from DB");
//         }
//     } catch (err) {
//         console.error("Delete error:", err);
//         alert("Server error");
//     }
// }

// useEffect(() => {
//     setincomes(user.income);
// }, [user]);


//     return {
//         income: totalIncome,
//         spent: totalSpent,
//         total: totalIncome - totalSpent
//     };
// }

//     function getDaysPassed() {
//         return new Date().getDate()
//     }


//     const { spent, income } = balanceForMonth();

//     const percentSpent = income === 0 ? 0 : ((spent / income) * 100).toFixed(1);
//     const percentRemaining = (100 - percentSpent).toFixed(1);

//     // const { spent, income } = balance();
//     const burnRate = (spent / getDaysPassed()).toFixed(1);

//     const getYearlySavings = (userData) => {
//         const months = [
//             'Jan', 'Feb', 'Mar', 'Apr',
//             'May', 'Jun', 'Jul', 'Aug',
//             'Sep', 'Oct', 'Nov', 'Dec'
//         ];

//         const monthlyIncome = userData.income
//             .filter(i => i.type === "recurring-monthly")
//             .reduce((acc, curr) => acc + curr.amount, 0); // ₹45,000

//         const oneTimeIncome = userData.income
//             .filter(i => i.type === "one-time")
//             .reduce((acc, curr) => acc + curr.amount, 0); // ₹5,000 (only for May)

//         const mayExpense = userData.budget.reduce((acc, item) => acc + item.expense, 0); // ₹3,425
//         const estimatedOtherExpense = Math.round(mayExpense * 0.85); // estimate for other months

//         const savings = months.map((month, i) => {
//             const income = month === 'May' ? monthlyIncome + oneTimeIncome : monthlyIncome;
//             const expenses = month === 'May' ? mayExpense : estimatedOtherExpense;
//             return income - expenses;
//         });

//         return savings;
//         };

//         const savings = getYearlySavings(user)

//     return(
//         <>
//         <div className="incomecontainer">
//             {showincomemodel && <Addincomemodel onClose={()=>setshowincomemodel(false)} onAddincome={onAddincome} />}
            
//             <p className="title exp">Income</p>
//             <p className='welcomecard exp'>Know your inflow, control your outflow.</p>
//             <div className="rightandleft">
//                 <div className="left">
                    
//                     <div className="titleandadd">
//                         <p className='expensecardtitle' style={{paddingLeft: 20, marginTop: 44}}>Income Sources</p>
//                         <div onClick={()=>setshowincomemodel(true)}><Addnew /></div>
//                     </div>
                    
//                     <IncomeSources incomes={incomes} onDeleteincome={onDeleteincome} />
                    
//                 </div>
//                 <div className="right">
//                     <div className="">
//                         <Ratio expenses={percentSpent} income={percentRemaining} spendingRatio={burnRate} />
//                         <SavingsChart savings={savings} />
//                     </div>
//                     {/* <Atmcard name='Axis Bank' bal={870.67}/> */}
//                     {/* <Atmcard name='Savings' bal={78.7}/> */}
//                     {/* <Atmcard name='ICICI Bank' bal={674.54}/> */}
//                     {/* <Atmcard name='IndusInd Bank' bal={67.54}/> */}
//                 </div>
//             </div>

//         </div>
//         </>
//     )
// }
// export default Income

import '../styles/income.css';
import SavingsChart from '../components/savingsstats';
import Ratio from '../components/ratio';
import Addnew from '../components/addnew.jsx';
import IncomeSources from '../components/incomesources.jsx';
import Addincomemodel from '../components/addincomemodel.jsx';
import { useState, useContext, useEffect } from 'react';
import { UserContext } from '../context/usercontext.jsx';

function Income() {
    const [showincomemodel, setshowincomemodel] = useState(false);
    const { user,setUser } = useContext(UserContext);
    const [incomes, setincomes] = useState(user.income);

    useEffect(() => {
        setincomes(user.income);
    }, [user]);

    async function onDeleteincome(indexToDelete) {
    try {
        const res = await fetch(`http://localhost:8080/context/user/income/${user.email}/${indexToDelete}`, {
            method: 'DELETE',
        });

        if (res.ok) {
            const data = await res.json();
            setincomes(data.income);
            setUser({ ...user, income: data.income }); // ✅ fixed line
            // alert("Deleted from DB
        } 
    } catch (err) {
        console.error("Delete error:", err);
        // alert("Server error");
    }
}


    async function onAddincome(data) {
    try {
        const res = await fetch(`http://localhost:8080/context/user/income/${user.email}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            const result = await res.json();
            setincomes(result.income); 
            setUser({ ...user, income: result.income })
            alert("Income added to DB");
        } else {
            alert("Failed to add income");
        }
    } catch (err) {
        console.error("Error adding income:", err);
        alert("Server error");
    }

    setshowincomemodel(false);
}


    function balanceForMonth(month = new Date().getMonth(), year = new Date().getFullYear()) {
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

        let totalSpent = 0;
        for (const [dateStr, trans] of Object.entries(user.expenses)) {
            const d = new Date(dateStr);
            if (d.getMonth() === month && d.getFullYear() === year) {
                for (const tnx of trans) {
                    totalSpent += tnx.amount;
                }
            }
        }

        return {
            income: totalIncome,
            spent: totalSpent,
            total: totalIncome - totalSpent
        };
    }

    const { spent, income } = balanceForMonth();
    const percentSpent = income === 0 ? 0 : ((spent / income) * 100).toFixed(1);
    const percentRemaining = (100 - percentSpent).toFixed(1);
    const burnRate = (spent / new Date().getDate()).toFixed(1);

    function getYearlySavings(userData) {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        const monthlyIncome = userData.income
            .filter(i => i.type === "recurring-monthly")
            .reduce((acc, curr) => acc + curr.amount, 0);

        const oneTimeIncome = userData.income
            .filter(i => i.type === "one-time")
            .reduce((acc, curr) => acc + curr.amount, 0);

        const mayExpense = userData.budget.reduce((acc, item) => acc + item.expense, 0);
        const estimatedOtherExpense = Math.round(mayExpense * 0.85);

        return months.map(month => {
            const thisIncome = month === 'May' ? monthlyIncome + oneTimeIncome : monthlyIncome;
            const thisExpense = month === 'May' ? mayExpense : estimatedOtherExpense;
            return thisIncome - thisExpense;
        });
    }

    const savings = getYearlySavings(user);

    return (
        <>
            <div className="incomecontainer">
                {showincomemodel && (
                    <Addincomemodel onClose={() => setshowincomemodel(false)} onAddincome={onAddincome} />
                )}

                <p className="title exp">Income</p>
                <p className='welcomecard exp'>Know your inflow, control your outflow.</p>

                <div className="rightandleft">
                    <div className="left">
                        <div className="titleandadd">
                            <p className='expensecardtitle' style={{ paddingLeft: 20, marginTop: 44 }}>Income Sources</p>
                            <div onClick={() => setshowincomemodel(true)}><Addnew /></div>
                        </div>

                        <IncomeSources incomes={incomes} onDeleteincome={onDeleteincome} />
                    </div>

                    <div className="right">
                        <Ratio expenses={percentSpent} income={percentRemaining} spendingRatio={burnRate} />
                        <SavingsChart savings={savings} />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Income;
