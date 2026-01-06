require("dotenv").config();
const express = require("express");
const authRoutes = require("./routes/auth");

const app = express();

// CRITICAL: Body parsers HARUS ada sebelum routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware untuk debugging
app.use((req, res, next) => {
  console.log(`[Auth] ${req.method} ${req.path}`);
  console.log("[Auth] Headers:", JSON.stringify(req.headers, null, 2));
  console.log("[Auth] Body:", JSON.stringify(req.body, null, 2));
  next();
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "auth-service" });
});

// Auth routes - mounted di root "/"
app.use("/", authRoutes);

// 404 handler
app.use((req, res) => {
  console.log(`[Auth] 404 - Path not found: ${req.method} ${req.path}`);
  res.status(404).json({ message: "Endpoint not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("[Auth] Error:", err);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("=".repeat(50));
  console.log(`Auth Service running on port ${PORT}`);
  console.log("Available routes:");
  console.log("  - POST /register");
  console.log("  - POST /login");
  console.log("  - GET  /health");
  console.log("=".repeat(50));
});