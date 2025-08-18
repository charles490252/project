import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './components/Home';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Addproduct from './components/Addproduct';
import Getproducts from './components/Getproducts';
import Mpesa_payment from './components/Mpesa_payment';
import Notfound from './components/Notfound';
import Cart from './components/Cart';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBotWidget from './components/ChatBotWidget'; // <-- import the floating chatbot widget

// import react-router-dom
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="App">

        {/* Navbar */}
        <Navbar />

        {/* Navigation Links */}
        {/* <nav className='m-4'>
          <Link to="/signup" className='btn btn-secondary mx-2'>Signup</Link>
          <Link to="/signin" className='btn btn-secondary mx-2'>Signin</Link>
          <Link to="/addproduct" className='btn btn-secondary mx-2'>Addproduct</Link>
          <Link to="/" className='btn btn-secondary mx-2'>Getproducts</Link>
        </nav> */}

        {/* Routes */}
        <Routes>
          <Route path='/signup' element={<Signup />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/addproduct' element={<Addproduct />} />
          <Route path='/' element={<Getproducts />} />
          <Route path='/notfound' element={<Notfound />} />
          <Route path='/navbar' element={<Navbar />} />
          <Route path='/makepayment' element={<Mpesa_payment />} />
          <Route path='/footer' element={<Footer />} />
          <Route path='/home' element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>

        {/* Footer */}
        {/* <Footer /> */}

        {/* Floating Chatbot Button */}
        <ChatBotWidget />

      </div>
    </BrowserRouter>
  );
}

export default App;
