import Navbar from "./components/layout/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";

import {  useState } from "react";
import { StoreContext } from "./context/StoreContext";

import Footer from "./components/footer/Footer";

import LoginPopup from "./components/loginPopup/LoginPopup";
import Cart from "./components/cart/Cart";
import PlaceOrder from "./components/PlaceOrder/PlaceOrder";
import Main from "./pages/main/Main";
const App = () => {

  const [category, setCategory] = useState("All");
  const categoryItemHandler = (currentCategoryName) => {
    setCategory((prev) =>
      prev === currentCategoryName ? "All" : currentCategoryName
    );
  };
  const [showLogin, setShowLogin] = useState(false);
  const showLoginHandler = (state) => {
    setShowLogin(state);
  };
  console.log(showLogin);
  return (
    <div className="app min-h-screen flex flex-col">
      {showLogin ? <LoginPopup showLoginHandler={showLoginHandler} /> : <></>}
      <header>
        <Navbar showLoginHandler={showLoginHandler} />
      </header>
      <Routes>
        <Route
          path="/"
          element={
            <Main
              category={category}
              categoryItemHandler={categoryItemHandler}
            />
          }
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/placeOrder" element={<PlaceOrder />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
