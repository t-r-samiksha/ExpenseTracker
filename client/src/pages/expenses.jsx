import Expensecard from "../components/expensecard"
import '../styles/expenses.css'
import TransactionItem from "../components/transactionitem.jsx";
import SpendingByCategory from '../components/category.jsx'
import Addnew from '../components/addnew.jsx'
import MyCalendar from '../components/calandercomp.jsx'
import AddExpenseModal from "../components/addexpensemodel.jsx";
import { useEffect, useState, useContext } from "react";
import axios from 'axios'
import { UserContext } from "../context/usercontext.jsx";
// import { useNavigate } from "react-router-dom";

function Expenses(){

    

    function balance(incomes,expenses,budget){
        const cmonth = new Date().getMonth()
        const cyear = new Date().getFullYear()
        let t = 0
        for(var s of incomes){
            t+=s.amount
        }
        let e = 0
        for(var [d,trans] of Object.entries(expenses)){
            const date = new Date(d)
            if(date.getMonth()===cmonth && date.getFullYear()===cyear){
                for(var tnx of trans){
                    e+=tnx.amount
                    // console.log('tns',tnx,tnx.amount)
                }
            }
            
        }
        
        let b = 0
        for(var d of budget){
            b+=d.budget
        }
        console.log({savings: t-e, spent: e,income: t,budget: b})
        return {savings: t-e, spent: e,income: t,budget: b}
    }

    function categorywisedata() {
    const res = {};
    const cmonth = new Date().getMonth();
    const cyear = new Date().getFullYear();

    // Step 1: Aggregate category-wise totals for current month
    for (const [dateStr, tnxList] of Object.entries(user.expenses)) {
        const date = new Date(dateStr);
        if (date.getMonth() === cmonth && date.getFullYear() === cyear) {
            for (const t of tnxList) {
                const category = t.category;
                const amount = Number(t.amount);
                res[category] = (res[category] || 0) + amount;
            }
        }
    }

    const sorted = Object.entries(res).sort((a, b) => b[1] - a[1]);

    const final = {};
    let othersTotal = 0;

    sorted.forEach(([cat, amt], index) => {
        if (index < 4) {
            final[cat] = amt;
        } else {
            othersTotal += amt;
        }
    })

    if (othersTotal > 0) {
        final["Others"] = othersTotal;
    }

    console.log(final);
    return final;
}

    const [edate,setEdate] = useState(null)
    const [ecat,setEcat] = useState(null)
    const [eacc,setEacc] = useState(null)

    const {user,setUser} = useContext(UserContext)


    const [page,setpage] = useState(1);
    const categoryData = {
        Food: 350,
        Travel: 200,
        Shopping: 180,
        Utilities: 120,
        Entertainment: 90,
    };

    const defaultCategories = [
  "Cafes",
  "Coffee",
  "Food",
  "Flowers",
  "Groceries",
  "Transport",
  "Books",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Rent",
  "Salary",
  "Travel"
];

const customCategories = user.budget
  .map(b => b.title)
  .filter(title => !defaultCategories.includes(title));

const categories = [...defaultCategories, ...new Set(customCategories)];




    // const handleShowMore = () => {
    //     const nextPage = page + 1;
    //     setpage(nextPage);
    //     console.log(nextPage)
    // };
    function formatDate(d){
            const date = new Date(d)
            return `${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`
        }

    // {
    //         "2025-05-23": [
    //             { name: 'Sea Sound', category: 'Cafes', account: 'Salary', amount: '850.00' },
    //             { name: 'AromaKava', category: 'Coffee', account: 'Salary', amount: '11.40' },
    //             { name: 'Silpo', category: 'Food', account: 'Cash', amount: '81.04' }
    //         ],
    //         "2025-05-22": [
    //             { name: 'Orchid24.com', category: 'Flowers', account: 'Salary', amount: '25.71' }
    //         ],
    //         "2025-05-21": [
    //             { name: 'Moon Café', category: 'Cafes', account: 'Cash', amount: '13.20' },
    //             { name: 'BookNest', category: 'Books', account: 'Salary', amount: '45.00' }
    //         ],
    //         "2025-06-10": [
    //             { name: 'Grocy', category: 'Groceries', account: 'Cash', amount: '92.35' },
    //             { name: 'Uber', category: 'Transport', account: 'Salary', amount: '16.90' }
    //         ]
    // }

    const [transactionsData,setTransactionsData] = useState(user.expenses)

    const [displayTransactionsData,setDisplayTransactionsData] = useState(transactionsData)
    const [visibleCount, setVisibleCount] = useState(4);
    useEffect(() => {
        let temp = {};

        Object.entries(transactionsData).forEach(([date, transactions]) => {
            // If a specific date is selected and doesn't match, skip this date
            if (edate && edate !== date) return;

            // Apply filters
            const filtered = transactions.filter(tx => {
                const matchCategory =  ecat && ecat !== "All categories" ? tx.category === ecat : true;
                const matchAccount = eacc && eacc !== "All accounts" ? tx.account === eacc : true;
                return matchCategory && matchAccount;
            });

            if (filtered.length > 0) {
                temp[date] = filtered;
            }
        });

        setDisplayTransactionsData(temp);
    }, [edate, eacc, ecat, transactionsData]);


    const [showModal, setShowModal] = useState(false);
    
    async function onAddexpense(newexpense){
        const date = newexpense.odate
        const entry = {
            name: newexpense.oname,
            category: newexpense.ocat,
            account: newexpense.oacc,
            amount: Number(newexpense.oamt)
        }
        try{
            const res=await axios.post('http://localhost:8080/addexpense',{date,entry,email: user.email})

            if (res.status !== 200) throw new Error('Failed to save expense');

            

            // let updated = {...transactionsData};
            // if(date in updated){
            //     updated[date] = [entry,...updated[date]]
            // }else{
            //     updated[date] = [entry]
            // }
            setUser(prev => ({ ...prev, expenses: res.data.expenses }))
            setTransactionsData(res.data.expenses)
            console.log('data',res.data.expenses)
            setShowModal(false)
            alert('Expense added')

        }catch(err){
            console.error(err)
            alert('Failed to add expense. Try again.')
        }
        
    }

    return(
        <>
        <div className="expensecontainer">
            {showModal && <AddExpenseModal onClose={() => setShowModal(false)} onAddexpense={onAddexpense}/>}
            <p className="title exp">Expenses</p>
            <p className="welcomecard exp">Spending wisely is smarter than earning wildly.</p>
            <div className="rightandleft">
            <div className="left">
            <div className="finandcat">
                <div className='expensecardcomponentcontainer'>
                    <Expensecard balance={balance(user.income,user.expenses,user.budget)}/>
                </div>
                <div className="expensecardcomponentcontainer">
                    <SpendingByCategory data={categorywisedata()} />
                </div>
                {/* <div style={{height: 300}} className="hlo">hi</div> */}
            </div>
            <div className="expensehistory">
                        <div className="titleandadd">
                            <p className="goaltitle trans">Expense History</p>
                            <div onClick={() => setShowModal(true)}><Addnew /></div>
                        </div>
                        <div className="transconttitle">
                            <p className="tct" style={{paddingLeft: 50}}>Date</p>
                            <p className="tct" style={{width: 100}}>Category</p>
                            <p className="tct" style={{paddingRight: 50}}>Account</p>
                        </div>
                        <div className="filters">
                            <input type="date" className="inputexp" value={edate===null?'':edate} onChange={(e)=>setEdate(e.target.value)}/>
                            {/* <input type="text" placeholder="Title" /> */}
                            <select name="" id="" style={{width: 200}} className="inputexp" value={ecat===null?'All categories':ecat} onChange={(e)=>setEcat(e.target.value)}>
                                <option >All categories</option>
                                {categories.map((item,index)=>(
                                    <option key={index}>{item}</option>
                                ))}
                                <option value="">Cafes</option>
                            </select>
                            
                            <select name="" id=""  style={{width: 200}} className="inputexp" value={eacc===null?'All Accounts':eacc} onChange={(e)=>setEacc(e.target.value)}>
                                <option >All accounts</option>
                                <option >Cash</option>
                                <option >Salary</option>
                            </select>
                        </div>
                        <div className="transconttitle">
                            <p className='tct' style={{marginRight: 190}}>Transaction</p>
                            <p className='tct'>Category</p>
                            <p className='tct'>Account</p>
                            <p className='tct'>Amount</p>
                        </div>
                        
                            <div className="transcont">
    {Object.keys(displayTransactionsData).length > 0 ? (
        Object.entries(displayTransactionsData)
            .sort((a, b) => new Date(b[0]) - new Date(a[0]))
            .slice(0, visibleCount) // limit by count
            .map(([date, data], index) => (
                <div key={index} className="transelement">
                    <p className='date'>{formatDate(date)}</p>
                    {data.map((d, i) => (
                        <TransactionItem {...d} key={i} />
                    ))}
                </div>
            ))
    ) : (
        <p style={{ fontFamily: 'poppins', textAlign: "center", color: 'grey' }}>No results</p>
    )}
</div>

            {Object.entries(displayTransactionsData).length > visibleCount && (
                <button onClick={() => setVisibleCount(prev => prev + 3)} className="showmore s750">Show more</button>
            )}
                        {/* <button onClick={handleShowMore} className="showmore s750">Show more</button> */}
                        {/* <div className="bottom"> */}
                            {/* <label className="lrpage">{"< Newer"}</label> */}
                            {/* <button className="showmore s750">Show more</button> */}
                            {/* <label className="lrpage">{"Older >"}</label> */}
                        {/* </div> */}
            </div>
            </div>
            <div className="right">
                <div className="calendercontainer">
                    <MyCalendar />
                </div>
            </div>
            </div>
        </div>
        </>
    )
}
export default Expenses