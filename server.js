const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    let message = 'Hello, World!';
    res.send(JSON.parse(`{"message": "${message}"}`));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});