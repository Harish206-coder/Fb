import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    password: "",
    phone: "",
    dob: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // validation / API call here
    navigate("/content");
  };

  return (
    <div className="login">
      <div className="login-card">
        {/* FB Logo */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
          alt="Facebook Logo"
          className="fb-logo"
        />

        <h3>Login</h3>

        <form onSubmit={handleSubmit}>
          <label>
            Username
            <input
              type="text"
              name="name"
              placeholder="Enter username"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              placeholder="Enter your number"
              value={formData.phone}
              onChange={handleChange}
            />
          </label>

          <label>
            Date of Birth
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
          </label>

          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}