
import React, { useState, useEffect } from "react";
import axios from "axios";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

const API = "http://localhost:5000/api/expenses";

const Dashboard = () => {
    const [expenses, setExpenses] = useState([]);
    const [selectedExpense, setSelectedExpense] = useState(null);

    // Get expenses from MongoDB
    const getExpenses = async () => {
        try {
            const res = await axios.get(API);
            setExpenses(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getExpenses();
    }, []);

    // Add expense
    const addExpense = async (expense) => {
        try {
            await axios.post(API, expense);
            getExpenses();
        } catch (err) {
            console.log(err);
        }
    };

    // Update expense
    const editExpense = async (id, expense) => {
        if (!id) {
            setSelectedExpense(null);
            return;
        }

        try {
            await axios.put(`${API}/${id}`, expense);
            setSelectedExpense(null);
            getExpenses();
        } catch (err) {
            console.log(err);
        }
    };

    // Delete expense
    const deleteExpense = async (id) => {
        try {
            await axios.delete(`${API}/${id}`);
            getExpenses();
        } catch (err) {
            console.log(err);
        }
    };

    const total = expenses.reduce(
        (sum, item) => sum + item.amount, 0
    );

    const currentMonth = new Date().toISOString().slice(0, 7);

    const monthlyTotal = expenses
        .filter(item => item.date.startsWith(currentMonth))
        .reduce((sum, item) => sum + item.amount, 0);

    const average = expenses.length
        ? Math.round(total / expenses.length)
        : 0;

    return (
        <div className="dashboard">
            <h1>Expense Dashboard</h1>
            <p className="subtitle">
                Track and manage your daily expenses.
            </p>

            <div className="summary">
                <div className="summary-card">
                    <h3>Total Expenses</h3>
                    <h2>₹{total.toLocaleString("en-IN")}</h2>
                </div>

                <div className="summary-card">
                    <h3>This Month</h3>
                    <h2>₹{monthlyTotal.toLocaleString("en-IN")}</h2>
                </div>

                <div className="summary-card">
                    <h3>Average Expense</h3>
                    <h2>₹{average.toLocaleString("en-IN")}</h2>
                </div>
            </div>

            <ExpenseForm
                addExpense={addExpense}
                editExpense={editExpense}
                selectedExpense={selectedExpense}
            />

            <ExpenseList
                expenses={expenses.map(item => ({
                    ...item,
                    id: item._id,
                    date: item.date.slice(0, 10)
                }))}
                deleteExpense={deleteExpense}
                selectExpense={setSelectedExpense}
            />
        </div>
    );
};

export default Dashboard;
