const express = require("express");
const router = express.Router();

const { seedStrategy, getStrategies } = require("../controllers/strategyController");

// sirf development ke liye
router.post("/seed", seedStrategy);

// yahan se tum Strategy.find() ka result dekh paoge
router.get("/", getStrategies);

module.exports = router;
