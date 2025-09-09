import RestaurantCard from "./RestaurantCard";
import { useState } from "react";
import resList from "../utils/mockData";


const Body=()=>{
    const [resList1,setResList]=useState(resList)
    return(
        <div className="body">
            <div className="filter">
                <button className="filter-btn"
                 onClick={()=>{
                    const filteredData=resList1.filter(
                        (res)=> Number(res.data.avgRating)>4.0);
                        setResList(filteredData); 
                }

                 }>Top Rated Restaurants</button>
            </div>
            <div className="res-container">
                {
                    resList1.map((restaurant)=>(<RestaurantCard key={restaurant.data.id} resData={restaurant}/>))
                }
                
            </div>

        </div>
    )
}

export default Body;