const path = require("path");
const dotenv = require("dotenv");

// Load .env relative to server directory, with fallback to cwd
dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config();

const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
// Accepts either SUPABASE_SERVICE_ROLE_KEY, SUPABASE_KEY, or SUPABASE_ANON_KEY
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_KEY ||
  process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  console.error("❌ CRITICAL: SUPABASE_URL environment variable is missing.");
  throw new Error("Missing SUPABASE_URL in server environment.");
}

if (!supabaseKey) {
  console.error(
    "❌ CRITICAL: SUPABASE_SERVICE_ROLE_KEY / SUPABASE_KEY environment variable is missing."
  );
  throw new Error("Missing Supabase API Key in server environment.");
}

// Initialize Supabase Client with persistent connections & auth header forwarding support
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

module.exports = {
  supabase,
  supabaseUrl,
};
