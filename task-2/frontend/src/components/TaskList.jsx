
import React from "react";

const TaskList = ({ tasks, deleteTask, selectTask, updateStatus }) => {

    return (
        <div className="task-container">
            <h2>Your Tasks</h2>

            {tasks.length === 0 ? (
                <p className="empty">No tasks added yet.</p>
            ) : (
                tasks.map((task) => (
                    <div className="task-card" key={task._id}>

                        <div className="task-info">
                            <h3>{task.title}</h3>
                            <p>{task.description}</p>

                            <span className={task.status === "Completed" ? "completed" : "pending"}>
                                {task.status}
                            </span>
                        </div>

                        <div className="task-buttons">
                            <button onClick={() => selectTask(task)}>
                                Edit
                            </button>

                            <button onClick={() => updateStatus(task)}>
                                {task.status === "Completed" ? "Pending" : "Complete"}
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteTask(task._id)}
                            >
                                Delete
                            </button>
                        </div>

                    </div>
                ))
            )}
        </div>
    );
};

export default TaskList;
