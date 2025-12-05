import Card from '../components/card.jsx'
import '../styles/dashboard.css';
import Homecard from '../components/homecard.jsx';
import GoalItem from '../components/goalcomp.jsx';
import Addnew from '../components/addnew.jsx';
import TransactionItem from '../components/transactionitem.jsx';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';
import girl from '../assets/girl.png'
import Addgoalmodel from '../components/addgoalmodel.jsx';
import { useContext, useState,useEffect } from 'react';
import Savemodel from '../components/savemodel.jsx'
import { useNavigate } from 'react-router-dom';
// import { useContext } from 'react';
import {UserContext} from '../context/usercontext.jsx'
// import { Error } from 'mongoose';
import axios from 'axios'

function Dashboard(){

    const nav = useNavigate()
    const [showAddGoalModel,setShowAddGoalModel] = useState(false)
    const [showsavemodel,setshowsavemodel] = useState(false)
    const [currentGoalTitle, setCurrentGoalTitle] = useState(null);

    const {user,setUser} = useContext(UserContext)

    // const [goals,setgoals] = useState([
    //     { title: 'Buy a car ❗', saved: 6080, goal: 9500 },
    //     { title: 'Trip to Madrid 😍', saved: 705, goal: 3600 },
    //     { title: 'New bed 🛏️', saved: 495, goal: 600 }
    // ])

    const [goals,setgoals] = useState(user.goals)

    async function updateSaving(cost, title) {
    if (!cost || cost <= 0) {
        alert("Enter a valid amount");
        return;
    }

    const goal = goals.find(g => g.title === title);
    if (!goal) {
        alert("Goal not found");
        return;
    }

    if (goal.saved >= goal.goal) {
        alert("🎯 You've already reached your goal!");
        return;
    }

    const amountToAdd = Math.min(cost, goal.goal - goal.saved);

    try {
        const res = await axios.post('http://localhost:8080/update-goal', {
            email: user.email,
            title,
            cost: amountToAdd
        });

        if (res.status === 200) {
            setUser(prev => ({ ...prev, goals: res.data.goals }));
            setgoals(res.data.goals); // update from backend response
            alert('✅ Saved to your goal successfully!');
        } else {
            throw new Error('Server rejected');
        }
    } catch (err) {
        console.error(err);
        alert("Failed to update savings. Try again.");
    }

    setshowsavemodel(false);
}

    async function handleaddgoal(data){
        try{
            const res = await axios.post('http://localhost:8080/add-goal',{goal: data,email: user.email})
            if(res.status!==200) throw new Error('User not found')
            
            setgoals(res.data.goals)
            setUser(prev => ({ ...prev, goals: res.data.goals }));
            setShowAddGoalModel(false)
        }catch(err){
            console.log(err)
            alert('Error adding goal! Try again.')
        }
    }

    function mine(exp) {
    const all = [];

    for (const [date, transactions] of Object.entries(exp)) {
        for (const t of transactions) {
            all.push({ ...t, date });
        }
    }

    all.sort((a, b) => new Date(b.date) - new Date(a.date));

    const top4 = all.slice(0, 4);

    const result = {};
    for (const t of top4) {
        if (!result[t.date]) result[t.date] = [];
        result[t.date].push(t);
    }

    const sortedResult = Object.keys(result)
        .sort((a, b) => new Date(b) - new Date(a))
        .reduce((acc, key) => {
            acc[key] = result[key];
            return acc;
        }, {});
console.log(sortedResult)
    return sortedResult;
}


// const transactionsData = mine(user.expenses)

const [transactionsData, setTransactionsData] = useState(mine(user.expenses)); // Initial value

useEffect(() => {
    setTransactionsData(mine(user.expenses));
}, [user]);


function weeklydata(transactionsData) {
  const res = new Array(7).fill(0);

  const today = new Date();
  console.log("Today is:", today.toISOString());

  const currentDay = today.getDay();

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - currentDay);
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(today);
  endOfWeek.setDate(today.getDate() + (6 - currentDay));
  endOfWeek.setHours(23, 59, 59, 999);

  for (const [dateStr, trans] of Object.entries(transactionsData)) {
    const [year, month, day] = dateStr.split("-").map(Number);
    const thisDate = new Date(year, month - 1, day);

    console.log("Parsed expense date:", thisDate.toISOString());
    console.log("Is in this week?", thisDate >= startOfWeek && thisDate <= endOfWeek);
    if (thisDate >= startOfWeek && thisDate <= endOfWeek) {
      const weekDay = thisDate.getDay(); // Sunday = 0 ... Saturday = 6
      for (const t of trans) {
        res[weekDay] += t.amount;
      }
    }
  }

  console.log('Weekly Data:', res);
  return res;
}


    function balance(incomes,expenses){
        let t = 0
        for(var s of incomes){
            t+=s.amount
        }
        let e = 0
        for(var [_,trans] of Object.entries(expenses)){
            for(var tnx of trans){
                e+=tnx.amount
                // console.log('tns',tnx,tnx.amount)
            }
        }
        // console.log('dahs:',{total: t-e, spent: e,income: t})
        return {total: t-e, spent: e,income: t}
    }

    const data = {
        labels: ['Sun','Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'],
        datasets: [
        {
            label: 'Expenture',
            data: weeklydata(user.expenses),
            fill: false,
            borderColor: '#4F46E5',
            backgroundColor: '#4F46E5',
            tension: 0.4,
        },
        ],
    };

    const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
          color: '#f3f3f3'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

    function formatDate(d){
        const date = new Date(d)
        return `${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`
    }


    function handletransshowmore(){
        nav('/expenses')
    }

    function handlegoalsshowmore(){
        nav('/income')
    }

    function topcat(){
        // let top_count = 0
        let top_cat = {}
        for(let [_,t] of Object.entries(user.expenses)){
            for(let j of t){
                if(j.category in top_cat){
                    top_cat[j.category]+=j.amount
                }else{
                    top_cat[j.category] = j.amount
                }
            }
        }
        let max = 0
        let max_cat= ''
        for(let [c,a] of Object.entries(top_cat)){
            if(max<a){
                max=a
                max_cat=c
            }
        }
        return {cat: max_cat, amount: max}
    }

    function spentToday(){
        const today = new Date().toISOString().slice(0,10)
        let t = 0
        if (user.expenses[today]) {
            for (let txn of user.expenses[today]) {
                t += txn.amount;
            }
        }
        return t
    }

    function dailybudget(){
        let t = 0 
        for(let b of user.budget){
            t+=b.budget
        }
        return (t/31)-spentToday()
    }

    function mode(){
        let top_cat = {}
        let tt=0
        for(let [_,t] of Object.entries(user.expenses)){
            for(let j of t){
                if(j.category in top_cat){
                    top_cat[j.account]+=j.amount
                }else{
                    top_cat[j.account] = j.amount
                }
                tt+=1
            }
        }
        let max = 0
        let max_cat= ''
        for(let [acc,a] of Object.entries(top_cat)){
            if(max<a){
                max=a
                max_cat=acc
            }
        }
        return {account: max_cat, percent: (max/tt)}
    }

    function calculateAnnualIncome(incomeArray) {
        return incomeArray.reduce((total, item) => {
            if (item.type === 'recurring-monthly') {
            return total + item.amount * 12;
            } else {
            return total + item.amount;
            }
        }, 0);
    }

    return(
        <div className="dashboard-container">
            {showsavemodel && <Savemodel onClose={()=>setshowsavemodel(false)}  updateSaving={cost => updateSaving(Number(cost), currentGoalTitle)} />}
            {showAddGoalModel && <Addgoalmodel onClose = {()=>setShowAddGoalModel(false)} onAddgoal={handleaddgoal}/>}
            <div className="header">
                <p className="title">Dashboard</p>
                <p className="welcomecard">Welcome back!</p>
            </div>
            <div className="dashlayout">
                
                <div className="first">
                    <div className="cardcomholder">
                        <Card balance={balance(user.income,user.expenses)} />
                    </div>
                    <div className="otherdetcontainer">
                        <p className='otherdet' >Other details</p>
                        <div className="homecardcontainer">
                            <Homecard title='Spent Today' money={`$ ${spentToday()}`}  label='Total expenses'/>
                            <Homecard title='Most spent  on' money={` $ ${topcat().amount}`} label={`${topcat().cat}`} />
                            <Homecard title='Daily Budget Left' money={`${dailybudget().toFixed(2)}`} label='Monthly avg.'/>
                            <Homecard title='Cash / UPI Split' money={`${mode().account} ${mode().percent.toFixed(2)}%`} label='Mode'/>
                        </div>
                        <button className="showmore" onClick={handlegoalsshowmore}>Show more</button>
                    </div>

                    <div className="goalscontainer">
                        <div className="goalheader">
                            <p className='goaltitle' >Goals</p>
                            <div onClick = {()=>setShowAddGoalModel(true)}><Addnew/></div>
                        </div>
                        
                        <div className="goalcompcontainer">
                            {goals.map((g,index)=>(
                            <GoalItem percent={Math.round((g.saved/g.goal)*100)} title={g.title} saved={g.saved} goal={g.goal} key={index} setshowsavemodel={setshowsavemodel} setCurrentGoalTitle={setCurrentGoalTitle} />
                        ))}
                        </div>
                        {/* <button className="showmore">Show more</button> */}
                    </div>
                    

                    
                </div>
                <div className="second">
                    <div className="lasttransactions">
                        <p className="goaltitle trans">Last Transactions</p>
                        <div className="transconttitle">
                            <p className='tct'>Transaction</p>
                            <p className='tct'>Category</p>
                            <p className='tct'>Account</p>
                            <p className='tct'>Amount</p>
                        </div>
                            <div className="transcont">
                                
                                {Object.entries(transactionsData).map(([date,data],index) => (
                                    <div key={index} className="transelement">
                                        <p className='date'>{formatDate(date)}</p>
                                        {data.map((d,i)=>(
                                            <TransactionItem {...d} key={i} />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        <button className="showmore s600" onClick={handletransshowmore}>Show more</button>
                    </div>

                    <div className="expenditurereview">
                        <p className="goaltitle exp">Expenditure Review</p>
                        <Line data={data} options={options}/>
                    </div>
                </div>
                <div className="third">
                    <p className="goaltitle profile">My Profile</p>
                    <img src={user.gender==='Female'?girl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvagwv3d7SbuJddXtImP7sqtpvPo_fW4dNgOVKFEp5jfM-e8o-9lc6_StafMrqK7Yyp30&usqp=CAU'} alt="" className='profilepic' height={200}/>
                    <p className="name">{user.name}</p>

                    <div className="pair">
                        <p className='label'>Gender</p>
                        <p className='value'>{user.gender}</p>
                    </div>
                    <div className="pair">
                        <p className='label'>Occupation</p>
                        <p className='value'>{user.occupation}</p>
                    </div>
                    <div className="pair">
                        <p className='label'>Annul inc</p>
                        <p className='value'>{calculateAnnualIncome(user.income)}</p>
                    </div>
                    <div className="pair">
                        <p className='label'>Email</p>
                        <p className='value'>{user.email}</p>
                    </div>
                    <div className="pair">
                        <p className='label'>Mobile no</p>
                        <p className='value'>{user.mobile}</p>
                    </div>
                    <button className='logout' onClick={()=>{
                        
                        localStorage.removeItem('userData');
                        setUser(null);
                        nav('/')

                    }}>Logout</button>
                </div>
            </div>
        </div>
    )
}
export default Dashboard;
