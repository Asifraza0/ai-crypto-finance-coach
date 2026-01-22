require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
app.use("/api/chat", require("./routes/chatRoutes"));

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
