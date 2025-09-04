import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Singup.css";

const Signup = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (username.trim()) {
      localStorage.setItem("username", username);
      navigate("/Home");
    }
  };

  return (
    <div className="signup">
      <div className="signup-container">
        <div className="signup-content">
          <h1 className="signup-title">Welcome to CodeLeap network!</h1>
          <div>
            <p className="signup-subtitle">Please enter your username</p>
            <input
              type="text"
              className="signup-input"
              placeholder="John doe"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="signup-button-container">
            <button
              className="botao"
              disabled={!username.trim()}
              onClick={handleSubmit}
            >
              ENTER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
