import React from "react";
import "./Account.css"; // add styles here

function Account() {
  return (
    <div className="account-container">
      <div className="account-box">
        <h2>Account Settings</h2>
        <div className="profile-card">
          <img
            src="#"
            alt="Profile"
            className="profile-img"
          />
          <div>
            <h3>Marry Doe</h3>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>
        <p className="bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}

export default Account;
