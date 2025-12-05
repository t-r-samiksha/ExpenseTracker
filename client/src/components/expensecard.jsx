import Minicard from '../components/minicard.jsx'
import '../styles/expensecard.css'

function Expensecard({balance}){
    const {savings,spent,income,budget} = balance
    return(
        <div className='expensecardcontainer'>
        <p className='expensecardtitle'>Financial Overview</p>
        <div className="minicardcompcontainer">
            <Minicard label='Total income' money={income} bgcolor='#F3E7FD' />
            <Minicard label='Budget' money={budget} bgcolor='#FFF1DC' />
            <Minicard label='Total Expenses' money={spent} bgcolor='#FFE0E2' />
            <Minicard label='Savings' money={savings} bgcolor='#E4FAF8' />
        </div>
        </div>
    )
}
export default Expensecard