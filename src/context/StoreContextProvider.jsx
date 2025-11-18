
import {  useEffect, useState } from "react";
import { food_list } from "../assets/assets";

import { StoreContext } from "./StoreContext"; 

export const StoreContextProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState({});

  const addToCart = (itemId) => {
    if (!cartItem[itemId]) {
      setCartItem((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

const removeFromCart = (itemId) => {
  setCartItem((prev) => {
    if (prev[itemId] <= 1) {
      const newCart = { ...prev };
      delete newCart[itemId];
      return newCart;
    }

    return { ...prev, [itemId]: prev[itemId] - 1 };
  });
};

 
    const [count, setCount] = useState(0);

  useEffect(() => {
  const totalCount = Object.values(cartItem).reduce((acc, curr) => acc + curr, 0);
  setCount(totalCount);
}, [cartItem]);
  const getTotalAmount = () => {
    let totalAmount = 0;
    for(const item in cartItem){
    if(cartItem[item] > 0) {
      let itemInfo = food_list.find((product) => product._id === item);
      totalAmount += itemInfo.price * cartItem[item];
    }

  }
  return totalAmount;
  }
  const contextValue = {
    food_list,
    cartItem,
    count,
    setCartItem,
    addToCart,
    removeFromCart,
    getTotalAmount
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};
