import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { assets } from "../assets/assets";
const FoodItem = ({ _id, image, description, category, price }) => {
  const { cartItem, addToCart, removeFromCart } = useContext(StoreContext);
  return (
    <div key={_id} className="w-400px overflow-hidden shadow-sm rounded-2xl">
      <div className="relative">
        <img src={image} alt={description} className="w-full" />
        <div className="itemCount absolute bottom-1 right-1">
          {!cartItem[_id] ? (
            <img
              onClick={() => addToCart(_id)}
              className="cursor-pointer"
              src={assets.add_icon_white}
              alt="Add Icon"
            />
          ) : (
            <div className="absolute flex-between gap-1.5 p-2! rounded-3xl transition-all bottom-1 right-1 bg-white">
              <div className="removeImg w-10">
                <img
                  onClick={() => removeFromCart(_id)}
                  className="w-full cursor-pointer"
                  src={assets.remove_icon_red}
                  alt="Remove Icon"
                />
              </div>
              <p>{cartItem[_id]}</p>
              <div className="addImg w-10">
                <img
                  onClick={() => addToCart(_id)}
                  className="w-full cursor-pointer"
                  src={assets.add_icon_green}
                  alt="Add"
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="item-info p-3!">
        <div className="cat-rate flex-between">
          <h3 className="text-[clamp(1.7rem,4.5vw,.7rem)] font-bold">
            {category}
          </h3>
          <div className="rating">
            <img src={assets.rating_starts} alt="Rating starts" />
          </div>
        </div>
        <p className="text-gray-500 text-sm">{description}</p>
        <p className="text-2xl font-bold text-orange-700">{price}$</p>
      </div>
    </div>
  );
};

export default FoodItem;
