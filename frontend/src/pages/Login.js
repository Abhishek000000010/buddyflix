// src/pages/Login.js
import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Login({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const nav = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });

      // SAVE TOKEN — THIS is what was missing
      localStorage.setItem("token", res.data.token);

      // Save user
      if (onAuth) onAuth(res.data.user);

      alert("Login successful");
      nav("/search");
    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data);
      alert("Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={login}>
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
