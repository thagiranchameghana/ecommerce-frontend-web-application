import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="home">
    <h1>Welcome to My Shop</h1>
    <p>Best products at the best prices.</p>
    <Link to="/products">
      <button>Shop Now</button>
    </Link>
  </div>
);

export default Home;
