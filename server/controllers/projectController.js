const projectService = require("../services/projectService");

/**
 * GET /api/projects
 * Public endpoint: Fetches all projects, ordered with featured first and display_order.
 * Supports query filter: ?category=Cloud
 */
const getProjects = async (req, res) => {
  try {
    const { category } = req.query;
    const projects = await projectService.getAllProjects({ category });
    return res.status(200).json(projects);
  } catch (error) {
    console.error("Error in getProjects controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error fetching projects.",
    });
  }
};

/**
 * GET /api/projects/:id
 * Public endpoint: Retrieves a single project by UUID.
 */
const getProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await projectService.getProjectById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: `Project with ID ${id} not found.`,
      });
    }

    return res.status(200).json(project);
  } catch (error) {
    console.error("Error in getProject controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error retrieving project.",
    });
  }
};

/**
 * POST /api/projects
 * Protected endpoint (Admin only): Creates a new project in Supabase.
 */
const createProject = async (req, res) => {
  try {
    const { title, description, category, tag } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'title' is required.",
      });
    }

    if (!description || typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'description' is required.",
      });
    }

    const effectiveCategory = category || tag;
    if (!effectiveCategory || !effectiveCategory.trim()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error: 'category' is required.",
      });
    }

    const newProject = await projectService.createProject(req.body);
    return res.status(201).json(newProject);
  } catch (error) {
    console.error("Error in createProject controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create project.",
    });
  }
};

/**
 * PUT /api/projects/:id
 * Protected endpoint (Admin only): Updates an existing project in Supabase.
 */
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await projectService.updateProject(id, req.body);
    return res.status(200).json(updated);
  } catch (error) {
    console.error("Error in updateProject controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update project.",
    });
  }
};

/**
 * DELETE /api/projects/:id
 * Protected endpoint (Admin only): Deletes a project from Supabase.
 */
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await projectService.deleteProject(id);
    return res.status(200).json({
      success: true,
      message: "Project successfully deleted.",
      project: deleted,
    });
  } catch (error) {
    console.error("Error in deleteProject controller:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete project.",
    });
  }
};

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
};
