/**
 * Data Migration Script: MongoDB Atlas -> Supabase PostgreSQL
 * Reads existing collections from MongoDB Atlas, validates & transforms schema,
 * and bulk-inserts into Supabase tables while preserving legacy IDs and timestamps.
 */

const path = require("path");
const dotenv = require("dotenv");
dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config();

const mongoose = require("mongoose");
const { supabase } = require("../config/supabase");

const SEED_PROJECTS = [
  {
    title: "NextStep AI",
    description:
      "AI-powered career development platform that analyzes resumes, evaluates ATS compatibility, and identifies skill gaps using Gemini AI. Features personalized learning roadmaps, career recommendations, and AI-powered mock interviews.",
    short_description: "AI-powered career development platform with resume analysis and roadmap generation.",
    category: "AI / ML",
    technologies: ["React.js", "FastAPI", "Python", "Supabase", "Gemini AI", "Tailwind CSS"],
    image_url: "nextstep_ai.png",
    github_url: "https://github.com/Soumyaaa09/nextstep.ai",
    live_url: "https://nextstep-ai-demo.vercel.app",
    featured: true,
    display_order: 1,
  },
  {
    title: "Task Management Suite",
    description:
      "Collaborative productivity and workflow tracking suite with Kanban boards, real-time status updates, priority tagging, and team assignment capabilities.",
    short_description: "Collaborative productivity suite featuring dynamic Kanban workflows.",
    category: "Full Stack",
    technologies: ["React.js", "Node.js", "Express", "Socket.io", "Supabase"],
    image_url: "task_management.png",
    github_url: "https://github.com/Soumyaaa09/Task-management",
    live_url: "",
    featured: false,
    display_order: 4,
  },
  {
    title: "Portfolio Website",
    description:
      "Modern responsive developer portfolio with 3D WebGL animations, interactive category filtering, glassmorphic cyberpunk UI, smooth transitions, and full-stack contact API.",
    short_description: "Cyberpunk 3D developer portfolio and platform with Supabase backend.",
    category: "Frontend",
    technologies: ["React.js", "Node.js", "Supabase", "Three.js", "Framer Motion", "Vite"],
    image_url: "portfolio_website.png",
    github_url: "https://github.com/Soumyaaa09/Portfolio",
    live_url: "https://portfolio-nu-mocha-89.vercel.app",
    featured: false,
    display_order: 5,
  },
];

async function runMigration() {
  console.log("=================================================");
  console.log("🚀 STARTING MIGRATION: MongoDB -> Supabase");
  console.log("=================================================");

  let mongoConnected = false;
  let mongoProjects = [];
  let mongoMessages = [];

  // Step 1: Connect to MongoDB and export documents
  if (process.env.MONGO_URI) {
    try {
      console.log("⏳ Connecting to MongoDB Atlas...");
      await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
      mongoConnected = true;
      console.log("✅ Connected to MongoDB Atlas.");

      const db = mongoose.connection.db;
      mongoProjects = await db.collection("projects").find({}).toArray();
      mongoMessages = await db.collection("messages").find({}).toArray();

      console.log(`📦 Found ${mongoProjects.length} projects in MongoDB.`);
      console.log(`📦 Found ${mongoMessages.length} messages in MongoDB.`);
    } catch (err) {
      console.warn("⚠️ Warning: Could not connect to MongoDB Atlas:", err.message);
      console.log("Proceeding with clean seed data migration.");
    }
  } else {
    console.log("ℹ️ No MONGO_URI found in environment. Proceeding with seed data.");
  }

  // Step 2: Prepare Supabase projects
  const transformedProjects = [];

  // Transform MongoDB projects
  for (const mp of mongoProjects) {
    const techArray = typeof mp.tech === "string"
      ? mp.tech.split(/•|,/).map((t) => t.trim()).filter(Boolean)
      : Array.isArray(mp.tech) ? mp.tech : [];

    let category = "Full Stack";
    const lowerTitle = (mp.title || "").toLowerCase();
    const lowerTech = (techArray.join(" ")).toLowerCase();
    if (lowerTitle.includes("price") || lowerTech.includes("machine learning") || lowerTech.includes("ai")) {
      category = "AI / ML";
    } else if (lowerTitle.includes("rent") || lowerTitle.includes("vehicle") || lowerTech.includes("aws")) {
      category = "Cloud";
    }

    transformedProjects.push({
      legacy_mongo_id: String(mp._id),
      title: mp.title,
      description: mp.description,
      short_description: mp.description.substring(0, 120),
      category,
      technologies: techArray,
      image_url: mp.image || "project2.jpg",
      github_url: mp.github || "https://github.com/Soumyaaa09",
      live_url: mp.live || "",
      featured: false,
      display_order: transformedProjects.length + 2,
      created_at: mp.createdAt ? new Date(mp.createdAt).toISOString() : new Date().toISOString(),
    });
  }

  // Add SEED_PROJECTS (checking duplicates by title)
  const existingTitles = new Set(transformedProjects.map((p) => p.title.toLowerCase().trim()));
  for (const sp of SEED_PROJECTS) {
    if (!existingTitles.has(sp.title.toLowerCase().trim())) {
      transformedProjects.push({
        legacy_mongo_id: null,
        ...sp,
        created_at: new Date().toISOString(),
      });
    }
  }

  // Sort: featured first, then display_order
  transformedProjects.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.display_order - b.display_order);

  // Step 3: Insert projects into Supabase
  console.log(`\n⏳ Inserting ${transformedProjects.length} projects into Supabase...`);
  const { data: insertedProjects, error: pError } = await supabase
    .from("projects")
    .upsert(transformedProjects, { onConflict: "title" })
    .select();

  if (pError) {
    console.error("❌ Failed to insert projects into Supabase:", pError.message);
    if (pError.code === "PGRST205") {
      console.log("\n⚠️ ACTION REQUIRED: Tables do not exist yet in Supabase.");
      console.log("Please run 'server/db/combined_migration.sql' in the Supabase Dashboard SQL Editor first!");
    }
  } else {
    console.log(`✅ Successfully seeded/migrated ${insertedProjects ? insertedProjects.length : transformedProjects.length} projects in Supabase.`);
  }

  // Step 4: Insert messages into Supabase
  if (mongoMessages.length > 0) {
    console.log(`\n⏳ Inserting ${mongoMessages.length} messages into Supabase...`);
    const transformedMessages = mongoMessages.map((mm) => ({
      legacy_mongo_id: String(mm._id),
      name: mm.name || "Anonymous",
      email: (mm.email || "unknown@domain.com").toLowerCase(),
      subject: mm.subject || "",
      message: mm.message || "",
      status: "read",
      created_at: mm.createdAt ? new Date(mm.createdAt).toISOString() : new Date().toISOString(),
    }));

    const { data: insertedMessages, error: mError } = await supabase
      .from("messages")
      .insert(transformedMessages)
      .select();

    if (mError) {
      console.error("❌ Failed to insert messages into Supabase:", mError.message);
    } else {
      console.log(`✅ Successfully migrated ${insertedMessages ? insertedMessages.length : transformedMessages.length} messages to Supabase.`);
    }
  }

  // Disconnect MongoDB if connected
  if (mongoConnected) {
    await mongoose.disconnect();
    console.log("🔒 Disconnected from MongoDB Atlas.");
  }

  console.log("\n=================================================");
  console.log("🏁 MIGRATION CHECK COMPLETE");
  console.log("=================================================");
}

if (require.main === module) {
  runMigration().then(() => process.exit(0)).catch((e) => {
    console.error(e);
    process.exit(1);
  });
}

module.exports = { runMigration };
