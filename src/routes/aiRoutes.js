const express = require("express");
const router = express.Router();
const protect = require("../middlewares/authMiddleware");
const { aiAdvisor } = require("../controllers/aiController");

router.post("/chat", protect, aiAdvisor);

module.exports = router;
