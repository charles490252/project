

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png'; // <-- Add your logo here (place it in src/assets)

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Check localStorage when Navbar mounts
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null); // Update state immediately
    navigate("/signin");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid bg-info">

        {/* Logo + Brand */}
        <a className="navbar-brand text-success d-flex align-items-center" href="/">
          <img 
            src={logo} 
            alt="UrbanSole Logo" 
            style={{ height: "40px", marginRight: "10px" }} 
          />
          UrbanSole
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {!user && (
              <>
                <li className="nav-item">
                  <a className="nav-link" href="/signup">Signup</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/signin">Signin</a>
                </li>
              </>
            )}
            <li className="nav-item">
              <a className="nav-link" href="/addproduct">Addproducts</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/">Getproducts</a>
            </li>
          </ul>

          {user && (
            <div className="d-flex align-items-center">
              <span className="me-3 text-white">
                Welcome, {user.username}
              </span>
              <button className="btn btn-danger btn-sm" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
