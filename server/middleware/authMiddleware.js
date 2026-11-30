const crypto = require("crypto");
const { supabase } = require("../config/supabase");

/**
 * Constant-time string comparison using SHA-256 pre-hashing.
 * Prevents side-channel timing attacks and protects against length leakage.
 */
function timingSafeCompare(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length === 0 || b.length === 0) return false;
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Authentication & Authorization Middleware:
 * Verifies Supabase Auth JWT token sent in `Authorization: Bearer <token>` header,
 * or validates the internal administrative API key via constant-time comparison.
 * 
 * Security Guarantees:
 * 1. Anonymous users -> 401 Unauthorized
 * 2. Ordinary authenticated users (no admin role/email match) -> 403 Forbidden
 * 3. Verified administrators -> Allowed
 * 4. Timing-attack resistant key comparison
 */
async function requireAdminAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const providedApiKey = req.headers["x-admin-key"];
    const adminApiKey = process.env.ADMIN_API_KEY;

    // 1. Check administrative API key for backend automation & tests
    if (providedApiKey && adminApiKey) {
      if (typeof adminApiKey === "string" && adminApiKey.length >= 16) {
        if (timingSafeCompare(providedApiKey, adminApiKey)) {
          req.user = {
            id: "admin-api-key",
            role: "admin",
            email: process.env.ADMIN_EMAIL || "admin@portfolio.local",
          };
          return next();
        }
      }
    }

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Missing or malformed Authorization Bearer token.",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token || token.trim() === "") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Empty authentication token provided.",
      });
    }

    // Verify token using Supabase Auth
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data || !data.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Invalid, malformed or expired authentication token.",
        error: error ? error.message : "User not found",
      });
    }

    const user = data.user;

    // Strict Authorization Check: User must have admin privileges
    const appRole = user.app_metadata?.role;
    const configuredAdminEmail = (process.env.ADMIN_EMAIL || "rsoumyaranjan214@gmail.com").toLowerCase();
    const userEmail = (user.email || "").toLowerCase();

    const isAuthorizedAdmin =
      appRole === "admin" ||
      appRole === "superadmin" ||
      (userEmail && userEmail === configuredAdminEmail);

    if (!isAuthorizedAdmin) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: Administrative privileges required. Ordinary authenticated users are not authorized.",
      });
    }

    // Attach verified admin user information to request
    req.user = user;
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error during authentication check.",
    });
  }
}

module.exports = {
  requireAdminAuth,
};
