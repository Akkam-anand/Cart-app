import React, { useState } from "react";
import Navbar from "./components/Navbar";
import CartItem from "./components/CartItem";
import products from "./data/products";
import "./App.css";

function App() {
  // start with all products in cart with quantity 1
  const [cartItems, setCartItems] = useState(
    products.map((product) => ({ ...product, quantity: 1 }))
  );

  function handleIncrease(id) {
    const updated = cartItems.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCartItems(updated);
  }

  function handleDecrease(id) {
    const updated = cartItems.map((item) => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    });
    setCartItems(updated);
  }

  function handleRemove(id) {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
  }

  function handleClearCart() {
    setCartItems([]);
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="app">
      <Navbar cartItems={cartItems} />

      <div className="main-content">
        <h2 className="page-title">YOUR BAG</h2>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-list">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  quantity={item.quantity}
                  onIncrease={handleIncrease}
                  onDecrease={handleDecrease}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <div className="cart-footer">
              <div className="total-row">
                <span className="total-label">Total</span>
                <span className="total-amount">${total.toFixed(2)}</span>
              </div>
              <div className="clear-row">
                <button className="btn-clear" onClick={handleClearCart}>
                  Clear Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
