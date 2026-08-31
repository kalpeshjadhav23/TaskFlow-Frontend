import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  // GET - Fetch all tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch tasks");
      }

      setTasks(data);
    } catch (error) {
      console.error("GET Error:", error);
    }
  };

  // Load tasks when page opens
  useEffect(() => {
    fetchTasks();
  }, []);

  // POST - Create new task
  const addTask = async (e) => {
    e.preventDefault();

    const taskTitle = title.trim();

    if (!taskTitle) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: taskTitle,
        }),
      });

      const data = await response.json();

      console.log("POST Status:", response.status);
      console.log("POST Response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to create task");
      }

      // Add newly created task to UI
      setTasks((previousTasks) => [data, ...previousTasks]);

      // Clear input
      setTitle("");

    } catch (error) {
      console.error("POST Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // PUT - Update task
  const toggleTask = async (task) => {
    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !task.completed,
        }),
      });

      const data = await response.json();

      console.log("PUT Response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to update task");
      }

      // Update UI directly
      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item._id === task._id ? data : item
        )
      );

    } catch (error) {
      console.error("PUT Error:", error);
      alert(error.message);
    }
  };

  // DELETE - Delete task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      console.log("DELETE Response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
      }

      // Remove task from UI
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );

    } catch (error) {
      console.error("DELETE Error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="app">
      <div className="container">

        <h1>TaskFlow</h1>

        <p className="subtitle">
          Simple Task Management Application
        </p>

        {/* Add Task Form */}
        <form onSubmit={addTask} className="task-form">

          <input
            type="text"
            placeholder="Enter a task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Task"}
          </button>

        </form>

        {/* Task List */}
        <div className="task-list">

          {tasks.length === 0 ? (
            <p className="empty">
              No tasks found.
            </p>
          ) : (
            tasks.map((task) => (

              <div className="task" key={task._id}>

                <div className="task-content">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task)}
                  />

                  <span
                    className={
                      task.completed ? "completed" : ""
                    }
                  >
                    {task.title}
                  </span>

                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>

              </div>

            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default App;