const validator = require("validator");
const messageService = require("../services/messageService");

/**
 * POST /api/messages
 * Public endpoint (Rate limited): Validates and stores incoming contact form inquiries in Supabase.
 */
const sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    // 1. Validate presence
    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'name' is required.",
      });
    }

    if (!email || typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'email' is required.",
      });
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'message' is required.",
      });
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = typeof subject === "string" ? subject.trim() : "";
    const trimmedMessage = message.trim();

    // 2. Length & format constraints
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'name' must be between 2 and 120 characters.",
      });
    }

    if (!validator.isEmail(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: Please provide a valid email address.",
      });
    }

    if (trimmedSubject.length > 200) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'subject' must not exceed 200 characters.",
      });
    }

    if (trimmedMessage.length < 2 || trimmedMessage.length > 5000) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'message' must be between 2 and 5000 characters.",
      });
    }

    // 3. Save to Supabase
    const savedMessage = await messageService.createMessage({
      name: validator.escape(trimmedName),
      email: validator.normalizeEmail(trimmedEmail) || trimmedEmail.toLowerCase(),
      subject: validator.escape(trimmedSubject),
      message: trimmedMessage,
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully. Thank you!",
      ...savedMessage,
    });
  } catch (error) {
    console.error("Error in sendMessage controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to process and save your message.",
    });
  }
};

/**
 * GET /api/messages
 * Protected endpoint (Admin only): Fetches all messages from Supabase.
 */
const getMessages = async (req, res) => {
  try {
    const { status, limit } = req.query;
    const messages = await messageService.getAllMessages({
      status,
      limit: limit ? parseInt(limit, 10) : 100,
    });
    return res.status(200).json(messages);
  } catch (error) {
    console.error("Error in getMessages controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to retrieve messages.",
    });
  }
};

/**
 * PATCH /api/messages/:id/status
 * Protected endpoint (Admin only): Update status of a message.
 */
const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'status' is required.",
      });
    }

    const updated = await messageService.updateMessageStatus(id, status);
    return res.status(200).json({
      success: true,
      message: `Message status updated to '${status}'.`,
      data: updated,
    });
  } catch (error) {
    console.error("Error in updateStatus controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update message status.",
    });
  }
};

/**
 * DELETE /api/messages/:id
 * Protected endpoint (Admin only): Deletes a message from Supabase.
 */
const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await messageService.deleteMessage(id);
    return res.status(200).json({
      success: true,
      message: "Message deleted successfully.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error in deleteMessage controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete message.",
    });
  }
};

module.exports = {
  sendMessage,
  getMessages,
  updateStatus,
  deleteMessage,
};
