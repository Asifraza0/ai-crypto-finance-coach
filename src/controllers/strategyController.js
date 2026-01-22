const Strategy = require("../models/Strategy");

// sirf ek baar use karna hai seed ke liye
exports.seedStrategy = async (req, res) => {
  try {
    const existing = await Strategy.findOne({ name: "Low Risk Growth" });
    if (existing) {
      return res.json({ message: "Strategy already seeded", strategy: existing });
    }

    const strategy = await Strategy.create({
      name: "Low Risk Growth",
      assets: [
        { symbol: "BTC", allocation: 50 },
        { symbol: "ETH", allocation: 30 },
        { symbol: "USDT", allocation: 20 },
      ],
      maxDrawdown: 10,
      rebalanceDays: 30,
    });

    res.json({ message: "Strategy seeded", strategy });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Seeding failed" });
  }
};

// yahan Strategy.find() use karenge
exports.getStrategies = async (req, res) => {
  try {
    const strategies = await Strategy.find(); // 👈 yahi Strategy.find() hai
    res.json(strategies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch strategies" });
  }
};
