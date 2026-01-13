const express = require("express");
const router = express.Router();

const auth = require("../middelware/authmiddleware");

// Controllers
const { register, login } = require("../controllers/authcontroller");
const { getProfile, updateProfile } = require("../controllers/usercontroller");
const {
  createProject,
  getProjects,
  updateProject,
  deleteProject
} = require("../controllers/projectcontroller");
const {
  createTask,
  getTasksByProject,
  updateTask,
  deleteTask
} = require("../controllers/taskcontroller");

/* ===== AUTH ===== */
router.post("/auth/register", register);
router.post("/auth/login", login);

/* ===== USER ===== */
router.get("/users/profile", auth, getProfile);
router.put("/users/profile", auth, updateProfile);

/* ===== PROJECT ===== */
router.post("/projects", auth, createProject);
router.get("/projects", auth, getProjects);
router.put("/projects/:id", auth, updateProject);
router.delete("/projects/:id", auth, deleteProject);

/* ===== TASK ===== */
router.post("/tasks", auth, createTask);
router.get("/tasks/:projectId", auth, getTasksByProject);
router.put("/tasks/:id", auth, updateTask);
router.delete("/tasks/:id", auth, deleteTask);

/* ===== DASHBOARD STATS ===== */
router.get("/stats", auth, async (req, res) => {
  try {
    const Project = require("../models/Project");
    const Task = require("../models/Task");

    const projectsCount = await Project.countDocuments({
      owner: req.user.id
    });

    const tasksCount = await Task.countDocuments({
      project: { $exists: true }
    });

    res.json({ projectsCount, tasksCount });
  } catch (err) {
    res.status(500).json({ message: "Stats fetch failed" });
  }
});

module.exports = router;
