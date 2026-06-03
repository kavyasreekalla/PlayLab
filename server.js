const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('.'));

require('dotenv').config();
const API_KEY = process.env.OPENROUTER_API_KEY;

const models = [
  "openrouter/free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "openrouter/free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "openrouter/free"
];

let modelIndex = 0;

app.post('/api/ai', async (req, res) => {
  let tried = 0;

  while (tried < models.length) {
    const model = models[modelIndex % models.length];
    modelIndex++;
    tried++;

    try {
      await new Promise(r => setTimeout(r, 4000));

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          ...req.body,
          model: model
        })
      });

      const data = await response.json();
      console.log(`Model: ${model}, Status:`, data.error ? data.error.code : "OK");

      if (data.choices) {
        return res.json(data);
      }

    } catch (err) {
      console.log(`Model ${model} failed:`, err.message);
    }
  }

  res.status(500).json({ error: "All models failed" });
});

app.listen(3000, () => console.log('PlayLab running at http://localhost:3000'));