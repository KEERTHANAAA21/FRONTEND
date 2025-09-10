import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";  // ✅ import useNavigate
import "../assets/styles/login.css"; // CSS file

const Auth = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();  // ✅ initialize navigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isSignup
        ? "http://localhost:5000/api/auth/signup"
        : "http://localhost:5000/api/auth/login";

      const res = await axios.post(url, { email, password });
      setMessage(res.data.message);

      // ✅ Navigate to dashboard only on successful login
      if (!isSignup && res.data.message === "Login successful") {
        navigate("/dashboard");
      }

    } catch (err) {
      if (err.response && err.response.data.message) {
        setMessage(err.response.data.message);
        console.error(err.response.data);
      } else {
        setMessage("⚠️ Something went wrong");
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isSignup ? "Signup" : "Login"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          /><br />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          /><br />
          <button type="submit">{isSignup ? "Signup" : "Login"}</button>
        </form>

        <p className="toggle-text">
          {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
          <span onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Login" : "Signup"}
          </span>
        </p>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
};

export default Auth;
