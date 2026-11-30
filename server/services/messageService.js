const { supabase } = require("../config/supabase");

/**
 * Inserts a new contact inquiry into Supabase PostgreSQL.
 */
async function createMessage(payload) {
  const record = {
    name: payload.name.trim(),
    email: payload.email.trim().toLowerCase(),
    subject: (payload.subject || "").trim(),
    message: payload.message.trim(),
    status: "unread",
  };

  const { error } = await supabase
    .from("messages")
    .insert([record]);

  if (error) {
    console.error("Supabase error saving message:", error);
    throw new Error(error.message || "Failed to save message to database.");
  }

  return {
    success: true,
    name: record.name,
    email: record.email,
    subject: record.subject,
    message: record.message,
    status: record.status,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Retrieves all contact inquiries sorted descending by creation date.
 * (Admin restricted).
 */
async function getAllMessages(options = {}) {
  const { status, limit = 100 } = options;

  let query = supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Supabase error fetching messages:", error);
    throw new Error(error.message || "Failed to fetch messages from database.");
  }

  return (data || []).map((row) => ({
    _id: row.id,
    id: row.id,
    legacy_mongo_id: row.legacy_mongo_id || null,
    name: row.name,
    email: row.email,
    subject: row.subject || "",
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    created_at: row.created_at,
  }));
}

/**
 * Updates a message status (read / unread / archived).
 * (Admin restricted).
 */
async function updateMessageStatus(id, status) {
  const validStatuses = ["unread", "read", "archived"];
  if (!validStatuses.includes(status)) {
    throw new Error(`Invalid status: ${status}. Expected one of: ${validStatuses.join(", ")}`);
  }

  const { data, error } = await supabase
    .from("messages")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Supabase error updating message status:", error);
    throw new Error(error.message || "Failed to update message status.");
  }

  return data;
}

/**
 * Deletes a message by UUID.
 * (Admin restricted).
 */
async function deleteMessage(id) {
  const { data, error } = await supabase
    .from("messages")
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Supabase error deleting message:", error);
    throw new Error(error.message || "Failed to delete message.");
  }

  return data;
}

module.exports = {
  createMessage,
  getAllMessages,
  updateMessageStatus,
  deleteMessage,
};
