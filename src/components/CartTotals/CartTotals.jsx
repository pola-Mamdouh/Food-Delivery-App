import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { Link } from "react-router";

const CartTotals = ({ buttonText }) => {
  const { getTotalAmount } = useContext(StoreContext);
  return (
    <div className="cart-total w-[50%] max-md:w-full">
      <h2 className="font-bold text-2xl">Cart Totals</h2>
      <div className="subT flex-between w-[80%] max-md:w-full py-3! border-b-1 border-gray-300">
        <p>Subtotal</p>
        <p>{getTotalAmount()}$</p>
      </div>
      <div className="deliverFee flex-between w-[80%] max-md:w-full py-3! border-b-1 border-gray-300">
        <p>Delivery Fee</p>
        <p>{getTotalAmount() === 0 ? 0 : 2}$</p>
      </div>
      <div className="total flex-between w-[80%] max-md:w-full font-semibold mb-3!">
        <p>Total</p>
        <p>{getTotalAmount() === 0 ? 0 : getTotalAmount() + 2}$</p>
      </div>
      <Link to={`${buttonText==="PROCEED TO CHECKOUT" ? "/PlaceOrder" : ""}`}>
        <button className="bg-orange-600 text-white text-md py-1! px-3! cursor-pointer uppercase">
          {buttonText}
        </button>
      </Link>
    </div>
  );
};

export default CartTotals;
