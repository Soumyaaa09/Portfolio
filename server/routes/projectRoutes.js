const express = require("express");
const router = express.Router();

const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const { requireAdminAuth } = require("../middleware/authMiddleware");
const { adminLimiter } = require("../middleware/rateLimiter");

// Public endpoints
router.get("/", getProjects);
router.get("/:id", getProject);

// Protected Admin endpoints (rate-limited against brute-force)
router.post("/", adminLimiter, requireAdminAuth, createProject);
router.put("/:id", adminLimiter, requireAdminAuth, updateProject);
router.delete("/:id", adminLimiter, requireAdminAuth, deleteProject);

module.exports = router;
