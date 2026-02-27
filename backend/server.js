import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Test route
app.get("/test", (req, res) => {
  res.send("Backend AI Working");
});

// AI Route
app.post("/api/genai", async (req, res) => {

  try {

    const { prompt } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: prompt }
      ]
    });

    res.json({
      success: true,
      response: completion.choices[0].message.content
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

app.listen(5000, () => {
  console.log("AI Server Running on http://localhost:5000");
});