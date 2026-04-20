const express = require('express');
const cors = require('cors');
const { translateKannadaToEnglish } = require('./translator');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Kannada-English Translator' });
});

app.post('/api/translate', async (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'Please send a valid Kannada text string in the body.' });
  }

  const translation = await translateKannadaToEnglish(text);
  res.json({ original: text, translation });
});

app.listen(PORT, () => {
  console.log(`Kannada-English Translator backend listening on port ${PORT}`);
});
