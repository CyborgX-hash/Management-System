import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const LoginPage =()=>{
    const [email,setemail] = useState("")
    const [password,setpassword] = useState("")
    const navigate = useNavigate()
    const handleLogin = ()=>{
        const user = JSON.parse(localStorage.getItem("users"))
        const valid = user.find((user)=>user.email===email && user.password === password)
        if(valid){
            localStorage.setItem("currentuser",JSON.stringify(valid))
            navigate('/')
        }
        else{
            alert("invalid info.")
        }
        navigate('/home')
}
return (
    <>
    <h2>Login Page</h2>
    <input onChange={(e)=>setemail(e.target.value)} placeholder="Enter Your Email"></input>
    <input onChange={(e)=>setpassword(e.target.value)} placeholder="Enter your Password"></input>
    <button onClick={handleLogin}>Login</button>
    </>
)
}
export default LoginPage