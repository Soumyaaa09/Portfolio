const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getMessages,
  updateStatus,
  deleteMessage,
} = require("../controllers/messageController");

const { requireAdminAuth } = require("../middleware/authMiddleware");
const { messageSubmitLimiter, adminLimiter } = require("../middleware/rateLimiter");

// Public contact inquiry submission (rate-limited against spam)
router.post("/", messageSubmitLimiter, sendMessage);

// Protected Admin inquiries retrieval and management (rate-limited against brute-force)
router.get("/", adminLimiter, requireAdminAuth, getMessages);
router.patch("/:id/status", adminLimiter, requireAdminAuth, updateStatus);
router.delete("/:id", adminLimiter, requireAdminAuth, deleteMessage);

module.exports = router;
