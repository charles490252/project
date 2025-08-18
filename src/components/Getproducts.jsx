import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Carousel from './Carousel';
import { useCart } from '../context/Cardcontext';
import ChatBot from './ChatBot';
import 'bootstrap-icons/font/bootstrap-icons.css'; // ✅ For cart icon

const Getproducts = () => {
  let navigate = useNavigate();
  const { addToCart, cart } = useCart(); // ✅ Access cart length

  const [loading, setLoading] = useState("");
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);
  const [showChat, setShowChat] = useState(false); // ✅ Chat toggle
  const [toast, setToast] = useState(""); // ✅ Toast message state

  const getproducts = async () => {
    setLoading("Please wait...");
    try {
      const response = await axios.get("https://iancharles.pythonanywhere.com/api/getproducts");
      setLoading("");
      setProducts(response.data);
    } catch (error) {
      setLoading("");
      setError(error.message);
    }
  };

  useEffect(() => {
    getproducts();
  }, []);

  const imagepath = "https://iancharles.pythonanywhere.com/static/images/";

  // Search filter
  let filteredProducts = products.filter(item =>
    item.product_name.toLowerCase().includes(search.toLowerCase()) ||
    item.product_description.toLowerCase().includes(search.toLowerCase())
  );

  // Price range filter
  filteredProducts = filteredProducts.filter(item => {
    const cost = parseFloat(item.product_cost);
    return (
      (minPrice === "" || cost >= parseFloat(minPrice)) &&
      (maxPrice === "" || cost <= parseFloat(maxPrice))
    );
  });

  // Sorting
  if (sortOrder === "low-to-high") {
    filteredProducts.sort((a, b) => a.product_cost - b.product_cost);
  } else if (sortOrder === "high-to-low") {
    filteredProducts.sort((a, b) => b.product_cost - a.product_cost);
  }

  return (
    <div className='bg-dark text-white min-vh-100 d-flex flex-column'>

      {/* 🔹 Welcome Section */}
      <div className="container text-center py-5">
        <h1 className="display-5 fw-bold">Step Into Style 👟</h1>
        <p className="lead">
          Discover the latest shoe collections — from casual wear to sporty kicks and elegant designs.  
          Find the perfect pair that fits your style and comfort today.
        </p>
      </div>

      {/* 🔹 Top carousel */}
      <Carousel />

      {/* 🔹 Cart Icon with Indicator */}
      <div className="container my-3 d-flex justify-content-end">
        <button
          className="btn btn-outline-light position-relative"
          onClick={() => navigate('/cart')}
        >
          <i className="bi bi-cart" style={{ fontSize: '1.5rem' }}></i>
          {cart?.length > 0 && (
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: '0.75rem' }}
            >
              {cart?.length}
            </span>
          )}
        </button>
      </div>

      {/* 🔹 Search & Sort Controls */}
      <div className='container my-3'>
        <div className='row g-2 align-items-center'>
          <div className='col-md-4'>
            <input
              type="search"
              className='form-control'
              placeholder='Search products...'
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className='col-md-2'>
            <input
              type="number"
              className='form-control'
              placeholder='Min Price'
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>
          <div className='col-md-2'>
            <input
              type="number"
              className='form-control'
              placeholder='Max Price'
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <div className='col-md-3'>
            <select
              className='form-control'
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Sort by Price</option>
              <option value="low-to-high">Lowest to Highest</option>
              <option value="high-to-low">Highest to Lowest</option>
            </select>
          </div>
        </div>
      </div>

      {/* 🔹 Product Grid */}
      <div className='container flex-grow-1'>
        {loading && <p className="text-white">{loading}</p>}
        {error && <p className="text-danger">{error}</p>}

        <div className='row justify-content-center'>
          {filteredProducts.slice(0, visibleCount).map(product => (
            <div key={product.product_id} className="col-md-4 col-sm-6 mb-4">
              <div className="card shadow h-100 bg-danger text-white">
                <img
                  src={imagepath + product.product_photo}
                  alt={product.product_name}
                  className='card-img-top'
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className='card-body'>
                  <h5>{product.product_name}</h5>
                  <p>{product.product_description}</p>
                </div>
                <div className='card-footer'>
                  <b className='text-success'>KSh {product.product_cost}</b>

                  {/* 🔹 Stock Info */}
                  {product.product_stock > 0 ? (
                    <p className="text-warning">{product.product_stock} shoes remaining</p>
                  ) : (
                    <p className="text-danger">Out of stock</p>
                  )}

                  <button
                    className='btn btn-outline-light w-100 my-2'
                    disabled={product.product_stock === 0} // disable if no stock
                    onClick={() => {
                      addToCart({
                        id: product.product_id,
                        name: product.product_name,
                        price: product.product_cost,
                        image: imagepath + product.product_photo
                      });
                      setToast(`${product.product_name} added to cart 🛒`);
                      setTimeout(() => setToast(""), 2500);
                    }}
                  >
                    Add to cart
                  </button>
                  <button
                    className='btn btn-dark w-100'
                    disabled={product.product_stock === 0} // disable purchase if out of stock
                    onClick={() => navigate('/makepayment', { state: { product } })}
                  >
                    Purchase now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 🔹 Load More Button */}
        {visibleCount < filteredProducts.length && (
          <div className='text-center my-3'>
            <button
              className='btn btn-warning'
              onClick={() => setVisibleCount(prev => prev + 9)}
            >
              Load More Products ({filteredProducts.length - visibleCount} left)
            </button>
          </div>
        )}
      </div>

      {/* 🔹 Footer */}
      <Footer />

      {/* 🔹 Floating Chatbot Button */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        <button
          className="btn btn-primary rounded-circle shadow-lg"
          style={{ width: "60px", height: "60px", fontSize: "1.5rem" }}
          onClick={() => setShowChat(prev => !prev)}
        >
          💬
        </button>

        {showChat && (
          <div
            style={{
              position: "fixed",
              bottom: "90px",
              right: "20px",
              width: "350px",
              height: "450px",
              background: "white",
              borderRadius: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              overflow: "hidden",
              zIndex: 1001,
            }}
          >
            <ChatBot />
          </div>
        )}
      </div>

      {/* 🔹 Toast Notification */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: "100px",
            right: "20px",
            background: "#28a745",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            zIndex: 2000
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default Getproducts;
