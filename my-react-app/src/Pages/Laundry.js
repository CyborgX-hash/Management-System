import { useState, useEffect } from "react";
import bagsData from "./bag.json";
import "./Laundry.css";

const LaundryPage = () => {
  const [bags, setBags] = useState([]);
  const [search, setSearch] = useState("");
  const [foundBag, setFoundBag] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("bags");

    if (stored) {
      setBags(JSON.parse(stored));
    } else {
      setBags(bagsData);
      localStorage.setItem("bags", JSON.stringify(bagsData));
    }
  }, []);

  useEffect(() => {
    if (!search) {
      setFoundBag(null);
      return;
    }

    const bag = bags.find(
      (item) => item.bag.toLowerCase() === search.toLowerCase()
    );

    setFoundBag(bag || null);
  }, [search, bags]);

  const handleReceived = () => {
    if (!foundBag) return
    const update = bags.map((item)=>
        item.bag === foundBag.bag ?{...item,received:!item.received}:item
    )
    setBags(update)
    localStorage.setItem("bags",JSON.stringify(update))
    const stored = JSON.parse(localStorage.getItem("laundryData"))
    if (stored && stored.bad === foundBag.bad){
        stored.status = 'Washing Ongoing'
        localStorage.setItem("laundryData",JSON.stringify(stored))
    }
  };

  const handleDispatch = () => {
    if (!foundBag) return;
  
    if (!foundBag.received) {
      alert("Bag must be received first!");
      return;
    }
  
    const updated = bags.map((item) =>
      item.bag === foundBag.bag
        ? { ...item, dispatch: !item.dispatch }
        : item
    );
  
    setBags(updated);
    localStorage.setItem("bags", JSON.stringify(updated));
  
    const storedLaundry = JSON.parse(localStorage.getItem("laundryData"));
  
    if (storedLaundry && storedLaundry.bag === foundBag.bag) {
      storedLaundry.status = "Dispatched";
      localStorage.setItem("laundryData", JSON.stringify(storedLaundry));
    }
  };
  

  return (
    <div className="laundry-container">
      <div className="laundry-card">
        <h1>Search Bag</h1>

        <input
          type="text"
          placeholder="Enter Bag Number"
          value={search}
          onChange={(e) => setSearch(e.target.value.toUpperCase())}
        />

        {foundBag && (
          <div className="result-row">
            <h3>{foundBag.bag}</h3>

            <div className="checkbox-group">
              <label className={foundBag.received ? "active received" : ""}>
                <input
                  type="checkbox"
                  checked={foundBag.received}
                  onChange={handleReceived}
                />
                Received
              </label>

              <label className={foundBag.dispatch ? "active dispatch" : ""}>
                <input
                  type="checkbox"
                  checked={foundBag.dispatch}
                  onChange={handleDispatch}
                />
                Dispatched
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LaundryPage;
