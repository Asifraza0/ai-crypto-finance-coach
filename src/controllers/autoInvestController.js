const Simulation = require("../models/Simulation");
const { generateExplanation } = require("../services/explanationService");

// SIMULATE
exports.simulateInvestment = async (req, res) => {
  try {
    const { amount, riskLevel } = req.body;

    const explanation = await generateExplanation(amount, riskLevel);

    res.status(200).json({ explanation });
  } catch (error) {
    res.status(500).json({ message: "Simulation error", error: error.message });
  }
};

// SAVE
exports.saveSimulation = async (req, res) => {
  try {
    const { amount, riskLevel, result } = req.body;
    const userId = req.user.userId;

    const simulation = await Simulation.create({
      userId,
      amount,
      riskLevel,
      result,
      createdAt: new Date(),
    });

    res.status(201).json({ message: "Simulation saved", simulation });
  } catch (error) {
    res.status(500).json({ message: "Save error", error: error.message });
  }
};
