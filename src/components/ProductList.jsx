import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { products } from "../data/products";

export default function ProductList() {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <section>
      <h2>Pizza</h2>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">{product.emoji}</div>

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <div className="product-footer">
              <strong>{product.price} AZN</strong>
              <button
                onClick={() => {
                  handleAddToCart(product);
                }}
              >
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
