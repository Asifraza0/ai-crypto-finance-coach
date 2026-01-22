const express = require("express");
const cors = require("cors");

const app = express();

// ✅ MIDDLEWARES (VERY IMPORTANT)
app.use(cors());
app.use(express.json()); // 👈 THIS IS THE KEY

// ✅ ROUTES
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api/user", userRoutes);

const autoInvestRoutes = require("./routes/autoInvestRoutes");
app.use("/api/auto-invest", autoInvestRoutes);

const strategyRoutes = require("./routes/strategyRoutes");

app.use("/api/strategies", strategyRoutes);

app.use("/api/ai", require("./routes/aiRoutes"));



// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

module.exports = app;
