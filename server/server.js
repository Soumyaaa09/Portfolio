const path = require("path");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, ".env") });
dotenv.config();

// Verify Supabase configuration on startup
const { supabaseUrl } = require("./config/supabase");

const projectRoutes = require("./routes/projectRoutes");
const messageRoutes = require("./routes/messageRoutes");
const { apiGeneralLimiter } = require("./middleware/rateLimiter");

const app = express();

// Disable Express fingerprinting
app.disable("x-powered-by");

// Standard Security Headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// Configure CORS with allowed origins
const defaultAllowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  "https://portfolio-nu-mocha-89.vercel.app",
];

const envAllowed = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
  : [];

const allowedOrigins = [...new Set([...defaultAllowedOrigins, ...envAllowed])];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);

      // Verify explicit allowed list
      if (allowedOrigins.indexOf(origin) !== -1) {
        return callback(null, true);
      }

      // Allow trusted project-specific preview domains (portfolio-*-soumyaaa09s-projects.vercel.app)
      const isTrustedVercelPreview = /^https:\/\/portfolio(-[a-z0-9-]+)?-soumyaaa09s-projects\.vercel\.app$/.test(origin);
      if (isTrustedVercelPreview) {
        return callback(null, true);
      }

      return callback(new Error(`CORS policy: origin ${origin} not allowed.`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-admin-key"],
  })
);

app.use(express.json({ limit: "50kb" }));

// General rate limiting for public endpoints
app.use("/api/", apiGeneralLimiter);

// Route registrations
app.use("/api/projects", projectRoutes);
app.use("/api/messages", messageRoutes);

// Healthcheck endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    status: "online",
    service: "Portfolio Backend API",
    database: "Supabase PostgreSQL",
    supabaseUrl: supabaseUrl ? supabaseUrl.replace(/https:\/\/(.*)\.supabase\.co/, "https://***.supabase.co") : "configured",
    timestamp: new Date().toISOString(),
  });
});

// Fallback 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API route ${req.method} ${req.originalUrl} not found.`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  const status = err.status || 500;
  const isProduction = process.env.NODE_ENV === "production";
  res.status(status).json({
    success: false,
    message: isProduction && status >= 500 ? "Internal server error." : (err.message || "Internal server error."),
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Portfolio Backend running on port ${PORT}`);
  console.log(`⚡ Connected to Supabase PostgreSQL at ${supabaseUrl}`);
});

module.exports = app;
