
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import "./App.css";

function App() {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart([...cart, product]);
        alert("Product added to cart!");
    };

    return (
        <div>
            <Navbar cartCount={cart.length} />
            <Home addToCart={addToCart} />
        </div>
    );
}

export default App;
