// src/pages/Register.js
import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Register({ onAuth }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const nav = useNavigate();

  const register = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", { name, email, password });

      // Save token
      localStorage.setItem("token", res.data.token);

      if (onAuth) onAuth(res.data.user);

      alert("Registered successfully");
      nav("/search");
    } catch (err) {
      console.log("REGISTER ERROR:", err.response?.data);
      alert("Registration failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={register}>
        <input
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
