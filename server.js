const express = require('express');
const users = require('./data');

const app = express();

app.get('/api/users', (req, res) => {
    res.json(users);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});