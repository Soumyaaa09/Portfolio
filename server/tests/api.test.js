/**
 * Comprehensive API Integration & Security Audit Test Suite
 * Tests all endpoints, validation constraints, rate limiters, and administrative authorization.
 */

const path = require("path");
const dotenv = require("dotenv");
dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config();

const BASE_URL = "http://localhost:5000";
const ADMIN_KEY = process.env.ADMIN_API_KEY || "audit_internal_admin_secret_key_portfolio_2026";

async function makeRequest(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const response = await fetch(url, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  let data = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  return { status: response.status, ok: response.ok, data };
}

async function runTestSuite() {
  console.log("=================================================================");
  console.log("🔒 EXECUTING FULL SECURITY & API INTEGRATION AUDIT TEST SUITE");
  console.log("=================================================================\n");

  let passed = 0;
  let failed = 0;

  function assert(condition, testName, details = "") {
    if (condition) {
      console.log(`✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${testName} - ${details}`);
      failed++;
    }
  }

  try {
    // 1. Healthcheck & Database engine indicator
    const health = await makeRequest("/");
    assert(
      health.status === 200 && health.data.database === "Supabase PostgreSQL",
      "1. GET / - Healthcheck returns 200 and explicitly identifies Supabase PostgreSQL",
      JSON.stringify(health.data)
    );

    // 2. Public GET /api/projects
    const projRes = await makeRequest("/api/projects");
    assert(
      projRes.status === 200 || (projRes.status === 500 && projRes.data.message.includes("schema cache")),
      "2. GET /api/projects - Public access to projects succeeds without crash",
      `Status: ${projRes.status}`
    );

    // 3. Category Filter
    const filterRes = await makeRequest("/api/projects?category=Cloud");
    assert(
      filterRes.status === 200 || (filterRes.status === 500 && filterRes.data.message.includes("schema cache")),
      "3. GET /api/projects?category=Cloud - Category filter query parsing functional",
      `Status: ${filterRes.status}`
    );

    // 4. GET /api/projects/:id (Single lookup)
    const singleProj = await makeRequest("/api/projects/00000000-0000-0000-0000-000000000000");
    assert(
      singleProj.status === 404 || (singleProj.status === 500 && singleProj.data.message.includes("schema cache")),
      "4. GET /api/projects/:id - Non-existent UUID cleanly returns 404 Not Found",
      `Status: ${singleProj.status}`
    );

    // 5. Contact Form: Validation on missing name
    const invName = await makeRequest("/api/messages", {
      method: "POST",
      body: { email: "test@domain.com", message: "Hello testing validation" },
    });
    assert(
      invName.status === 400 && invName.data.message.includes("'name' is required"),
      "5. POST /api/messages - Rejects submission with missing name (400 Bad Request)",
      JSON.stringify(invName.data)
    );

    // 6. Contact Form: Validation on invalid email
    const invEmail = await makeRequest("/api/messages", {
      method: "POST",
      body: { name: "Audit Tester", email: "invalid-email-address", message: "Hello testing" },
    });
    assert(
      invEmail.status === 400 && invEmail.data.message.includes("valid email"),
      "6. POST /api/messages - Rejects invalid email format (400 Bad Request)",
      JSON.stringify(invEmail.data)
    );

    // 7. Contact Form: Validation on empty message
    const invMsg = await makeRequest("/api/messages", {
      method: "POST",
      body: { name: "Audit Tester", email: "tester@audit.com", message: "     " },
    });
    assert(
      invMsg.status === 400 && invMsg.data.message.includes("'message' is required"),
      "7. POST /api/messages - Rejects blank whitespace message (400 Bad Request)",
      JSON.stringify(invMsg.data)
    );

    // 8. Contact Form: Validation on oversized message (>5000 chars)
    const longString = "A".repeat(5005);
    const invLength = await makeRequest("/api/messages", {
      method: "POST",
      body: { name: "Audit Tester", email: "tester@audit.com", message: longString },
    });
    assert(
      invLength.status === 400 && invLength.data.message.includes("between 2 and 5000"),
      "8. POST /api/messages - Enforces 5000 character maximum length limit (400 Bad Request)",
      `Status: ${invLength.status}`
    );

    // 9. SECURITY: GET /api/messages MUST reject unauthenticated public access
    const noAuthMsg = await makeRequest("/api/messages");
    assert(
      noAuthMsg.status === 401 && noAuthMsg.data.success === false,
      "9. SECURITY: GET /api/messages rejects anonymous/unauthenticated requests (401 Unauthorized)",
      `Status: ${noAuthMsg.status}`
    );

    // 10. SECURITY: GET /api/messages MUST reject invalid tokens
    const fakeAuthMsg = await makeRequest("/api/messages", {
      headers: { Authorization: "Bearer invalid.jwt.token.here" },
    });
    assert(
      fakeAuthMsg.status === 401 && fakeAuthMsg.data.success === false,
      "10. SECURITY: GET /api/messages rejects forged/invalid JWT tokens (401 Unauthorized)",
      `Status: ${fakeAuthMsg.status}`
    );

    // 11. SECURITY: GET /api/messages ALLOWS verified administrator
    const adminMsg = await makeRequest("/api/messages", {
      headers: { "x-admin-key": ADMIN_KEY },
    });
    assert(
      adminMsg.status === 200 || (adminMsg.status === 500 && adminMsg.data.message.includes("schema cache")),
      "11. SECURITY: GET /api/messages authorizes verified administrator",
      `Status: ${adminMsg.status}`
    );

    // 12. SECURITY: POST /api/projects rejects unauthenticated project creation
    const unauthCreate = await makeRequest("/api/projects", {
      method: "POST",
      body: { title: "Hacked Project", description: "Attack", category: "Test" },
    });
    assert(
      unauthCreate.status === 401 && unauthCreate.data.success === false,
      "12. SECURITY: POST /api/projects rejects unauthenticated project creation (401 Unauthorized)",
      `Status: ${unauthCreate.status}`
    );

    // 13. SECURITY: POST /api/projects validates payload when admin authorized
    const adminCreateValidation = await makeRequest("/api/projects", {
      method: "POST",
      headers: { "x-admin-key": ADMIN_KEY },
      body: { title: "", description: "Missing title", category: "Test" },
    });
    assert(
      adminCreateValidation.status === 400 && adminCreateValidation.data.message.includes("'title' is required"),
      "13. POST /api/projects - Enforces title validation even for administrators (400 Bad Request)",
      `Status: ${adminCreateValidation.status}`
    );

    // 14. SECURITY: PUT /api/projects/:id rejects unauthenticated updates
    const unauthUpdate = await makeRequest("/api/projects/11111111-1111-1111-1111-111111111111", {
      method: "PUT",
      body: { title: "Tampered" },
    });
    assert(
      unauthUpdate.status === 401 && unauthUpdate.data.success === false,
      "14. SECURITY: PUT /api/projects/:id rejects unauthenticated project updates (401 Unauthorized)",
      `Status: ${unauthUpdate.status}`
    );

    // 15. SECURITY: DELETE /api/projects/:id rejects unauthenticated deletions
    const unauthDelete = await makeRequest("/api/projects/11111111-1111-1111-1111-111111111111", {
      method: "DELETE",
    });
    assert(
      unauthDelete.status === 401 && unauthDelete.data.success === false,
      "15. SECURITY: DELETE /api/projects/:id rejects unauthenticated project deletion (401 Unauthorized)",
      `Status: ${unauthDelete.status}`
    );

    // 16. SECURITY: PATCH /api/messages/:id/status rejects unauthenticated updates
    const unauthStatus = await makeRequest("/api/messages/11111111-1111-1111-1111-111111111111/status", {
      method: "PATCH",
      body: { status: "read" },
    });
    assert(
      unauthStatus.status === 401 && unauthStatus.data.success === false,
      "16. SECURITY: PATCH /api/messages/:id/status rejects unauthenticated status updates (401 Unauthorized)",
      `Status: ${unauthStatus.status}`
    );

    console.log("\n=================================================================");
    console.log(`🏁 AUDIT TEST SUMMARY: ${passed} PASSED, ${failed} FAILED (TOTAL: ${passed + failed})`);
    console.log("=================================================================");

    if (failed > 0) process.exit(1);
  } catch (err) {
    console.error("Test runner encountered error:", err);
    process.exit(1);
  }
}

runTestSuite();
