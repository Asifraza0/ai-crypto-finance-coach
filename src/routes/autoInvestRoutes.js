const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");
const { simulateInvestment, saveSimulation } = require("../controllers/autoInvestController");

// FIX: replace auth → protect
router.post("/simulate", protect, simulateInvestment);
router.post("/save", protect, saveSimulation);

module.exports = router;
