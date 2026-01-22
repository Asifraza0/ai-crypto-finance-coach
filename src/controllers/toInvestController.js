const AutoInvest = require("../models/AutoInvest");
const Strategy = require("../models/Strategy");
const { runSimulation } = require("../services/simulationService");

exports.simulateInvestment = async (req, res) => {
  try {
    const { monthlyAmount, strategyId } = req.body;
    const userId = req.user.id;

    const strategy = await Strategy.findById(strategyId);
    if (!strategy) {
      return res.status(404).json({ message: "Strategy not found" });
    }

    const result = runSimulation(monthlyAmount, strategy);

    await AutoInvest.findOneAndUpdate(
      { userId },
      {
        userId,
        monthlyAmount,
        strategyId,
        lastSimulationResult: result,
      },
      { upsert: true }
    );

    res.json({
      message: "Auto-invest simulation successful",
      result,
    });
  } catch (err) {
    res.status(500).json({ message: "Simulation failed" });
  }
};
