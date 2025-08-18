import axios from 'axios'
import React, { useState } from 'react'
import bgImage from '../assets/background4.avif'   // 👈 same background as Signin/Signup

const Addproduct = () => {
  // initialize the four states 
  const [product_name, setProductName] = useState("")
  const [product_description, setProductDescription] = useState("")
  const [product_cost, setProductCost] = useState("")
  const [product_photo, setProductPhoto] = useState("")

  // states for posting data 
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  // function to post data 
  const submit = async (e) => {
    e.preventDefault()
    setLoading("Please wait....")
    setError("")
    setSuccess("")

    try {
      const formdata = new FormData()
      formdata.append("product_name", product_name)
      formdata.append("product_description", product_description)
      formdata.append("product_cost", product_cost)
      formdata.append("product_photo", product_photo)

      const response = await axios.post(
        "https://iancharles.pythonanywhere.com/api/addproducts",
        formdata
      )

      setLoading("")
      setSuccess(response.data.message)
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
      <div className="col-md-6 card shadow p-4 text-white" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
        <h1 className="text-center">Add Product</h1>

        {loading && <h3 className="text-warning">{loading}</h3>}
        {success && <h3 className="text-success">{success}</h3>}
        {error && <h3 className="text-danger">{error}</h3>}

        <form onSubmit={submit}>
          <label>Product Name</label>
          <input 
            type="text" 
            placeholder="Enter Product Name"  
            className="form-control mb-3" 
            onChange={(e) => setProductName(e.target.value)} 
            required  
          />

          <label>Description</label>
          <textarea 
            placeholder="Describe your Product"  
            className="form-control mb-3" 
            onChange={(e) => setProductDescription(e.target.value)} 
            required 
          />

          <label>Cost (Ksh)</label>
          <input 
            type="number" 
            placeholder="Enter Product Cost"  
            className="form-control mb-3" 
            onChange={(e) => setProductCost(e.target.value)} 
            required  
          />

          <label>Product Photo</label>
          <input 
            type="file"  
            className="form-control mb-3" 
            onChange={(e) => setProductPhoto(e.target.files[0])} 
            required 
            accept="image/*" 
          />

          <input 
            type="submit"
            value="Add Product" 
            className="form-control btn btn-primary" 
          />
        </form>
      </div>
    </div>
  )
}

export default Addproduct
