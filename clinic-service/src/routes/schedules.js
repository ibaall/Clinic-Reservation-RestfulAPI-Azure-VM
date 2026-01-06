const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const db = require("../db");

/**
 * GET /api/schedules - Ambil semua jadwal
 */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM schedules ORDER BY date, time");
    res.json({ data: rows });
  } catch (error) {
    console.error("GET SCHEDULES ERROR:", error);
    res.status(500).json({ message: "Failed to fetch schedules" });
  }
});

/**
 * GET /api/schedules/:id - Ambil jadwal by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM schedules WHERE id = ?", [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }
    
    res.json({ data: rows[0] });
  } catch (error) {
    console.error("GET SCHEDULE ERROR:", error);
    res.status(500).json({ message: "Failed to fetch schedule" });
  }
});

/**
 * POST /api/schedules - Buat jadwal baru (Admin only)
 */
router.post("/", auth(["admin"]), async (req, res) => {
  try {
    const { doctor_name, date, time, quota } = req.body;

    if (!doctor_name || !date || !time || !quota) {
      return res.status(400).json({ 
        message: "Missing required fields: doctor_name, date, time, quota" 
      });
    }

    const [result] = await db.query(
      "INSERT INTO schedules (doctor_name, date, time, quota, available) VALUES (?, ?, ?, ?, ?)",
      [doctor_name, date, time, quota, quota]
    );

    res.status(201).json({ 
      message: "Schedule created",
      scheduleId: result.insertId 
    });
  } catch (error) {
    console.error("CREATE SCHEDULE ERROR:", error);
    res.status(500).json({ message: "Failed to create schedule" });
  }
});

/**
 * PUT /api/schedules/:id - Update jadwal (Admin only)
 */
router.put("/:id", auth(["admin"]), async (req, res) => {
  try {
    const { doctor_name, date, time, quota, available } = req.body;

    const [result] = await db.query(
      "UPDATE schedules SET doctor_name=?, date=?, time=?, quota=?, available=? WHERE id=?",
      [doctor_name, date, time, quota, available, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.json({ message: "Schedule updated" });
  } catch (error) {
    console.error("UPDATE SCHEDULE ERROR:", error);
    res.status(500).json({ message: "Failed to update schedule" });
  }
});

/**
 * DELETE /api/schedules/:id - Hapus jadwal (Admin only)
 */
router.delete("/:id", auth(["admin"]), async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM schedules WHERE id=?", [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.json({ message: "Schedule deleted" });
  } catch (error) {
    console.error("DELETE SCHEDULE ERROR:", error);
    res.status(500).json({ message: "Failed to delete schedule" });
  }
});

module.exports = router;