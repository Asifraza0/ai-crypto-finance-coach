const OpenAI = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// exports.aiAdvisor = async (req, res) => {
//   try {
//     const { message } = req.body;

//     const completion = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "system",
//           content: "You are a financial advisor.",
//         },
//         {
//           role: "user",
//           content: message,
//         },
//       ],
//     });

//     res.json({ reply: completion.choices[0].message.content });
//   } catch (err) {
//     console.error("AI ERROR:", err);
//     res.status(500).json({ message: "AI error", error: err.message });
//   }
// };
exports.aiAdvisor = async (req, res) => {
  return res.json({
    reply: "This is a test AI response..."
  });
};
