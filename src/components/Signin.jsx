import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import bgImage from '../assets/background1.avif'   // 👈 put your image in src/assets/

const Signin = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const submit = async (e) => {
    e.preventDefault()
    setLoading("Please wait...")
    setSuccess("")
    setError("")

    try {
      const formdata = new FormData()
      formdata.append("email", email)
      formdata.append("password", password)

      const response = await axios.post(
        "https://iancharles.pythonanywhere.com/api/signin",
        formdata
      )

      setLoading("")
      setSuccess(response.data.message)

      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user))

        // Wait 2 seconds so user sees success message
        setTimeout(() => {
          window.location.href = "/"
        }, 2000)
      }
    } catch (err) {
      setLoading("")
      setError(err.response?.data?.message || err.message || "Something went wrong")
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="col-md-6 card shadow p-4 text-white"
        style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      >
        <h1 className="text-center">Sign In</h1>

        {loading && <h3 className="text-warning">{loading}</h3>}
        {success && <h3 className="text-success">{success}</h3>}
        {error && <h3 className="text-danger">{error}</h3>}

        <form onSubmit={submit}>
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="submit"
            value="Sign In"
            className="form-control btn btn-primary"
          />
        </form>

        <br />
        <p className="text-center">
          <Link to="/signup" className="text-info">
            Don't have an account? Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signin
