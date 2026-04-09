import React, { useEffect, useState } from "react";
import "./App.css";

// Import your local images
import logo from "./assets/logo.png";
import productMockup from "./assets/products.png";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // Fetch products from API
    fetch("https://reinoro-ecommerce.onrender.com/api/products/")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log("Error fetching data:", err));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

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

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <span className="pill-badge">🍃 100% Organic & Wholesome</span>
          <h1 className="hero-title">
            Nature's Golden <br />
            <span className="accent-gold">Crunch.</span>
          </h1>
          <p className="hero-subtitle">
            Premium artisanal makhana, directly sourced from Indian farmers. 
            Perfectly roasted, incredibly nutritious, and crafted for the conscious snacker.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-secondary">Explore Flavors</button>
          </div>
          <div className="social-proof">
             <div className="avatars">
                <span className="avatar">A</span>
                <span className="avatar">K</span>
                <span className="avatar">R</span>
             </div>
             <span className="review-text">⭐⭐⭐⭐⭐ Loved by 10k+</span>
          </div>
        </div>
        <div className="hero-image-container">
          {/* Using your product mockup in the hero section */}
          <img src={productMockup} alt="Rein Oro Makhana Packets" className="hero-img" />
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="trust-strip">
        <span>🛡️ FSSAI Certified</span>
        <span className="divider">•</span>
        <span>🌱 Vegan & Gluten Free</span>
        <span className="divider">•</span>
        <span>👩‍🌾 Direct from Farmers</span>
      </div>

      {/* CURATED SIGNATURES (Product Grid) */}
      <section className="product-section">
        <div className="section-header">
          <div className="header-text">
            <h2 className="section-title">Curated Signatures</h2>
            <p>Our most loved makhana, roasted to perfection.</p>
          </div>
          <button className="view-all">View All Products →</button>
        </div>

        <div className="product-grid">
          {products.length > 0 ? (
            products.map((p) => (
              <div className="product-card" key={p.id}>
                {p.isBestseller && <span className="bestseller-tag">Bestseller</span>}
                <div className="product-img-wrapper">
                  {/* Fallback to local mockup if API image fails */}
                  <img src={p.image || productMockup} alt={p.name} />
                </div>
                <div className="product-info">
                  <p className="category-label">{p.category || "FLAVORED"}</p>
                  <h3>{p.name}</h3>
                  <p className="price">₹{p.price}.00</p>
                  <button className="add-btn" onClick={() => addToCart(p)}>Add to Cart</button>
                </div>
              </div>
            ))
          ) : (
            <p className="loading">Loading premium snacks...</p>
          )}
        </div>
      </section>

      {/* THE GOLDEN SUPERFOOD (Dark Section) */}
      <section className="dark-benefits">
        <div className="dark-benefits-content">
          <h2 className="dark-title">The Golden Superfood</h2>
          <p className="dark-subtitle">Makhana isn't just a snack; it's an ancient Ayurvedic superfood.</p>
          
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="icon-circle">🛡️</div>
              <h3>Protein Rich</h3>
              <p>High in quality plant protein, making it the perfect post-workout snack.</p>
            </div>
            <div className="benefit-item">
              <div className="icon-circle">❤️</div>
              <h3>Heart Healthy</h3>
              <p>Low in sodium and high in potassium, supporting healthy blood pressure levels.</p>
            </div>
            <div className="benefit-item">
              <div className="icon-circle">🍃</div>
              <h3>Antioxidant Powerhouse</h3>
              <p>Abundant in flavonoids and anti-aging properties that help reduce inflammation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src={logo} alt="Rein Oro Logo" className="footer-logo-img" />
            <p>Premium artisanal makhana, connecting conscious consumers with Indian farming heritage.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Shop</h4>
              <ul><li>All Products</li><li>Roasted Makhana</li><li>Raw Foxnuts</li></ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul><li>Our Story</li><li>Sustainability</li><li>Contact Us</li></ul>
            </div>
            <div>
              <h4>Legal</h4>
              <ul><li>Privacy Policy</li><li>Shipping Policy</li><li>Terms</li></ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Rein Oro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
