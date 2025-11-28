import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import API from './api/api';
import Register from './pages/Register';
import Login from './pages/Login';
import Search from './pages/Search';
import Feed from './pages/Feed';
import Genres from './pages/Genres';
import GenreFeed from './pages/GenreFeed';
import './App.css';
import "./style.css";



function App() {
  const [user, setUser] = useState(null);
  const nav = useNavigate();

  // Auto-load user on refresh if token exists
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    API.get('/auth/me')
      .then(res => setUser(res.data))
      .catch(() => {
        localStorage.removeItem('token');
        setUser(null);
      });
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    nav('/login');
  };

  return (
    <div className="container">
      {/* HEADER */}
      
      <div className="header">
       <div className="logo-container">
 <img src="/buddyflix.png" alt="BuddyFlix" className="nav-logo" />

</div>


        <div className="controls">

          <Link to="/search"><button>Search</button></Link>
          <Link to="/feed"><button>Feed</button></Link>
            <Link to="/genres"><button>Genres</button></Link>
          {user ? (
            <>
              <small style={{ marginLeft: 10 }}>Hi, {user.name}</small>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"><button className="loginbut">Login</button></Link>
              <Link to="/register"><button className="registerbut">Register</button></Link>
            </>
          )}

        </div>
      </div>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Search />} />
        <Route path="/register" element={<Register onAuth={setUser} />} />
        <Route path="/login" element={<Login onAuth={setUser} />} />
        <Route path="/search" element={<Search />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/genres" element={<Genres />} />
<Route path="/genre/:genre" element={<GenreFeed />} />

      </Routes>
    </div>
  );
}

export default App;
