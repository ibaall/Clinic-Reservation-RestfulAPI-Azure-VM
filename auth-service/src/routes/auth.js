const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Connect ke controller yang sebenarnya
router.post("/register", authController.register);
router.post("/login", authController.login);

module.exports = router;