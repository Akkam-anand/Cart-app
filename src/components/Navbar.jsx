import React from "react";
import "./Navbar.css";

const Navbar = (props) => {
  const totalItems = props.cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <h1 className="navbar-title">UseReducer</h1>
      <div className="cart-icon-wrapper">
        <span className="cart-icon">🛒</span>
        {totalItems > 0 && (
          <span className="cart-badge">{totalItems}</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
