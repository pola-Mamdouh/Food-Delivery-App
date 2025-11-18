import { useContext } from "react";
import FoodItem from "../../FoodItem/FoodItem";
import { StoreContext } from "../../context/StoreContext";

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  return (
    <section className="tpDishes">
      <div className="container">
        <h2 className="text-[clamp(1.5rem,4.5vw,3.5rem)] font-semibold mb-5!">
          Top dishes near you
        </h2>
        <div className="content grid lg:grid-cols-4 gap-4 md:grid-cols-2 sm:grid-cols-2">
          {food_list.map((item) => {
            if (category === "All" || category === item.category) {
              return <FoodItem key={item._id} {...item} />;
            }
          })}
        </div>
      </div>
    </section>
  );
};

export default FoodDisplay;
