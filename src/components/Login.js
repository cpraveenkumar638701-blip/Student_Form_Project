import { useNavigate } from "react-router-dom";
import "./../login.css";
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    // Correct email and password
    const correctEmail = "cpraveenkumar638701@gmail.com";
    const correctPassword = "123";

    if (email === correctEmail && password === correctPassword) {
      alert("Login successful");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);
      navigate("/About");
    } else {
      alert("Login fail");
    }
  };

  return (
    <div className="login">
      <div className="login-box">
        <h1>Login Page</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        <button onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;