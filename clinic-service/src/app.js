require("dotenv").config();
const express = require("express");

const servicesRoutes = require("./routes/services");
const schedulesRoutes = require("./routes/schedules");
const reservationsRoutes = require("./routes/reservations");

const app = express();
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "clinic-service" });
});

// Register routes
app.use("/api/services", servicesRoutes);
app.use("/api/schedules", schedulesRoutes);
app.use("/api/reservations", reservationsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Clinic Service running on port ${PORT}`);
});