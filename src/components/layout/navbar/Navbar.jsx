import { assets } from "../../../assets/assets";
import "./navbar.css";
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { StoreContext } from "../../../context/StoreContext";

const Navbar = ({showLoginHandler}) => {
  const [menu, setMenu] = useState("Home");
  const {count} = useContext(StoreContext);
  const [emptyMsg, setEmptyMsg] = useState(false);

  const handleCartClick = (e) => {
    if (count === 0) {
      e.preventDefault();
      setEmptyMsg(true);
      setTimeout(() => setEmptyMsg(false), 2000);
    }
  };

  return (
    <nav className="navbar container flex-between py-4 relative">
      <Link to="/" onClick={() => setMenu("Home")}>
        <img src={assets.logo} alt="logo" className="h-10 max-sm:w-40" />
      </Link>
      
      <ul className="menu flex gap-8 max-md:hidden">
        <Link to="/" onClick={() => setMenu("Home")}>
          <li className={menu === "Home" ? "active" : ""}>Home</li>
        </Link>
        <a href="#exploring-menu" onClick={() => setMenu("Menu")}>
          <li className={menu === "Menu" ? "active" : ""}>Menu</li>
        </a>
        <a href="#mobile-app" onClick={() => setMenu("Mobile-app")}>
          <li className={menu === "Mobile-app" ? "active" : ""}>Mobile-app</li>
        </a>
        <a href="#footer" onClick={() => setMenu("Contact")}>
          <li className={menu === "Contact" ? "active" : ""}>Contact us</li>
        </a>
      </ul>

      <div className="navbar-right relative">
        <img src={assets.search_icon} alt="search" className="cursor-pointer" />
        
        <div className="navbar-search-icon relative">
          <Link to="/cart" onClick={handleCartClick}>
            <img src={assets.basket_icon} alt="basket" className="cursor-pointer" />
          </Link>

          <div className="dot">{count}</div>

          {emptyMsg && (
            <div className="absolute  top-10 right-0 bg-red-600 text-white px-3! py-1! rounded-lg text-md shadow-lg animate-fade  whitespace-nowrap">
              Choose a product to view the cart
            </div>
          )}
        </div>

        <button className="navbar-sign-in-btn" onClick={() => showLoginHandler(true)}>
          Sign in
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
