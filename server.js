const express = require('express');

const app = express();

app.use(express.json());

let books = [
    { id: 1, title: "Book One" },
    { id: 2, title: "Book Two" }
];

app.get('/api/books', (req, res) => {
    res.json(books);
});

app.post('/api/books', (req, res) => {
    const newBook = req.body;

    books.push(newBook);

    res.json({
        message: "Book added successfully!"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});