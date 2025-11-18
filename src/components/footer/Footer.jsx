import { assets } from "../../assets/assets";
import "./footer.css";
const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="container flex justify-between max-md:flex-col max-md:gap-5 border-b-2 border-gray-500 pb-2!">
        <div className="left-content">
          <h2>Tomato.</h2>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit
            quasi neque, maiores libero accusantium laudantium rerum modi
            eligendi! Quisquam, sit?
          </p>
          <ul className=" gap-3 w-[30%]">
            <li>
              <img src={assets.facebook_icon} alt="facebook" />
            </li>
            <li>
              <img src={assets.twitter_icon} alt="twitter" />
            </li>
            <li>
              <img src={assets.linkedin_icon} alt="linkedin" />
            </li>
          </ul>
        </div>
        <div className="center-content">
          <h2>company</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="right-content ">
          <h2>get in touch</h2>
          <ul>
            <li>+1-212-456-7890</li>
            <li>contact@tomato.com</li>
          </ul>
        </div>
      </div>
      <p className="copyright">
        Copyright 2025 &copy; Tomato.com - All Right Reserved.
      </p>
    </footer>
  );
};

export default Footer;
