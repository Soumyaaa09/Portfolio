const { supabase } = require("../config/supabase");

/**
 * Transforms a Supabase project row into the exact frontend-compatible format.
 * Preserves both legacy properties (_id, tag, tech, github, image, live)
 * and modern schema properties (id, category, technologies, github_url, etc.).
 */
function mapProject(row) {
  if (!row) return null;

  const techArray = Array.isArray(row.technologies)
    ? row.technologies
    : typeof row.technologies === "string"
    ? row.technologies.split(",").map((s) => s.trim())
    : [];

  const techString = techArray.join(" • ");

  return {
    _id: row.id,
    id: row.id,
    legacy_mongo_id: row.legacy_mongo_id || null,
    title: row.title,
    description: row.description,
    short_description: row.short_description || "",
    tag: row.category,
    category: row.category,
    tech: techString,
    technologies: techArray,
    image: row.image_url || "project2.jpg",
    image_url: row.image_url || "project2.jpg",
    github: row.github_url || "",
    github_url: row.github_url || "",
    live: row.live_url || "",
    live_url: row.live_url || "",
    featured: Boolean(row.featured),
    display_order: Number(row.display_order) || 0,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

/**
 * Fetch all projects from Supabase with optional category filtering and strict ordering.
 */
async function getAllProjects(options = {}) {
  const { category } = options;

  let query = supabase
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (category && category !== "All") {
    query = query.ilike("category", category);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Supabase error fetching projects:", error);
    throw new Error(error.message || "Failed to fetch projects from database.");
  }

  return (data || []).map(mapProject);
}

/**
 * Fetch a single project by UUID.
 */
async function getProjectById(id) {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null; // Record not found
    throw new Error(error.message || "Failed to fetch project.");
  }

  return mapProject(data);
}

/**
 * Create a new project (Admin operation).
 */
async function createProject(payload) {
  const technologies = Array.isArray(payload.technologies)
    ? payload.technologies
    : typeof payload.tech === "string"
    ? payload.tech.split(/•|,/).map((t) => t.trim()).filter(Boolean)
    : [];

  const record = {
    title: payload.title.trim(),
    description: payload.description.trim(),
    short_description: (payload.short_description || "").trim(),
    category: payload.category || payload.tag || "Full Stack",
    technologies,
    image_url: payload.image_url || payload.image || "project2.jpg",
    github_url: payload.github_url || payload.github || "",
    live_url: payload.live_url || payload.live || "",
    featured: Boolean(payload.featured),
    display_order: Number(payload.display_order) || 0,
  };

  const { data, error } = await supabase
    .from("projects")
    .insert([record])
    .select()
    .single();

  if (error) {
    console.error("Supabase error creating project:", error);
    throw new Error(error.message || "Failed to create project in database.");
  }

  return mapProject(data);
}

/**
 * Update an existing project (Admin operation).
 */
async function updateProject(id, payload) {
  const updates = {};

  if (payload.title !== undefined) updates.title = payload.title.trim();
  if (payload.description !== undefined) updates.description = payload.description.trim();
  if (payload.short_description !== undefined) updates.short_description = payload.short_description.trim();
  if (payload.category !== undefined || payload.tag !== undefined) {
    updates.category = payload.category || payload.tag;
  }
  if (payload.technologies !== undefined || payload.tech !== undefined) {
    updates.technologies = Array.isArray(payload.technologies)
      ? payload.technologies
      : (payload.tech || "").split(/•|,/).map((t) => t.trim()).filter(Boolean);
  }
  if (payload.image_url !== undefined || payload.image !== undefined) {
    updates.image_url = payload.image_url || payload.image;
  }
  if (payload.github_url !== undefined || payload.github !== undefined) {
    updates.github_url = payload.github_url || payload.github;
  }
  if (payload.live_url !== undefined || payload.live !== undefined) {
    updates.live_url = payload.live_url || payload.live;
  }
  if (payload.featured !== undefined) updates.featured = Boolean(payload.featured);
  if (payload.display_order !== undefined) updates.display_order = Number(payload.display_order);

  const { data, error } = await supabase
    .from("projects")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Supabase error updating project:", error);
    throw new Error(error.message || "Failed to update project in database.");
  }

  return mapProject(data);
}

/**
 * Delete a project by UUID (Admin operation).
 */
async function deleteProject(id) {
  const { data, error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Supabase error deleting project:", error);
    throw new Error(error.message || "Failed to delete project from database.");
  }

  return mapProject(data);
}

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
