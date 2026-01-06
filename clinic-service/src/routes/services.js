const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const db = require("../db");

/**
 * GET /api/services - Ambil semua layanan
 */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM services ORDER BY name");
    res.json({ data: rows });
  } catch (error) {
    console.error("GET SERVICES ERROR:", error);
    res.status(500).json({ message: "Failed to fetch services" });
  }
});

/**
 * GET /api/services/:id - Ambil layanan by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM services WHERE id = ?", [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: "Service not found" });
    }
    
    res.json({ data: rows[0] });
  } catch (error) {
    console.error("GET SERVICE ERROR:", error);
    res.status(500).json({ message: "Failed to fetch service" });
  }
});

/**
 * POST /api/services - Buat layanan baru (Admin only)
 */
router.post("/", auth(["admin"]), async (req, res) => {
  try {
    const { name, description, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: "name and price are required" });
    }

    const [result] = await db.query(
      "INSERT INTO services (name, description, price) VALUES (?, ?, ?)",
      [name, description || null, price]
    );

    res.status(201).json({
      message: "Service created",
      serviceId: result.insertId
    });
  } catch (error) {
    console.error("CREATE SERVICE ERROR:", error);
    res.status(500).json({ message: "Failed to create service" });
  }
});

/**
 * PUT /api/services/:id - Update layanan (Admin only)
 */
router.put("/:id", auth(["admin"]), async (req, res) => {
  try {
    const { name, description, price } = req.body;

    const [result] = await db.query(
      "UPDATE services SET name=?, description=?, price=? WHERE id=?",
      [name, description, price, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({ message: "Service updated" });
  } catch (error) {
    console.error("UPDATE SERVICE ERROR:", error);
    res.status(500).json({ message: "Failed to update service" });
  }
});

/**
 * DELETE /api/services/:id - Hapus layanan (Admin only)
 */
router.delete("/:id", auth(["admin"]), async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM services WHERE id=?", [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({ message: "Service deleted" });
  } catch (error) {
    console.error("DELETE SERVICE ERROR:", error);
    res.status(500).json({ message: "Failed to delete service" });
  }
});

module.exports = router;