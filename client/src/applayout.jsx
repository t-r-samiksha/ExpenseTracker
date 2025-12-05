import { Outlet } from "react-router-dom"
import Sidebar from "./components/sidebar.jsx"
import Navbar from "./components/navbar.jsx"
import './styles/applayout.css'
function Applayout(){
    return(
        <>
        <div className="mainlayout">
            <Navbar />
            <Outlet />
        </div>
        </>
    )
}
export default Applayout