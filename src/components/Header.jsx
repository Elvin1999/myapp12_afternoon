import React from "react";
import { useSelector } from "react-redux";

export default function Header() {
  const totalQuantity = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <header className="header">
      <div>
        <h1>Pizza House</h1>
        <p>Select your favorite pizza</p>
      </div>
      <div className="cart-badge">🛒 Cart: {totalQuantity}</div>
    </header>
  );
}
