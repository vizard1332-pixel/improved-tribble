const path = require("path");
const express = require("express");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// debug middleware (สำคัญมาก)
app.use((req, res, next) => {
  console.log("BODY RECEIVED:", req.body);
  next();
});

// chatbot
app.post("/lead", (req, res) => {
  const msg = (req.body?.message || "").toLowerCase().trim();

  let reply;

  if (!msg) {
    reply = "❌ ไม่ได้รับข้อความ กรุณาลองใหม่";
  }
  else if (msg.includes("รายได้") || msg.includes("เงิน")) {
    reply = "💰 รายได้ขึ้นอยู่กับการลงมือทำครับ ผมมีระบบเริ่มต้นให้ฟรี สนใจไหม?";
  }
  else if (msg.includes("สมัคร") || msg.includes("เริ่ม")) {
    reply = "🚀 ดีมากครับ เดี๋ยวผมส่งขั้นตอนเริ่มต้นให้เลย";
  }
  else if (msg.includes("ทำยังไง") || msg.includes("เริ่มยังไง")) {
    reply = "📌 เริ่มง่าย ๆ 3 ขั้นตอน เดี๋ยวผมสรุปให้ทันที";
  }
  else {
    reply = `🤖 ผมได้รับข้อความแล้ว: "${msg}" เดี๋ยวช่วยแนะนำให้นะครับ`;
  }

  res.json({
    bot: "NOI Bot 🤖",
    reply
  });
});

// start server
app.listen(3000, () => {
  console.log("NOI Bot running 🚀 http://localhost:3000");
});