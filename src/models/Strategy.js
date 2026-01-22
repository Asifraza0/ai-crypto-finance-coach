const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema({
  symbol: { type: String, required: true },
  allocation: { type: Number, required: true },
});

const strategySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    assets: { type: [assetSchema], required: true },
    maxDrawdown: { type: Number, required: true },
    rebalanceDays: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Strategy", strategySchema);
