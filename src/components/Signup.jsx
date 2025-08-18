import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/background2.avif'   // 👈 same as Signin

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState("");

  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setLoggedInUser(JSON.parse(storedUser));
  }, []);

  const checkPasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;

    if (strength <= 1) setPasswordStrength("Weak");
    else if (strength === 2) setPasswordStrength("Medium");
    else setPasswordStrength("Strong");
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!username || !email || !phone || !password) {
      setError("All fields are required!");
      return;
    }

    setLoading("Please wait as we upload your data...");
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("password", password);

      const response = await axios.post(
        "https://iancharles.pythonanywhere.com/api/signup",
        formData
      );

      setLoading("");
      setSuccess(response.data.message || "Signup successful!");

      const user =
        response.data.user || (response.data.data && response.data.data.user);
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        setLoggedInUser(user);
      }
    } catch (err) {
      setLoading("");
      setError(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setLoggedInUser(null);
    setSuccess("");
    setUsername("");
    setEmail("");
    setPhone("");
    setPassword("");
  };

  // --- Logged in view ---
  if (loggedInUser) {
    return (
      <div 
        className="d-flex align-items-center justify-content-center" 
        style={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="col-md-6 card shadow p-4 text-center text-white" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
          <h2>Welcome, {loggedInUser.username}!</h2>
          <p>You are successfully logged in.</p>
          <button onClick={logout} className="btn btn-danger">Log Out</button>
        </div>
      </div>
    );
  }

  // --- Signup form ---
  return (
    <div 
      className="d-flex align-items-center justify-content-center" 
      style={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="col-md-6 card shadow p-4 text-white" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
        <h1 className="text-center">Sign Up</h1>
        {loading && <h3 className="text-warning">{loading}</h3>}
        {success && <h3 className="text-success">{success}</h3>}
        {error && <h3 className="text-danger">{error}</h3>}

        <form className="text-start" onSubmit={submit}>
          <label>Username</label>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Phone</label>
          <input
            type="number"
            className="form-control mb-3"
            placeholder="Enter phone number"
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            className="form-control mb-2"
            placeholder="Enter password"
            onChange={(e) => {
              setPassword(e.target.value);
              checkPasswordStrength(e.target.value);
            }}
            required
          />
          {password && (
            <p
              className={
                passwordStrength === "Weak"
                  ? "text-danger"
                  : passwordStrength === "Medium"
                  ? "text-warning"
                  : "text-success"
              }
            >
              Password Strength: {passwordStrength}
            </p>
          )}

          <input
            type="submit"
            value="Sign Up"
            className="form-control btn btn-primary mt-3"
          />
        </form>

        <p className="mt-3 text-center">
          <Link to="/signin" className="text-info">Already have an account? Click to sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
