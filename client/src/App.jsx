import Dashboard from "./pages/dashboard";
import Home from "./pages/home"
import './index.css'
import { BrowserRouter as Router, Route, Routes , useLocation} from 'react-router-dom';
import Applayout from './applayout.jsx'
import Expenses from './pages/expenses.jsx'
import Income from './pages/income.jsx'
import Budget from './pages/Budget.jsx'
import { UserProvider } from "./context/usercontext.jsx";

function App() {
  return (
    <>
    <UserProvider>
    <Router>
      {/* <Navbar /> */}
      <Routes>
        
        <Route 
          path="/" element={<Home />}>
        </Route>

        <Route element={<Applayout />}>
            <Route 
              path="/dashboard" element={<Dashboard />}>
            </Route>
            <Route 
              path="/income" element={<Income />}>
            </Route>
            <Route 
              path="/expenses" element={<Expenses />}>
            </Route>
            <Route 
              path="/budget" element={<Budget />}>
            </Route>
        </Route>

        

      </Routes>
    </Router>
    </UserProvider>
    </>
  )
}

export default App
