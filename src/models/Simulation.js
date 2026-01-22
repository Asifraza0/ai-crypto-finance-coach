const mongoose = require("mongoose");

const SimulationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  amount: Number,
  riskLevel: String,
  result: String,
  createdAt: Date,
});

module.exports = mongoose.model("Simulation", SimulationSchema);
