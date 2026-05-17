require("dotenv").config();
const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

router.post("/check", async (req, res) => {
  try {
    const { symptoms, language } = req.body;
    const langName = language === "te" ? "Telugu" : language === "hi" ? "Hindi" : "English";

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are a rural healthcare assistant. 
A patient reports these symptoms: ${symptoms}
Respond ONLY in ${langName}.
Provide: 
1) Possible conditions (2-3)
2) Urgency level (low/medium/high)
3) Home care advice
4) Whether doctor visit is needed.
Keep it simple for rural patients.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    console.log("Success! AI responded.");
    res.json({ diagnosis: text });

  } catch (err) {
    console.error("Gemini error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;