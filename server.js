require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); 
app.use(express.json());

const port = process.env.PORT || 3000;

const API_KEY = process.env.GOOGLE_API_KEY;
// THIS IS THE CORRECTED LINE
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;

app.post('/chat', async (req, res) => {
  try {
    if (!API_KEY) {
      throw new Error("API Key is missing.");
    }

    const conversationHistory = req.body.conversationHistory;
    if (!conversationHistory) {
      return res.status(400).json({ error: 'conversationHistory is required.' });
    }

    const aiResponse = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: conversationHistory })
    });

    if (!aiResponse.ok) { throw new Error('API call failed'); }

    const aiData = await aiResponse.json();
    const botMessage = aiData.candidates[0].content.parts[0].text;

    res.json({ message: botMessage });
  } catch (error) {
    console.error("Error in /chat endpoint:", error);
    res.status(500).json({ error: 'Something went wrong on the server.' });
  }
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});