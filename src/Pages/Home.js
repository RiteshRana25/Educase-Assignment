import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate();
  const toLogin = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    navigate("/login");
  };
  const toSignup = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    navigate("/signup");
  };
  return (
    <div className="Container">
      <p className="Container-header">Welcome to PopX</p>
      <p className="Container-text">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit,
      </p>
      <button onClick={toSignup} className="Signup">
        Create Account
      </button>
      <button onClick={toLogin} className="Login">
        Already Registered?Login
      </button>
    </div>
  );
};

export default Home;
