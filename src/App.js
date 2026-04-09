import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Load products
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) setCart(savedCart);
  }, []);

  // Save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Remove from cart
  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  // Total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      {/* HEADER */}
      <div className="header">
        <h1>Rein Oro</h1>
        <p>Pure • Healthy • Premium</p>
      </div>

      {/* PRODUCTS */}
      <h2 className="section-title">Products</h2>
      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt="" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* CART */}
      <h2 className="section-title">🛒 Cart ({cart.length})</h2>

      <div className="cart">
        {cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <span>{item.name}</span>
            <span>₹{item.price}</span>
            <button onClick={() => removeFromCart(index)}>❌</button>
          </div>
        ))}

        <h3>Total: ₹{total}</h3>
      </div>
    </div>
  );
}

export default App;