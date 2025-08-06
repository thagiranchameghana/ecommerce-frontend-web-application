import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2 style={{ textAlign: "center" }}>❌ Product not found</h2>;

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px", height: "300px", objectFit: "cover", borderRadius: "12px", marginBottom: "20px" }}
      />
      <h2>{product.name}</h2>
      <p style={{ fontSize: "18px", fontWeight: "bold" }}>Price: ₹{product.price}</p>
      <p style={{ maxWidth: "500px", margin: "15px auto", color: "#555" }}>{product.description}</p>
      <button
        onClick={() => addToCart(product)}
        style={{ padding: "10px 20px", background: "#ff9800", border: "none", borderRadius: "8px", color: "white", fontWeight: "bold", cursor: "pointer" }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;
