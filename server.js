const express = require('express');
const users = require('./data');

const app = express();

app.get('/api/users', (req, res) => {
    res.json(users);
});

app.listen(3000, () => {
    console.log('Activity 01 Server running on port 3000');
});