
import React from "react";

const ExpenseList = ({ expenses, deleteExpense, selectExpense }) => {
    return (
        <div className="content-card">
            <h2>Recent Expenses</h2>

            {expenses.length === 0 ? (
                <p>No expenses added yet.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {expenses.map((expense) => (
                            <tr key={expense.id}>
                                <td>{expense.title}</td>
                                <td>{expense.category}</td>
                                <td>{expense.date}</td>
                                <td>₹{expense.amount.toLocaleString("en-IN")}</td>
                                <td>
                                    <button onClick={() => selectExpense(expense)}>
                                        Edit
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteExpense(expense.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ExpenseList;
