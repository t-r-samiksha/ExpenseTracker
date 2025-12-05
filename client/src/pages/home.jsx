import '../styles/home.css';
import Signup from '../pages/signup.jsx'
import { useNavigate } from 'react-router-dom';
import Login from '../pages/login.jsx'
function Home() {
    const nav = useNavigate()
    return (
        <>
        {/* <Navbar /> */}
        <nav className="header-home">
            <img src='https://cdn-icons-png.flaticon.com/128/1763/1763477.png' height={50}></img>
            <p  className='home-header-p' style={{display: 'inline-block', marginRight: 30}}>FinWise </p>
            <Login />
            <Signup />
        </nav>
        <div className="home-container">
            
            <div className="home-text">
                <h1>Manage Money <span>With Peace of Mind</span></h1>
                <p>Take a moment to breathe, reflect, and log your day’s expenses.
Our tracker helps you stay financially mindful — effortlessly and beautifully.
Because your money deserves calm too.</p>
                {/* <button onClick={()=>nav('/dashboard')}>Start Tracking</button> */}
                <div style={{height: 30}}></div>
                {/* <Login /> */}
            </div>
            <div className="home-image">
                <img
                    src="https://cdn.dribbble.com/userupload/29211708/file/original-fb522f7fe13de62431bb2f9950fb28fd.jpg?resize=752x&vertical=center"
                    alt="Nature"
                    className="homeimg"
                />
            </div>
        </div>
        </>
    );
}

export default Home;
