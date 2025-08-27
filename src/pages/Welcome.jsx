import React from "react";
import { useNavigate } from "react-router-dom";
import "./Page.css";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      <button className="primary-btn" onClick={() => navigate("/create-account")}>
        Create Account
      </button>
      <button className="secondary-btn" onClick={() => navigate("/login")}>
        Already Registered? Login
      </button>
    </div>
  );
};

export default Welcome;
