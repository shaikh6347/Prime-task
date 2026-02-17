import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { logout } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // ================= FETCH TASKS =================
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log("Fetch Error:", err.response?.data);
      alert("Error fetching tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ================= CREATE TASK =================
  const createTask = async () => {
    if (!title.trim()) return alert("Task title required");

    try {
      const res = await API.post("/tasks", {
        title: title,
        status: "pending",
      });

      setTasks((prev) => [...prev, res.data]);
      setTitle("");
    } catch (err) {
      console.log("Create Error:", err.response?.data);
      alert("Create failed");
    }
  };

  // ================= TOGGLE STATUS =================
  const toggleStatus = async (task) => {
    try {
      const updatedStatus =
        task.status === "pending" ? "completed" : "pending";

      const res = await API.put(`/tasks/${task.id}`, {
        title: task.title,
        status: updatedStatus,
      });

      // Update UI instantly
      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id ? { ...t, status: updatedStatus } : t
        )
      );
    } catch (err) {
      console.log("Update Error:", err.response?.data);
      alert("Update failed");
    }
  };

  // ================= DELETE TASK =================
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);

      setTasks((prev) =>
        prev.filter((task) => task.id !== id)
      );
    } catch (error) {
      console.log("Delete Error:", error.response?.data);
      alert("Delete failed");
    }
  };

  // ================= SEARCH + FILTER =================
  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) =>
      filter === "all" ? true : task.status === filter
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Task Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Add Task */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <div className="flex gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter new task..."
            className="border p-2 flex-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={createTask}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-4 mb-6">
        <input
          placeholder="Search tasks..."
          className="border p-2 rounded flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Task List */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid gap-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
            >
              <div>
                <h3
                  className={`font-semibold text-lg ${
                    task.status === "completed"
                      ? "line-through text-gray-400"
                      : ""
                  }`}
                >
                  {task.title}
                </h3>

                <p
                  className={`text-sm ${
                    task.status === "completed"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {task.status}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleStatus(task)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Toggle
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <p className="text-gray-500 text-center">
              No tasks found
            </p>
          )}
        </div>
      )}
    </div>
  );
}