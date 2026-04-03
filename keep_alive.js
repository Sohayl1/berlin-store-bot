const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => res.send('البوت يعمل بكفاءة 24/7! 🚀'));

app.listen(port, () => console.log(`🌍 Web server is running on port ${port}`));