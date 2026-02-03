require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());
app.use(express.static('.'));  // Serve static files

app.post('/api/review', async (req, res) => {
    const { code } = req.body;
    const apiKey = process.env.OPENAI_API_KEY;  // Store in .env file
    
    try {
        const response = await axios.post('https://api.openai.com/v1/chat/completions', {
            model: 'gpt-4',
            messages: [
                { role: 'system', content: 'You are a code reviewer. Analyze the code for bugs, improvements, and best practices.' },
                { role: 'user', content: `Review this code:\n\n${code}` }
            ],
            max_tokens: 500
        }, {
            headers: { 'Authorization': `Bearer ${apiKey}` }
        });
        
        res.json({ review: response.data.choices[0].message.content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));