
import { useContext } from "react";
import { UserContext } from "../context/usercontext";
import axios from 'axios';
import LoginModel from '../components/loginmodel.jsx'
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const { setUser } = useContext(UserContext);
  const [showloginmodel,setshoeloginmodel] = useState(false)
  const nav = useNavigate()
  async function loginAuthentication(email,password) {
    try {
      const res = await axios.post('http://localhost:8080/context/user', {
        email:email,
        password: password
      });
      console.log('User data:', res.data);
      setUser(res.data);
      setshoeloginmodel(false);
      nav('/dashboard')

    } catch (err) {
      console.error('Login failed:', err);
    }
  }

  return (
    <>
    {showloginmodel&&<LoginModel loginAuthentication={loginAuthentication} onClose={()=>setshoeloginmodel(false)} />}
    <button onClick={()=>setshoeloginmodel(true)} className="header-home-button">Login</button>
    </>
  );
}

export default Login;
