import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa_payment = () => {
  const location = useLocation();
  const { product, cartItems } = location.state || {};

  // Normalize: always use an array for items
  const itemsToPayFor = cartItems || (product ? [product] : []);

  // States
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Calculate total amount
  const totalAmount = itemsToPayFor.reduce(
    (sum, item) => sum + Number(item.price || item.product_cost), 
    0
  );

  // Function to handle Mpesa payment
  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading("Please wait...");
    try {
      const formdata = new FormData();
      formdata.append("phone", phone);
      formdata.append("amount", totalAmount);  // ✅ Use total cart amount

      const response = await axios.post(
        "https://iancharles.pythonanywhere.com/api/mpesa_payment",
        formdata
      );

      setLoading("");
      setSuccess(response.data.message);
    } catch (err) {
      setLoading("");
      setError(err.message);
    }
  };

  const imagepath = "https://iancharles.pythonanywhere.com/static/images/";

  return (
    <div className='row justify-content-center mt-4'>
      <h1>Make Payment - Lipa Na MPESA</h1>

      {/* Messages */}
      <h3 className="text-warning">{loading}</h3>
      <h3 className="text-success">{success}</h3>
      <h3 className="text-danger">{error}</h3>

      <div className='col-md-6 card shadow p-3'>
        {itemsToPayFor.length === 0 ? (
          <p>No items to pay for.</p>
        ) : (
          <>
            {/* Show all items if from cart */}
            {itemsToPayFor.map((item, idx) => (
              <div key={idx} className="mb-3 border-bottom pb-2">
                <img
                  src={imagepath + (item.product_photo || item.image)}
                  alt={item.name || item.product_name}
                  style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }}
                />
                <h5 className='text-danger'>
                  {item.name || item.product_name}
                </h5>
                <p>{item.product_description}</p>
                <b className='text-warning'>KSh {item.price || item.product_cost}</b>
              </div>
            ))}

            {/* Payment Form */}
            <h4 className="mt-3">Total Amount: KSh {totalAmount}</h4>
            <form onSubmit={handlePayment}>
              <input
                type="number"
                placeholder="Enter phone (2547********)"
                className="form-control my-2"
                onChange={(e) => setPhone(e.target.value)}
              />
              <input
                type="submit"
                value="Make Payment"
                className="form-control btn btn-success"
              />
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Mpesa_payment;
