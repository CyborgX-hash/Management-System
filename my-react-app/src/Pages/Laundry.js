import {useState} from 'react'
import bags from './bag.json'
const LaundryPage = ()=>{
    const [search,setsearch] = useState("")
    const filterData = bags.filter((bg)=>bg.bag.toLowerCase().includes(search.toLowerCase()))

    return (
        <>
        <h1>Search Bag</h1>
        <input placeholder='Search For Bag' onChange={(e)=> setsearch(e.target.value)}></input>

        {filterData.map((item, index) => (
            <div key={index}>
                <p>Bag: {item.bag}</p>
            
            </div>
        ))}
        </>
    )

}
export default LaundryPage