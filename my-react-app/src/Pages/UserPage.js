import React, {useState,useEffect} from "react";
import {useNavigate} from "react-router-dom"
import './UserPage.css';
const UserPage = () => {
    const [submit, setSubmit] = useState(false);
    const [bag,setbag] = useState("");
    const [cloths,setcloths] = useState("");
    const [date,setdate] = useState("");
const navigate = useNavigate()
    useEffect(()=>{
        const data = localStorage.getItem("laundryData");
        if (data){
            const parse = JSON.parse(data);
            setbag(parse.bag)
            setcloths(parse.cloths)
            setdate(parse.date)
            setSubmit(true)
        }
    },[])
    const handleSubmit =()=>{
        const detail = {bag,cloths,date}
        localStorage.setItem("laundryData",JSON.stringify(detail))
        setSubmit(true)
    }


    return (
        <div>
            <navbar className="navbar">
                <h1>Learner Dashboard</h1>
            </navbar>
            <input placeholder="Enter Bag No." onChange={(e)=> setbag(e.target.value)}></input>
            <br/>
            <input placeholder="No. of Cloths" type="number" onChange={(e)=>setcloths(e.target.value)}></input>
            <br/>
            <input type="Date" onChange={(e)=>setdate(e.target.value)}></input>
            <br/>
            <button onClick={handleSubmit}>Submit</button>

            {/* {submit && (
                <div className="detail">
                    <h1>Details</h1>
                    <p>bagno. :-{bag}</p>
                    <p>No.of cloths :-{cloths}</p>
                    <p>Drop Date :-{date}</p>
                </div>
            )} */}

            <div className="bottom-menu">
                <button onClick={()=>navigate('/home')}>Home</button>
                <button onClick={()=> navigate('/status')}>Status</button>
                <button>History</button>
            </div>

        </div>
    )
}
export default UserPage;
