// src/pages/Checkout.js
import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cart, getTotal } = useContext(CartContext);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !address || !card) {
      alert("Please fill all details");
      return;
    }

    // ✅ Place order
    setOrderPlaced(true);

    // (Optional) clear cart after placing order
    localStorage.removeItem("cart");
  };

  if (orderPlaced) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>✅ Order Placed Successfully!</h2>
        <p>Thank you, {name}! Your items will be delivered to:</p>
        <p style={{ fontWeight: "bold" }}>{address}</p>
        <h3>Total Paid: ₹{getTotal()}</h3>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Checkout</h2>
      <div>
        <label>Name:</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label>Address:</label>
        <input value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>
      <div>
        <label>Card Number:</label>
        <input value={card} onChange={(e) => setCard(e.target.value)} />
      </div>
      <h3>Total: ₹{getTotal()}</h3>
      <button type="submit">Place Order</button>
    </form>
  );
};

export default Checkout;
