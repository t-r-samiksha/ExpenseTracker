import { useState } from "react"

function Savemodel({onClose , updateSaving}){
    const [cost,setcost] = useState()
    function handledonebtn(){
        updateSaving(cost)
    }
    return(
        <>
        <div className="modeloverlay">
            <div className="modelcontent">
                <button className="closebtn" onClick={onClose}>×</button>
                <h2 style={{marginBottom: 8}}>New saving</h2>
                <p className='goalthink'>How much are u gonna save today?</p>
                <input type="text" placeholder='Cost' value={cost} onChange={(e)=>setcost(e.target.value)} />
                <button className='addgoal' onClick={handledonebtn}>Done</button>
            </div>
        </div>
        </>
    )
}
export default Savemodel