import { useState } from "react";

function SignupModel({ onClose, signupHandler }) {
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    occupation: "",
    email: "",
    password: "",
    mobile: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  return (
    <div className="modeloverlay">
      <div className="modelcontent">
        <button className="closebtn" onClick={onClose}>×</button>
        <h2 style={{ marginBottom: 8 }}>Sign Up</h2>
        <p className='goalthink'>Create your FinWise account.</p>

        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input type="text" name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} />
        <input type="text" name="occupation" placeholder="Occupation" value={formData.occupation} onChange={handleChange} />
        <input type="text" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />
        <input type="text" name="mobile" placeholder="Mobile" value={formData.mobile} onChange={handleChange} />

        <button className='addgoal' onClick={() => signupHandler(formData)}>Sign Up</button>
      </div>
    </div>
  );
}

export default SignupModel;
