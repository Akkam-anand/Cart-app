import React from "react";
import "./CartItem.css";

const CartItem = (props) => {
  return (
    <div className="cart-item">
      <img src={props.image} alt={props.name} className="item-image" />
      <div className="item-details">
        <h3 className="item-name">{props.name}</h3>
        <p className="item-price">${props.price.toFixed(2)}</p>
        <button className="btn-remove" onClick={() => props.onRemove(props.id)}>
          remove
        </button>
      </div>
      <div className="item-quantity">
        <button className="btn-arrow" onClick={() => props.onIncrease(props.id)}>
          &#8896;
        </button>
        <span className="quantity-number">{props.quantity}</span>
        <button className="btn-arrow" onClick={() => props.onDecrease(props.id)}>
          &#8897;
        </button>
      </div>
    </div>
  );
};

export default CartItem;
