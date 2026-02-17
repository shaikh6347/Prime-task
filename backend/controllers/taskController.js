const db = require("../config/db");

// CREATE TASK
exports.createTask = (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;

  db.query(
    "INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)",
    [userId, title, description],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Error creating task" });
      res.status(201).json({ message: "Task created" });
    }
  );
};

// GET USER TASKS
exports.getTasks = (req, res) => {
  const userId = req.user.id;

  db.query(
    "SELECT * FROM tasks WHERE user_id = ?",
    [userId],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Error fetching tasks" });
      res.json(result);
    }
  );
};

// UPDATE TASK
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  db.query(
    "UPDATE tasks SET title=?, description=? WHERE id=?",
    [title, description, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Error updating task" });
      res.json({ message: "Task updated" });
    }
  );
};

// DELETE TASK
exports.deleteTask = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM tasks WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error deleting task" });
    res.json({ message: "Task deleted" });
  });
};