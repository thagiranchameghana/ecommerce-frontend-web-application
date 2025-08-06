import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav style={{ padding: "10px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ marginRight: "20px", color: "#fff" }}>Home</Link>
      <Link to="/products" style={{ marginRight: "20px", color: "#fff" }}>Products</Link>
      <Link to="/cart" style={{ color: "#fff" }}>Cart ({cart.length})</Link>
    </nav>
  );
};

export default Navbar;
