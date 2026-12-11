
import React from "react";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
    return (
        <div>
            <nav className="navbar">
                <h2>Expense Tracker</h2>
                <p>Manage your money smartly</p>
            </nav>

            <Dashboard />
        </div>
    );
}

export default App;
