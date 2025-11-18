import { useState } from "react";
import { assets } from "../../assets/assets";
import "./loginPopup.css";
const LoginPopup = ({ showLoginHandler }) => {
  const [currentState, setCurrentState] = useState("Login");
  return (
    <div className="loginPopup ">
      <div className="overlay" onClick={() => showLoginHandler(false)}></div>
      <div className="container">
        <div className="content w-[30vw] max-md:w-[65%] max-sm:w-[80%] flex flex-col p-5! rounded-2xl fixed left-[50%] top-[50%] translate-[-50%] bg-white z-2000">
          <div className="title flex-between mb-3!">
            <h1 className="text-2xl font-bold">{currentState}</h1>
            <img
              className="cursor-pointer"
              src={assets.cross_icon}
              alt="close"
              title="close"
              onClick={() => showLoginHandler(false)}
            />
          </div>
          <form>
            <div className="form-content flex flex-col">
              <div className="inputs flex-between flex-col w-full p-2! gap-5">
                {currentState === "Login" ? (
                  <></>
                ) : (
                  <input type="text" placeholder="Your Name" required />
                )}

                <input type="email" placeholder="Your email" required />
                <input type="password" placeholder="Password" required />
                <button>
                  {currentState === "Login" ? "Login" : "Create Account"}
                </button>
              </div>
              <div className="check flex items-start gap-3 mb-5!">
                <input type="checkbox" required />
                <label>
                  By continuing. i agree to the terms of use & Privacy policy.
                </label>
              </div>

              <p>
                {currentState === "Login"
                  ? "Create a new account?"
                  : "Already have an account?"}{" "}
                <span
                  onClick={() =>
                    setCurrentState(
                      currentState === "Login" ? "SignUp" : "Login"
                    )
                  }
                  className="text-red-500 font-semibold cursor-pointer"
                >
                  {currentState === "Login" ? "Click here" : "Login here"}
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
