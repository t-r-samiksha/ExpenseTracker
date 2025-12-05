import { useState } from "react";
import axios from 'axios';
import SignupModel from '../components/signupmodel';
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/usercontext";

function Signup() {
  const [showSignupModel, setShowSignupModel] = useState(false);
  const nav = useNavigate()
  const {setUser} = useContext(UserContext)

  async function signupHandler(formData) {
    try {
      const res = await axios.post('http://localhost:8080/context/signup', {
        ...formData,
        goals: [],
        expenses: {},
        budget: [],
        income: []
      });
      alert("Signup successful!");
        setUser(res.data.user)
      setShowSignupModel(false);
      nav('/dashboard')
    } catch (err) {
      console.error("Signup failed:", err);
      alert("Signup failed. Try again.");
    }
  }

  return (
    <>
      {showSignupModel && (
        <SignupModel
          signupHandler={signupHandler}
          onClose={() => setShowSignupModel(false)}
        />
      )}
      <button className="header-home-button" onClick={() => setShowSignupModel(true)}>
        Sign Up
      </button>
    </>
  );
}

export default Signup;
