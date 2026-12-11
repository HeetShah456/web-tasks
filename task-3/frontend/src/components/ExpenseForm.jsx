
import React, { useState, useEffect } from "react";

const ExpenseForm = ({ addExpense, editExpense, selectedExpense }) => {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");
    const [date, setDate] = useState("");

    useEffect(() => {
        if (selectedExpense) {
            setTitle(selectedExpense.title);
            setAmount(selectedExpense.amount);
            setCategory(selectedExpense.category);
            setDate(selectedExpense.date);
        } else {
            setTitle("");
            setAmount("");
            setCategory("Food");
            setDate("");
        }
    }, [selectedExpense]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
            alert("Please enter valid expense details");
            return;
        }

        const expense = {
            title,
            amount: Number(amount),
            category,
            date
        };

        if (selectedExpense) {
            editExpense(selectedExpense.id, expense);
        } else {
            addExpense(expense);
        }
    };

    return (
        <div className="content-card">
            <h2>{selectedExpense ? "Edit Expense" : "Add New Expense"}</h2>

            <form onSubmit={handleSubmit} className="expense-form">
                <input
                    type="text"
                    placeholder="Expense title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Amount"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option>Food</option>
                    <option>Travel</option>
                    <option>Shopping</option>
                    <option>Bills</option>
                    <option>Health</option>
                    <option>Other</option>
                </select>

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <button type="submit">
                    {selectedExpense ? "Update Expense" : "Add Expense"}
                </button>

                {selectedExpense && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => editExpense(null, null)}
                    >
                        Cancel
                    </button>
                )}
            </form>
        </div>
    );
};

export default ExpenseForm;
