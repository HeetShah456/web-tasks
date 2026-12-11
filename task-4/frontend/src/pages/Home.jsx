
import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "High-quality sound with comfortable design.",
        price: 1999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "Track your fitness and daily activities.",
        price: 2499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        description: "Lightweight shoes for everyday running.",
        price: 1799,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        description: "Spacious backpack for travel and college.",
        price: 1299,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

const Home = ({ addToCart }) => {
    return (
        <div className="home">
            <section className="hero">
                <h1>Discover Your Favorite Products</h1>
                <p>Great products. Great prices. Easy shopping.</p>
                <a href="#products">Shop Now</a>
            </section>

            <section className="products-section" id="products">
                <h2>Our Products</h2>
                <p className="subtitle">Explore our latest collection.</p>

                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCart={addToCart}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
