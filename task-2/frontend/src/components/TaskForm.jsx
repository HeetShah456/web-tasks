
import React, { useState, useEffect } from "react";

const TaskForm = ({ addTask, editTask, selectedTask }) => {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        if (selectedTask) {
            setTitle(selectedTask.title);
            setDescription(selectedTask.description || "");
        } else {
            setTitle("");
            setDescription("");
        }
    }, [selectedTask]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert("Please enter task title");
            return;
        }

        const task = {
            title,
            description
        };

        if (selectedTask) {
            editTask(selectedTask._id, task);
        } else {
            addTask(task);
        }

        setTitle("");
        setDescription("");
    };

    return (
        <div className="form-container">
            <h2>{selectedTask ? "Update Task" : "Add New Task"}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">
                    {selectedTask ? "Update Task" : "Add Task"}
                </button>

                {selectedTask && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => editTask(null, null)}
                    >
                        Cancel
                    </button>
                )}
            </form>
        </div>
    );
};

export default TaskForm;
