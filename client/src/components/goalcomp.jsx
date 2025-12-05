import React from 'react';
import '../styles/goalitem.css';
import CircularProgress from '../components/circleprogress.jsx'

const GoalItem = ({ percent, title, saved, goal,setshowsavemodel,setCurrentGoalTitle }) => {
  return (
    <>
    <div className="goalitem">
      <CircularProgress percentage={percent} />
      <p className="goaltext">{title}</p>
      <div className="cpart">

        <p className="cparttitle">Saved up</p>
        <p className="cmoney">${saved}</p>

      </div>

      <div className="cpart">

        <p className="cparttitle">Goal</p>
        <p className="cmoney">${goal}</p>

      </div>
    </div>
    <button className='savebtn' onClick={()=>{
      setshowsavemodel(true)
      setCurrentGoalTitle(title);
      }}>save</button>
    </>
  );
};

export default GoalItem;

