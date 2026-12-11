
import React, { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {

    const [tasks, setTasks] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);

    // Get all tasks
    const getTasks = async () => {
        try {
            const res = await axios.get(API);
            setTasks(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // Add task
    const addTask = async (task) => {
        try {
            await axios.post(API, task);
            getTasks();
        } catch (err) {
            console.log(err);
        }
    };

    // Update task
    const editTask = async (id, task) => {
        if (!id) {
            setSelectedTask(null);
            return;
        }

        try {
            await axios.put(`${API}/${id}`, task);
            setSelectedTask(null);
            getTasks();
        } catch (err) {
            console.log(err);
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        try {
            await axios.delete(`${API}/${id}`);
            getTasks();
        } catch (err) {
            console.log(err);
        }
    };

    // Update task status
    const updateStatus = async (task) => {
        const status = task.status === "Completed" ? "Pending" : "Completed";

        try {
            await axios.put(`${API}/${task._id}`, {
                ...task,
                status
            });

            getTasks();
        } catch (err) {
            console.log(err);
        }
    };

    const pending = tasks.filter(task => task.status !== "Completed").length;
    const completed = tasks.filter(task => task.status === "Completed").length;

    return (
        <div>
            <Navbar />

            <div className="main-container">

                <h1>Manage Your Tasks</h1>
                <p className="subtitle">
                    Organize your work and stay productive.
                </p>

                <div className="stats">
                    <div className="stat-card">
                        <h2>{tasks.length}</h2>
                        <p>Total Tasks</p>
                    </div>

                    <div className="stat-card">
                        <h2>{pending}</h2>
                        <p>Pending</p>
                    </div>

                    <div className="stat-card">
                        <h2>{completed}</h2>
                        <p>Completed</p>
                    </div>
                </div>

                <TaskForm
                    addTask={addTask}
                    editTask={editTask}
                    selectedTask={selectedTask}
                />

                <TaskList
                    tasks={tasks}
                    deleteTask={deleteTask}
                    selectTask={setSelectedTask}
                    updateStatus={updateStatus}
                />

            </div>
        </div>
    );
}

export default App;
