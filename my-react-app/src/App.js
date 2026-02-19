import './App.css';
import UserPage from "./Pages/UserPage";
import StatusPage from "./Pages/Status";
import LoginPage from'./Pages/Login'
import SignupPage from './Pages/Signup'
import LaundryPage from './Pages/Laundry'
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignupPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/home" element={<UserPage />} />
        <Route path="/status" element={<StatusPage />} />
        <Route path="/laundry" element={<LaundryPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
