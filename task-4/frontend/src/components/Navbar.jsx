
import React from "react";

const Navbar = ({ cartCount }) => {
    return (
        <nav className="navbar">
            <h2>ShopEase</h2>

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="#products">Products</a>
                <span>Cart ({cartCount})</span>
            </div>
        </nav>
    );
};

export default Navbar;
