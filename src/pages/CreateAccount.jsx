import { useState } from "react";
import "./Page.css";

export default function CreateAccount() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container">
        <h1>Account Settings</h1>
        <p><strong>Marry Doe</strong></p>
        <p>Marry@Gmail.Com</p>
        <p>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Create your PopX account</h1>

      <form className="form" onSubmit={onSubmit}>
        <fieldset>
          <legend>Full Name*</legend>
          <p>Marry Doe</p>
        </fieldset>

        <fieldset>
          <legend>Phone number*</legend>
          <p>Marry Doe</p>
        </fieldset>

        <fieldset>
          <legend>Email address*</legend>
          <p>Marry Doe</p>
        </fieldset>

        <fieldset>
          <legend>Password*</legend>
          <p>Marry Doe</p>
        </fieldset>

        <fieldset>
          <legend>Company name</legend>
          <p>Marry Doe</p>
        </fieldset>

        <fieldset>
          <legend>Are you an Agency?*</legend>
          <div className="radio-group">
            <label>
              <input type="radio" name="agency" value="Yes" checked disabled /> Yes
            </label>
            <label>
              <input type="radio" name="agency" value="No" disabled /> No
            </label>
          </div>
        </fieldset>

        <button type="submit" className="primary-btn">Create Account</button>
      </form>
    </div>
  );
}
