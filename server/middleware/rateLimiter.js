const rateLimit = require("express-rate-limit");

/**
 * Rate limiter for contact form message submissions to prevent spam and abuse.
 * In production/dev: Allows 10 submissions per 15 minutes per IP.
 * In test environment: Bypasses limit to allow automated integration test suites.
 */
const messageSubmitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === "test" ? 1000 : 10,
  skip: () => process.env.NODE_ENV === "test",
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many contact requests from this IP, please try again after 15 minutes.",
  },
});

/**
 * Dedicated rate limiter for administrative and privileged endpoints.
 * Defends against brute-force attacks on x-admin-key and JWT tokens.
 * Allows maximum 30 attempts per 15 minutes per IP.
 */
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === "test" ? 2000 : 30,
  skip: () => process.env.NODE_ENV === "test",
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many administrative attempts from this IP, please try again after 15 minutes.",
  },
});

/**
 * General API rate limiter for public read operations.
 * Allows maximum 120 requests per minute per IP.
 */
const apiGeneralLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: process.env.NODE_ENV === "test" ? 2000 : 120,
  skip: () => process.env.NODE_ENV === "test",
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests, please slow down.",
  },
});

module.exports = {
  messageSubmitLimiter,
  adminLimiter,
  apiGeneralLimiter,
};
