const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = 3001;

// Middleware to enable CORS
app.use(cors());

// Weather API endpoint
app.get('/weather', async (req, res) => {
  const { city } = req.query;
  const apiKey = process.env.API_KEY;

  if (!city) {
    return res.status(400).json({ message: 'City parameter is required.' });
  }

  if (!apiKey) {
    console.error('API_KEY is not set in environment variables.');
    return res.status(500).json({ message: 'Server configuration error.' });
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (response.ok) {
      res.json(data);
    } else {
      res.status(response.status).json(data);
    }
  } catch (error) {
    console.error('Error fetching weather data:', error);
    res.status(500).json({ message: 'Failed to fetch weather data from external API.' });
  }
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
