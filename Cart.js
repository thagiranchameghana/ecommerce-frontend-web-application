import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, getTotal } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i} className="cart-item">
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
              </div>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <div className="cart-summary">
            <h3>Total: ₹{getTotal()}</h3>
            <Link to="/checkout">
              <button>Checkout</button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
