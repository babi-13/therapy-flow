const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
// const { OpenAI } = require('openai'); // Uncomment if you have an API key

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// OpenAI initialization (optional)
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.get('/', (req, res) => {
    res.send('Therapy App API is running');
});

// AI Chatbot endpoint
app.post('/api/chat', async (req, res) => {
    const { message } = req.body;
    
    // Placeholder AI response logic
    // In production, use OpenAI or Gemini API here
    const empatheticResponses = [
        "I hear you, and it's completely understandable to feel that way. How long have you been feeling this?",
        "That sounds really challenging. What do you think would help you feel a bit more grounded right now?",
        "Thank you for sharing that with me. Remember, you're not alone in this journey.",
        "It takes courage to talk about these things. Let's explore that feeling further.",
        "I'm here to listen. Sometimes just putting thoughts into words can make them feel a little lighter."
    ];

    const reply = empatheticResponses[Math.floor(Math.random() * empatheticResponses.length)];
    
    // Simulate network delay
    setTimeout(() => {
        res.json({ reply });
    }, 1000);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
