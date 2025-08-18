import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/Cardcontext';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Carousel from './Carousel';
import ChatBotWidget from './ChatBotWidget'; // ✅ Import the floating chatbot

const Home = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost/online%20thiftstore/products.php')
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Hero Section */}
      <div className="flex-grow-1">
        <Carousel />

        <div className="container my-4">
          <h2 className="text-center mb-4">Featured Products</h2>
          <div className="row">
            {products.slice(0, 6).map((product) => (
              <div key={product.product_id} className="col-md-4 mb-4">
                <div className="card h-100">
                  <img 
                    src={`http://localhost/online%20thiftstore/images/${product.product_image}`} 
                    className="card-img-top" 
                    alt={product.product_name} 
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{product.product_name}</h5>
                    <p className="card-text">{product.product_description}</p>
                    <p className="card-text fw-bold">Ksh {product.product_cost}</p>
                    <div className="mt-auto d-flex justify-content-between">
                      <button 
                        className="btn btn-success" 
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </button>
                      <button 
                        className="btn btn-primary"
                        onClick={() => navigate(`/product/${product.product_id}`)}
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Products Button */}
          <div className="text-center mt-3">
            <button 
              className="btn btn-outline-dark" 
              onClick={() => navigate('/getproducts')}
            >
              View All Products
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* ✅ Floating Chatbot */}
      <ChatBotWidget />
    </div>
  );
};

export default Home;
