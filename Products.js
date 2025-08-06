import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import products from "../data/products";

const Products = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
            <Link to={`/products/${p.id}`} style={{ marginLeft: "10px" }}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
