const express = require('express');
const path = require('path');
const fs = require('fs');
// No multer: accept JSON from the client
const cors = require('cors');

const app = express();
app.use(express.json());
const DATA_FILE = path.join(__dirname, 'feedback.json');

app.use(cors());

// Serve static site files so you can host frontend and backend together
app.use(express.static(path.join(__dirname)));

// Accept multipart/form-data (FormData) without files
app.post('/api/feedback', (req, res) => {
  const { name, rating, comment } = req.body;

  if (!name || !comment || !rating) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const entry = { name, rating, comment, date: new Date().toISOString() };

  try {
    let data = [];
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8') || '[]';
      data = JSON.parse(raw);
    }

    data.unshift(entry);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');

    res.json({ success: true });
  } catch (err) {
    console.error('Failed to save feedback', err);
    res.status(500).json({ error: 'Failed to save feedback' });
  }
});

// Return saved feedback as JSON
app.get('/api/feedback', (req, res) => {
  try {
    const raw = fs.existsSync(DATA_FILE) ? fs.readFileSync(DATA_FILE, 'utf8') : '[]';
    const data = JSON.parse(raw || '[]');
    res.json(data);
  } catch (err) {
    console.error('Failed to read feedback', err);
    res.status(500).json([]);
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Feedback API running at http://localhost:${port}`));
