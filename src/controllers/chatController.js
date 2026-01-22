const Chat = require("../models/Chat");

exports.saveChat = async (req, res) => {
  try {
    const { messages } = req.body;
    const userId = req.user.userId;

    let chat = await Chat.findOne({ userId });

    if (!chat) {
      chat = await Chat.create({ userId, messages });
    } else {
      chat.messages = messages;
      await chat.save();
    }

    res.status(200).json({ message: "Chat saved" });
  } catch (error) {
    res.status(500).json({ message: "Error saving chat" });
  }
};

exports.getChat = async (req, res) => {
  try {
    const userId = req.user.userId;
    const chat = await Chat.findOne({ userId });
    res.status(200).json(chat || { messages: [] });
  } catch {
    res.status(500).json({ message: "Error loading chat" });
  }
};
