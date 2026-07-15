import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  console.log(cartItems);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <aside className="cart">
        <h2>Cart</h2>
        <div className="empty-cart">
          <span>🛒</span>
          <p>Cart is empty</p>
          <small>Items will be show after pizza is added</small>
        </div>
      </aside>
    );
  }

  return (
    <aside className="cart">
      <div className="cart-header">
        <h2>Cart</h2>
        <button className="clear-button" onClick={() => dispatch(clearCart())}>
          Clear All
        </button>
      </div>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="cart-item-info">
              <span className="cart-item-emoji">{item.emoji}</span>

              <div>
                <h3>{item.name}</h3>
                <p>{item.price} AZN</p>
              </div>
            </div>

            <div className="quantity-controls">
              <button
                onClick={() => {
                  dispatch(decreaseQuantity(item.id));
                }}
              >
                -
              </button>
              <strong>{item.quantity}</strong>
              <button
                onClick={() => {
                  dispatch(increaseQuantity(item.id));
                }}
              >
                +
              </button>
            </div>

            <strong className="item-total">
              {item.price * item.quantity} AZN
            </strong>

            <button
              className="remove-button"
              onClick={() => {
                dispatch(removeFromCart(item.id));
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div>
          <span>Total price</span>
          <strong>{totalPrice} AZN</strong>
        </div>

        <button
          className="order-button"
          onClick={() => {
            alert(`Order accepted ${totalPrice} AZN`);
          }}
        >
          Order
        </button>
      </div>
    </aside>
  );
}
