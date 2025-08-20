//bot.js
const express = require('express');
const app = express();
const port = 8080;
const {handler} = require('./controller/index');

app.use(express.json());

app.post('/', async (req, res) => {
  console.log('Received a POST request', req.body);

  res.send(await handler(req));
});

// Define a basic GET route at root ('/')
app.get('/', async (req, res) => {
 res.send(await handler(req));
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

//https://api.telegram.org/bot7956442273:AAGXe-X2Y4sXQesboecAvrGvEzNCq0Fztys/setWebhook?url=https://267e9820c405.ngrok-free.app/
