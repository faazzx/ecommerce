import React from "react";
import { Link } from "react-router-dom";

const Header = ({ cartItemCount }) => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          ShopEase
        </Link>
        <nav className="nav">
          <Link to="/">Products</Link>
          <Link to="/cart" className="cart-link">
            Cart
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
