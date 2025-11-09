import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Proxy endpoint for your React frontend
app.post("/api/contact", async (req, res) => {
  const { name, email, phone, message } = req.body;

  // 1️⃣ Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All required fields must be filled" });
  }

  // 2️⃣ Forward request to official API
  try {
    const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, message }),
    });

    const data = await response.json();

    // 3️⃣ Pass through the response
    if (response.ok) {
      return res.status(200).json({
        success: true,
        message: "Form Submitted",
        apiResponse: data,
      });
    } else {
      return res.status(response.status).json({
        success: false,
        message: "Error from external API",
        apiResponse: data,
      });
    }
  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
