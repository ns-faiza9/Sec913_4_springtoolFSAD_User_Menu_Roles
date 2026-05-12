import React, { useState, useEffect } from 'react';
import { apibaseurl, imgurl } from '../lib';
import './MyTask.css';

const MyTask = ({ token }) => {
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [newTaskDesc, setNewTaskDesc] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (token) {
            fetchTasks();
        }
    }, [token]);

    const requestTaskApi = async (method, url, body = null) => {
        const headers = {};
        if (body) headers["Content-Type"] = "application/json";
        if (token) headers["Token"] = token;

        const options = {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined
        };

        const res = await fetch(url, options);
        const contentType = res.headers.get("content-type") || "";
        let data = null;
        let text = null;

        if (contentType.includes("application/json")) {
            try {
                data = await res.json();
            } catch (err) {
                console.warn("Failed to parse JSON response from", url, err);
            }
        } else {
            text = await res.text();
        }

        return { status: res.status, ok: res.ok, data, text };
    };

    const fetchTasks = async () => {
        setIsLoading(true);
        try {
            const res = await requestTaskApi("GET", apibaseurl + "/tasks");
            setIsLoading(false);
            console.debug("MyTask fetchTasks response:", res);
            if (Array.isArray(res.data)) {
                setTasks(res.data);
            } else if (res.data && res.data._embedded && Array.isArray(res.data._embedded.tasks)) {
                setTasks(res.data._embedded.tasks);
            } else if (res.data && Array.isArray(res.data.tasks)) {
                setTasks(res.data.tasks);
            } else if (res.data && Array.isArray(res.data.data)) {
                setTasks(res.data.data);
            } else if (res.ok && Array.isArray(res.data)) {
                setTasks(res.data);
            } else {
                console.error("Failed to fetch tasks or empty response:", res);
            }
        } catch (err) {
            setIsLoading(false);
            console.error("MyTask fetchTasks error:", err);
        }
    };

    const addTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        const taskData = {
            task: newTaskTitle,
            desc: newTaskDesc,
            is_completed: false
        };

        setIsLoading(true);
        try {
            const res = await requestTaskApi("POST", apibaseurl + "/tasks", taskData);
            setIsLoading(false);
            console.debug("MyTask addTask response:", res, taskData);

            const addSucceeded = res.ok || [200, 201, 204].includes(res.status);
            if (addSucceeded) {
                setNewTaskTitle("");
                setNewTaskDesc("");
                fetchTasks();
            } else {
                const errorText = res.data?.message || res.text || `HTTP ${res.status}`;
                alert(`Failed to add task: ${errorText}`);
                console.error("Add task error:", res);
            }
        } catch (err) {
            setIsLoading(false);
            alert("Failed to add task. Check console for details.");
            console.error("Add task fetch failed:", err);
        }
    };

    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        setIsLoading(true);
        try {
            const res = await requestTaskApi("DELETE", apibaseurl + `/tasks/${id}`);
            setIsLoading(false);
            if (!res.ok) {
                const errorText = res.data?.message || res.text || `HTTP ${res.status}`;
                alert("Error deleting task: " + errorText);
            } else {
                fetchTasks();
            }
        } catch (err) {
            setIsLoading(false);
            alert("Error deleting task. Check console for details.");
            console.error("Delete task fetch failed:", err);
        }
    };

    return (
        <div className="tasks-container">
            <div className="tasks-header">
                <h2>Manage Your Tasks</h2>
            </div>

            <form className="add-task-form multi-field" onSubmit={addTask}>
                <div className="form-inputs">
                    <input
                        type="text"
                        placeholder="Task Title"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Task Description"
                        value={newTaskDesc}
                        onChange={(e) => setNewTaskDesc(e.target.value)}
                    />
                </div>
                <button type="submit" disabled={isLoading || !newTaskTitle.trim()}>
                    <span>+</span> Add Task
                </button>
            </form>

            {tasks.length === 0 && !isLoading ? (
                <div className="empty-state">
                    <img src={imgurl + "mytask.png"} alt="No tasks" />
                    <p>No tasks yet. Start by adding one above!</p>
                </div>
            ) : (
                <div className="tasks-list">
                    {tasks.map((task) => (
                        <div key={task.id} className="task-card">
                            <div className="task-content">
                                <div className="task-info">
                                    <h3 className="task-title">{task.task}</h3>
                                    <p className="task-desc">{task.desc}</p>
                                </div>
                            </div>
                            <div className="task-actions">
                                <button 
                                    className="delete-btn"
                                    onClick={() => deleteTask(task.id)}
                                    title="Delete Task"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyTask;
