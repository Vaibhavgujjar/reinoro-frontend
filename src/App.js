import React, { useEffect, useState } from "react";
import "./App.css";

import logo from "./assets/logo.png";
import productMockup from "./assets/products.png";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://reinoro-ecommerce.onrender.com/api/products/")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log("Error fetching data:", err));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // ✅ FIX: now total is USED
  const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <div className="app-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="/" className="nav-brand">
          <img src={logo} alt="Rein Oro Logo" className="logo-img" />
        </a>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/shop">Shop Products</a>
          <a href="/story">Our Story</a>
        </div>
        <div className="nav-icons">
          <button className="cart-btn">
            🛒 <span className="cart-count">{cart.length}</span>
          </button>
          <span className="user-icon">👤</span>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="pill-badge">🍃 100% Organic & Wholesome</span>
          <h1 className="hero-title">
            Nature's Golden <br />
            <span className="accent-gold">Crunch.</span>
          </h1>
          <p className="hero-subtitle">
            Premium artisanal makhana, directly sourced from Indian farmers.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-secondary">Explore Flavors</button>
          </div>
        </div>

        <div className="hero-image-container">
          <img src={productMockup} alt="Products" className="hero-img" />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="product-section">
        <h2 className="section-title">Products</h2>

        <div className="product-grid">
          {products.length > 0 ? (
            products.map((p) => (
              <div className="product-card" key={p.id}>
                <img src={p.image || productMockup} alt={p.name} />
                <h3>{p.name}</h3>
                <p>₹{p.price}</p>
                <button onClick={() => addToCart(p)}>
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p>Loading...</p>
          )}
        </div>
      </section>

      {/* 🛒 CART SECTION (FIX ADDED) */}
      <section className="cart-section">
        <h2>Cart ({cart.length})</h2>

        {cart.map((item, index) => (
          <div key={index}>
            {item.name} - ₹{item.price}
          </div>
        ))}

        <h3>Total: ₹{total}</h3> {/* ✅ NOW USED */}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Rein Oro</p>
      </footer>

    </div>
  );
}

export default App;