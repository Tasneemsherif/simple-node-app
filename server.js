const express = require('express');
const app = express();


let port = process.env.PORT || 3000;

process.argv.forEach((val, index) => {
    if (val.startsWith('--port=')) {
        const portStr = val.split('=')[1];
        if (!isNaN(parseInt(portStr))) {
            port = parseInt(portStr);
        }
    }
});

app.get('/', (req, res) => {
  const currentTimestamp = new Date().toISOString();
  res.send(`
    <html>
      <head>
        <title>Ansible Deployed App</title>
        <style>
          body { font-family: sans-serif; text-align: center; background-color: #f0f4f8; padding: 50px; }
          h1 { color: #2c3e50; }
          p { color: #34495e; font-size: 1.1em; }
          .timestamp { color: #8e44ad; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>Hello from the Ansible Deployed App!</h1>
        <p>This service is running on <strong>Port: ${port}</strong>.</p>
        <p>This port was set by an <strong>Ansible Variable</strong>!</p>
        <p>Deployment Time: <span class="timestamp">${currentTimestamp}</span></p>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Application successfully deployed and listening on port ${port}`);
});