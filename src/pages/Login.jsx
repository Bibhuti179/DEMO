import React from "react";
import { useNavigate } from "react-router-dom";
import "./Page.css";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div className="container">
      <h1>Signin to your PopX account</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

      <form className="form" onSubmit={handleLogin}>
        <fieldset>
          <legend>Email Address</legend>
          <p>Enter email address</p>
        </fieldset>

        <fieldset>
          <legend>Password</legend>
          <p>Enter password</p>
        </fieldset>

        <button type="submit" className="secondary-btn">Login</button>
      </form>
    </div>
  );
};

export default Login;
