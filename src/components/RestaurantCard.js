import { CDN_URL } from "../utils/constants";

const RestaurantCard=(props)=>{
    const{resData}=props;
    const{
        cloudinaryImageId,
        cuisines,
        avgRating,
        costForTwo,
        deliveryTime
    }=resData?.data;
    return (
        <div className="res-card">
           
            <img className="card-img" src={CDN_URL+cloudinaryImageId} />
            <h3 className="res-title">{name}</h3>
            <h5>{cuisines.join(" ,")}</h5>   
            <h5>{avgRating}</h5>
            <h5>${costForTwo/100}FOR TWO</h5>
            <h5>{deliveryTime}minutes</h5>
        </div>
    )
}
export default RestaurantCard;