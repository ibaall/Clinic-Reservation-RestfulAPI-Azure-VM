const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const db = require("../db");

/**
 * GET /api/reservations - Ambil reservasi user
 */
router.get("/", auth(["user", "admin"]), async (req, res) => {
  try {
    let query = `
      SELECT r.*, s.doctor_name, s.date, s.time 
      FROM reservations r 
      JOIN schedules s ON r.schedule_id = s.id
    `;
    let params = [];

    // User biasa hanya lihat reservasi sendiri
    if (req.user.role === "user") {
      query += " WHERE r.user_id = ?";
      params.push(req.user.id);
    }

    query += " ORDER BY s.date DESC, s.time DESC";

    const [rows] = await db.query(query, params);
    res.json({ data: rows });
  } catch (error) {
    console.error("GET RESERVATIONS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch reservations" });
  }
});

/**
 * POST /api/reservations - Buat reservasi baru
 */
router.post("/", auth(["user"]), async (req, res) => {
  try {
    const { schedule_id } = req.body;

    if (!schedule_id) {
      return res.status(400).json({ message: "schedule_id is required" });
    }

    // Cek ketersediaan jadwal
    const [schedules] = await db.query(
      "SELECT * FROM schedules WHERE id = ?",
      [schedule_id]
    );

    if (schedules.length === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    const schedule = schedules[0];

    if (schedule.available <= 0) {
      return res.status(400).json({ message: "Schedule is full" });
    }

    // Cek duplikasi reservasi
    const [existing] = await db.query(
      "SELECT * FROM reservations WHERE user_id = ? AND schedule_id = ?",
      [req.user.id, schedule_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "You already booked this schedule" });
    }

    // Buat reservasi
    const [result] = await db.query(
      "INSERT INTO reservations (user_id, schedule_id, status) VALUES (?, ?, ?)",
      [req.user.id, schedule_id, "booked"]
    );

    // Kurangi quota
    await db.query(
      "UPDATE schedules SET available = available - 1 WHERE id = ?",
      [schedule_id]
    );

    res.status(201).json({ 
      message: "Reservation created",
      reservationId: result.insertId 
    });
  } catch (error) {
    console.error("CREATE RESERVATION ERROR:", error);
    res.status(500).json({ message: "Failed to create reservation" });
  }
});

/**
 * PUT /api/reservations/:id - Update status reservasi
 */
router.put("/:id", auth(["user", "admin"]), async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "status is required" });
    }

    // Validasi status
    const validStatuses = ["booked", "cancelled", "completed"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        message: "Invalid status. Must be: booked, cancelled, or completed" 
      });
    }

    // Ambil reservasi
    const [reservations] = await db.query(
      "SELECT * FROM reservations WHERE id = ?",
      [req.params.id]
    );

    if (reservations.length === 0) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    const reservation = reservations[0];

    // User hanya bisa update reservasi sendiri
    if (req.user.role === "user" && reservation.user_id !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // Update reservasi
    await db.query(
      "UPDATE reservations SET status = ? WHERE id = ?",
      [status, req.params.id]
    );

    // Jika dibatalkan, kembalikan quota
    if (status === "cancelled" && reservation.status !== "cancelled") {
      await db.query(
        "UPDATE schedules SET available = available + 1 WHERE id = ?",
        [reservation.schedule_id]
      );
    }

    res.json({ message: "Reservation updated" });
  } catch (error) {
    console.error("UPDATE RESERVATION ERROR:", error);
    res.status(500).json({ message: "Failed to update reservation" });
  }
});

/**
 * DELETE /api/reservations/:id - Hapus reservasi (Admin only)
 */
router.delete("/:id", auth(["admin"]), async (req, res) => {
  try {
    const [reservations] = await db.query(
      "SELECT * FROM reservations WHERE id = ?",
      [req.params.id]
    );

    if (reservations.length === 0) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    const reservation = reservations[0];

    await db.query("DELETE FROM reservations WHERE id = ?", [req.params.id]);

    // Kembalikan quota jika statusnya booked
    if (reservation.status === "booked") {
      await db.query(
        "UPDATE schedules SET available = available + 1 WHERE id = ?",
        [reservation.schedule_id]
      );
    }

    res.json({ message: "Reservation deleted" });
  } catch (error) {
    console.error("DELETE RESERVATION ERROR:", error);
    res.status(500).json({ message: "Failed to delete reservation" });
  }
});

module.exports = router;