const express = require("express");
const proxy = require("express-http-proxy");
const path = require("path");

const app = express();

// serve static UI
app.use(express.static(path.join(__dirname, "../public")));

// log
app.use((req, res, next) => {
  console.log(`[Gateway] ${req.method} ${req.url}`);
  next();
});

// health
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "gateway" });
});

// AUTH
app.use("/auth", proxy("http://auth-service:4000", {
  proxyReqPathResolver: req => req.url,
  proxyReqOptDecorator: (opts, req) => {
    opts.headers["Content-Type"] = "application/json";
    return opts;
  }
}));

// CLINIC
app.use("/api", proxy("http://clinic-service:5000", {
  proxyReqPathResolver: req => "/api" + req.url,
  proxyReqOptDecorator: (opts, req) => {
    if (req.headers.authorization)
      opts.headers.Authorization = req.headers.authorization;
    return opts;
  }
}));

// fallback
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

app.listen(3000, () =>
  console.log("Gateway running on port 3000")
);
