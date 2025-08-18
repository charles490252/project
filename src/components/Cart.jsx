import React from 'react';
import { useCart } from '../context/Cardcontext'; 
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/background3.avif';  // 👈 same background as other pages

const Cart = () => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  // Calculate total cost
  const totalPrice = cartItems.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "40px 20px",
        color: "white",
      }}
    >
      <div className="container">
        <h2 className="text-center mb-4">🛒 Your Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="text-center">
            <p>Your cart is empty.</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="row">
              {cartItems.map((item, index) => (
                <div key={index} className="col-md-4 col-sm-6 mb-4">
                  <div className="card shadow h-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="card-img-top"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{item.name}</h5>
                      <p className="card-text">KSh {item.price}</p>
                      <button
                        className="btn btn-danger w-100"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div 
              className="mt-4 p-3 border rounded"
              style={{ backgroundColor: "rgba(255,255,255,0.8)", color: "black" }}
            >
              <h4>Total: KSh {totalPrice}</h4>
              <button
                className="btn btn-success"
                onClick={() => navigate('/makepayment', { state: { cartItems } })}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
