// src/components/LoginForm.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Form.css";

export default function LoginForm({ setIsLoggedIn }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.id === id && u.password === password);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      setIsLoggedIn(true);
      navigate("/");
    } else {
      alert("Invalid ID or password");
    }
  };


  return (
    <div className="form-container">
      <h2>Student Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Student ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account? <Link to="/register">Sign up</Link>
      </p>
    </div>
  );
}
