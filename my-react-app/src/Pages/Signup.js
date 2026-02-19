import {useState} from 'react'
import { useNavigate } from 'react-router-dom'
const SignupPage=()=>{
    const [name,setname] = useState("")
    const [email,setemail] = useState("")
    const [password,setpassword] = useState("")
    const navigate = useNavigate()
    const handleSignup = ()=>{
        const user = JSON.parse(localStorage.getItem("users")) || []
        const newuser = {name,email,password}
        user.push(newuser)
        localStorage.setItem("users",JSON.stringify(user))
        alert("Signup Done")
        navigate('/login')

    }
    return(
        <>
            <h1>Signup</h1>
            <input placeholder='Enter your name' onChange={(e)=> setname(e.target.value)}></input>
            <input placeholder='Enter your Email' onChange={(e)=> setemail(e.target.value)}></input>
            <input placeholder='Enter your Password' onChange={(e)=> setpassword(e.target.value)}></input>
            <button onClick={handleSignup}>Signup</button>
        </>
    )

}
export default SignupPage