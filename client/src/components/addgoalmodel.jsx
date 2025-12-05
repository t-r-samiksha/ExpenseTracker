import { useState } from 'react'
import '../styles/addgoal.css'

function Addgoalmodel({onClose,onAddgoal}){
    const [title,settitle] = useState('')
    const percent = 0
    const saved= 0
    const [goal,setgoal] = useState('')
    
    function handleaddoalbtn(){
        if(!title || !goal){
            alert("Please fill Event and Goal")
            return
        }
        onAddgoal({title,percent,saved,goal})
    }


    return(
        <div className="modeloverlay">
            <div className="modelcontent">
                <button className="closebtn" onClick={onClose}>×</button>
                <h2 style={{marginBottom: 8}}>New goal</h2>
                <p className='goalthink'>What did u think of today?</p>
                <input type="text" placeholder='Event' value={title} onChange={(e)=>settitle(e.target.value)} />{/* value={oname} onChange={(e)=>setoname(e.target.value)} */}
                <input type="text" placeholder='Your goal' value={goal} onChange={(e)=>setgoal(e.target.value)} />
                <button className='addgoal' onClick={handleaddoalbtn}>Add goal</button>
            </div>
        </div>
    )
}
export default Addgoalmodel