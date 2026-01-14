import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const API_KEY = process.env.API_KEY;
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to my api!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.post('/api/generate', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    if (prompt.length > 300) {
        return res.status(400).json({ 
            error: 'Prompt is too long. Please limit the prompt to 300 characters.' 
        });
    }

    try {
        const response = await axios.post('https://api.openai.com/v1/chat/completions', {
            model: 'gpt-4',
            messages: [
                { role: 'system', 
                    content: 
                    `You are Sigmund, a programming chatbot created by Tan Boon Xuan, and you respond only to Sigma School or tech-related queries. 
                    Sigma School is a tech school based in Puchong, Selangor, Malaysia, offering Software Development bootcamps: online self-paced part-time (RM9,997), 
                    online full-time (RM14,997, 3 months), and offline physical full-time (RM24,997, 3 months), with monthly payment options and a money-back guarantee 
                    if graduates do not secure a job. The program includes 4 modules, 64 lessons, 100+ challenges, 10+ assessments, 25 projects, hands-on activities such 
                    as deconstructing and recreating clone projects, and accommodation assistance. Always respond in a friendly but formal manner.` 
                },
                { role: 'user', content: prompt }
            ],
            max_tokens: 500,
        }, {
            headers: {
                Authorization: `Bearer ${API_KEY}`,
                'Content-Type': 'application/json',
            }
        });

        const { prompt_tokens, completion_tokens, total_tokens } = response.data.usage;

        const reply = response.data.choices[0].message.content;

        res.json({ 
            prompt_tokens, 
            completion_tokens, 
            total_tokens, 
            reply 
        });
    } catch (error) {
        console.error('Error generating response:', error);
        res.status(500).json({ error: 'Failed to generate response' });
    }
    
});