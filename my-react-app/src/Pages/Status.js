import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import './Status.css'
const StatusPage = ()=>{
    const [data , setdata] = useState(false)
    useEffect(()=>{
        const store = localStorage.getItem("laundryData")
        if (store){
            setdata(JSON.parse(store))
        }
    },[])
    const navigate = useNavigate()

    return(
        <>
            <h1>Current Status</h1>
            {data ?(
                <>
                <p>Bag No. - {data.bag}</p>
                <p>No. of Cloth - {data.cloths}</p>
                <p>Drop Date - {data.date}</p>
                <p>Current Status - {data.status}</p>
                </>
            ):(
                <p>No bag data found currently</p>
            )}
            <div className="bottom-menu">
                <button onClick={()=> navigate('/home')}>Home</button>
                <button onClick={()=> navigate('/status')}>Status</button>
                <button>History</button>
            </div>

        </>
    )
}
export default StatusPage