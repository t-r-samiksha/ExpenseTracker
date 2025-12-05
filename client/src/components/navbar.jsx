import '../styles/navbar.css';
import { useState } from 'react';
import {useNavigate,useLocation} from 'react-router-dom'
import { useEffect } from 'react';

function Navbar() {

    const loc = useLocation()
    const [isSelected,setisSelected] = useState(loc.pathname)
    const nav = useNavigate();
    
    useEffect(() => {
        setisSelected(loc.pathname);
    }, [loc.pathname])


     const navItems = [
        // { id: 'home', label: 'Home',path: '/' },
        { id: 'dashboard', label: 'Dashboard',path: '/dashboard' },
        { id: 'expenses', label: 'Expenses',path: '/expenses' },
        { id: 'budget', label: 'Budget',path: '/budget' },
        { id: 'income', label: 'Income',path: '/income' }
    ];

    function homeonclickhandler(n){
        nav(n.path)
    }

    return (
        <nav className="navbar">
        <ul className="nav-list">
            {
                navItems.map((n,index)=><li className={`nav-item ${isSelected===n.path?'selected':''}`} key={index} onClick={()=>homeonclickhandler(n)}>{n.label}</li>)
            }
        </ul>
        </nav>
  );
}

export default Navbar;
