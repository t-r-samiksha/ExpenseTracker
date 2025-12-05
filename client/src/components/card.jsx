import '../styles/card.css'

function Card({balance}){
    return(
        <>
        <div className="cardcontainer">
            <p className="text">My Balance</p>
            <p className='mainmoney'>$ {balance.total}</p>
            <div className="lower">
                
                <div className="part">
                    <p className="text">Income</p>
                    <p className='money'>+ ${balance.income}</p>
                </div>
                <div className="part">
                    <p className="text">Spend</p>
                    <p className='money'>+ ${balance.spent}</p>
                </div>
                
            </div>
            

        </div>
        </>
    )
}
export default Card