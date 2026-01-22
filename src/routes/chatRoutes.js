const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const { saveChat, getChat } = require("../controllers/chatController");

router.post("/save", auth, saveChat);
router.get("/history", auth, getChat);

module.exports = router;
