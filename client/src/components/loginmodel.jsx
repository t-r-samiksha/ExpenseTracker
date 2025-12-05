import { useState } from "react"

function LoginModel({ onClose, loginAuthentication}) {
  const [email, setemail] = useState();
  const [password, setpasword] = useState();

  return (
    <div className="modeloverlay">
      <div className="modelcontent">
        <button className="closebtn" onClick={onClose}>×</button>
        <h2 style={{ marginBottom: 8 }}>Login</h2>
        <p className='goalthink'>Manage your expenses with ease.</p>
        <input type="text" placeholder='Email' value={email} onChange={(e) => setemail(e.target.value)} />
        <input type="password" placeholder='Password' value={password} onChange={(e) => setpasword(e.target.value)} />
        <button className='addgoal' onClick={()=>loginAuthentication(email,password)}>Login</button>
      </div>
    </div>
  );
}
export default LoginModel