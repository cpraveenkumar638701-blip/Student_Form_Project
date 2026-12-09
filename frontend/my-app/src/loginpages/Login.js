
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter email and password");
      return;
    }

    try {
      const url =
        mode === "login"
          ? "http://localhost:5000/students/login"
          : "http://localhost:5000/students/register";

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong");
        return;
      }

      if (mode === "login") {
        alert("Login successfully!");

        localStorage.setItem(
          "userEmail",
          data.student.email
        );

        // Navigate to Studentform
        navigate("/Studentform");

      } else {
        alert("Register successfully!");

        setEmail("");
        setPassword("");
        setMessage("Registration successful. Please login.");
        setMode("login");
      }

    } catch (error) {
      console.log(error);
      setMessage("Server connection failed. Check backend.");
    }
  };

  return (
    <div className="login-container">

      <h2>
        {mode === "login" ? "Login" : "Register"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          {mode === "login" ? "Login" : "Register"}
        </button>

      </form>

      {message && <p>{message}</p>}

      <p>
        {mode === "login"
          ? "Don't have an account?"
          : "Already have an account?"}

        <button
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setMessage("");
          }}
        >
          {mode === "login" ? "Register" : "Login"}
        </button>
      </p>

    </div>
  );
}

export default Login;
