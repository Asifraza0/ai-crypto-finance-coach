function runSimulation(amount, strategy) {
  const portfolio = strategy.assets.map((asset) => {
    const invested = (amount * asset.allocation) / 100;

    // mock growth (safe simulation)
    const expectedReturn = invested * (1 + Math.random() * 0.05);

    return {
      symbol: asset.symbol,
      invested,
      expectedValue: Math.round(expectedReturn),
    };
  });

  const totalExpected = portfolio.reduce(
    (sum, a) => sum + a.expectedValue,
    0
  );

  return {
    totalInvested: amount,
    expectedPortfolioValue: totalExpected,
    assets: portfolio,
  };
}

module.exports = { runSimulation };
