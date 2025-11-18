import "./cart.css";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/assets";
import { Link } from "react-router";
import CartTotals from "../CartTotals/CartTotals";

const Cart = () => {
  const { food_list, cartItem, removeFromCart } =
    useContext(StoreContext);
  return (
    <div className="cart py-15!">
      <div className="container">
        <div className="content">
          <table className="w-full my-10!">
            <thead>
              <tr>
                <th>item</th>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {food_list
                .filter((item) => cartItem[item._id] > 0)
                .map((item) => {
                  return (
                    <tr key={item._id}>
                      <td className="w-[50px] h-[50px]">
                        <img
                          src={item.image}
                          alt="item img"
                          className="w-full h-full"
                        />
                      </td>
                      <td>{item.name}</td>
                      <td>{item.price}$</td>
                      <td>{cartItem[item._id]}</td>
                      <td>{item.price * cartItem[item._id]}$</td>
                      <td className=" ">
                        <div className="cross flex-center">
                          <img
                            src={assets.cross_icon}
                            alt="cross icon"
                            onClick={() => removeFromCart(item._id)}
                            className="cursor-pointer w-3 h-3"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          <div className="total-promo flex justify-between max-md:flex-col gap-2">
            <CartTotals buttonText={"PROCEED TO CHECKOUT"}/>
            <div className="promo w-[50%] max-md:w-full flex flex-col gap-2 font-semibold text-gray-600">
              <p>if you have a promo code, Enter it here</p>
              <div className="promo-input w-full flex">
                <input
                  type="text"
                  placeholder="promo code"
                  className="w-[75%]  h-10 p-1! pl-2! bg-gray-200 rounded-l-sm "
                />
                <button className="bg-black text-white px-4! w-[25%] h-10 rounded-sm cursor-pointer">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
