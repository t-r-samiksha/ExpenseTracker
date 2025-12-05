import { useState } from "react"

function Addbudgetmodel({ onClose, onAddbudget, editing = false, editData = {} , onDelete}) {
  const [title, settile] = useState(editData.title || '');
  const [budget, setbudget] = useState(editData.budget || '');
  // const expense = editing ? editData.expense : 0;
  // console.log(expense,0===expense)

  function handleaddbudgetbtn() {
    if (!title || !budget) {
      alert("Please enter the details!");
      return;
    }
    onAddbudget({ title, budget });
  }

  return (
    <div className="modeloverlay">
      <div className="modelcontent">
        <button className="closebtn" onClick={onClose}>×</button>
        <h2 style={{ marginBottom: 8 }}>{editing ? "Edit Budget" : "New Budget"}</h2>
        <p className='goalthink'>What's your plan today?</p>
        <input type="text" placeholder='Title' value={title} onChange={(e) => settile(e.target.value)} />
        <input type="number" placeholder='Budget' value={budget} onChange={(e) => setbudget(e.target.value)} />
        <button className='addgoal' onClick={handleaddbudgetbtn}>{editing ? "Save Changes" : "Add Budget"}</button>
        {editing && (
          <p style={{textAlign: "center",fontFamily: 'poppins'}}>
            Or
          </p>
        )}
        {editing && (
          <button className="addgoal" onClick={onDelete}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
export default Addbudgetmodel