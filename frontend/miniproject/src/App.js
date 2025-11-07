import './App.css';
import { Fotter } from './Components/Fotter';
import { Header } from './Components/Header';
import Home from "./Pages/Home";
import ProductPage from "./Pages/Productpage";
import ProductDetails from './Pages/ProductDetails';
import { Cart } from './Pages/Cart';
import "font-awesome/css/font-awesome.min.css";
import React, { useState } from "react"; 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './css/style.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <Router>  
      <Header cartItems={cartItems} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Home />} />
        <Route 
          path="/product/:id" 
          element={
            <ProductDetails cartItems={cartItems} setCartItems={setCartItems} />
          } 
        />
        <Route 
          path="/cart" 
          element={<Cart cartItems={cartItems} setCartItems={setCartItems} />} 
        />
        <Route 
          path="/products" 
          element={<ProductPage />} 
        />
      </Routes>
      <Fotter />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </Router>
  );
}

export default App;
