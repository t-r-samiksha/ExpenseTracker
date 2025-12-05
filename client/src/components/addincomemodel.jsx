import { useState } from "react"

function Addincomemodel({onClose, onAddincome}){
    const [title,settile] = useState('')
    const [amount,setamount] = useState('')
    const [type,settype] = useState('one-time')
    const types = ['one-time','recurring','recurring-monthly']

    function handleaddincomebtn(){
        if(!title || !amount ){
            alert("Please enter the details!")
            return
        }
        console.log(title,amount,type)
        onAddincome({source: title,amount,type})
        
    }

    return(
        <>
        <div className="modeloverlay">
            <div className="modelcontent">
                <button className="closebtn" onClick={onClose}>×</button>
                <h2 style={{marginBottom: 8}}>New Salary</h2>
                <p className='goalthink'>What did u earn today?</p>
                <input type="text" placeholder='Title' value={title} onChange={(e)=>settile(e.target.value)} />
                <input type="text" placeholder='Amount' value={amount} onChange={(e)=>setamount(e.target.value)}/>{/*  value={goal} onChange={(e)=>setgoal(e.target.value)} */}
                <select value={type} onChange={(e)=>settype(e.target.value)}>
                    <option disabled>Type</option>
                    {
                        types.map((a,i)=><option key={i}>{a}</option>)
                    }
                </select>
                <button className='addgoal' onClick={handleaddincomebtn}>Add income</button>{/*  onClick={handleaddoalbtn} */}
            </div>
        </div>
        </>
    )
}
export default Addincomemodel